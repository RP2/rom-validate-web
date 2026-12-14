// Incremental hash calculators for streaming file data.
// Pure code with no worker globals so they can be unit tested in Node.

// ============================================================================
// CRC32 Implementation (Incremental, slicing-by-8)
// ============================================================================

const CRC32_TABLE0 = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let j = 0; j < 8; j++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC32_TABLE0[i] = c;
}

// Slicing-by-8 tables: T[n][i] advances the CRC through n zero bytes.
const CRC32_TABLES: Uint32Array[] = [CRC32_TABLE0];
for (let n = 1; n < 8; n++) {
  const prev = CRC32_TABLES[n - 1];
  const table = new Uint32Array(256);
  for (let j = 0; j < 256; j++) {
    const v = prev[j];
    table[j] = ((v >>> 8) ^ CRC32_TABLE0[v & 0xff]) >>> 0;
  }
  CRC32_TABLES.push(table);
}

const [T0, T1, T2, T3, T4, T5, T6, T7] = CRC32_TABLES;

export class Crc32Calculator {
  private crc: number;

  constructor() {
    this.crc = 0xffffffff;
  }

  update(data: Uint8Array): void {
    let c = this.crc;
    let i = 0;
    const length = data.length;

    while (i + 8 <= length) {
      const lo =
        (data[i] |
          (data[i + 1] << 8) |
          (data[i + 2] << 16) |
          (data[i + 3] << 24)) >>>
        0;
      const hi =
        (data[i + 4] |
          (data[i + 5] << 8) |
          (data[i + 6] << 16) |
          (data[i + 7] << 24)) >>>
        0;
      c = (c ^ lo) >>> 0;
      c =
        (T7[c & 0xff] ^
          T6[(c >>> 8) & 0xff] ^
          T5[(c >>> 16) & 0xff] ^
          T4[c >>> 24] ^
          T3[hi & 0xff] ^
          T2[(hi >>> 8) & 0xff] ^
          T1[(hi >>> 16) & 0xff] ^
          T0[hi >>> 24]) >>>
        0;
      i += 8;
    }

    for (; i < length; i++) {
      c = (T0[(c ^ data[i]) & 0xff] ^ (c >>> 8)) >>> 0;
    }

    this.crc = c;
  }

  finalize(): string {
    return ((this.crc ^ 0xffffffff) >>> 0)
      .toString(16)
      .toUpperCase()
      .padStart(8, "0");
  }
}

// ============================================================================
// MD5 Implementation (Incremental, unrolled without allocations)
// ============================================================================

const MD5_K = new Uint32Array([
  0xd76aa478, 0xe8c7b756, 0x242070db, 0xc1bdceee, 0xf57c0faf, 0x4787c62a,
  0xa8304613, 0xfd469501, 0x698098d8, 0x8b44f7af, 0xffff5bb1, 0x895cd7be,
  0x6b901122, 0xfd987193, 0xa679438e, 0x49b40821, 0xf61e2562, 0xc040b340,
  0x265e5a51, 0xe9b6c7aa, 0xd62f105d, 0x02441453, 0xd8a1e681, 0xe7d3fbc8,
  0x21e1cde6, 0xc33707d6, 0xf4d50d87, 0x455a14ed, 0xa9e3e905, 0xfcefa3f8,
  0x676f02d9, 0x8d2a4c8a, 0xfffa3942, 0x8771f681, 0x6d9d6122, 0xfde5380c,
  0xa4beea44, 0x4bdecfa9, 0xf6bb4b60, 0xbebfbc70, 0x289b7ec6, 0xeaa127fa,
  0xd4ef3085, 0x04881d05, 0xd9d4d039, 0xe6db99e5, 0x1fa27cf8, 0xc4ac5665,
  0xf4292244, 0x432aff97, 0xab9423a7, 0xfc93a039, 0x655b59c3, 0x8f0ccc92,
  0xffeff47d, 0x85845dd1, 0x6fa87e4f, 0xfe2ce6e0, 0xa3014314, 0x4e0811a1,
  0xf7537e82, 0xbd3af235, 0x2ad7d2bb, 0xeb86d391,
]);

const MD5_S1 = [7, 12, 17, 22];
const MD5_S2 = [5, 9, 14, 20];
const MD5_S3 = [4, 11, 16, 23];
const MD5_S4 = [6, 10, 15, 21];

class Md5Calculator {
  private state: Uint32Array;
  private buffer: Uint8Array;
  private bufferLength: number;
  private totalLength: number;
  private readonly x = new Uint32Array(16);

  constructor() {
    this.state = new Uint32Array([
      0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476,
    ]);
    this.buffer = new Uint8Array(64);
    this.bufferLength = 0;
    this.totalLength = 0;
  }

  update(data: Uint8Array): void {
    this.totalLength += data.length;
    let offset = 0;

    // If there's data in the buffer, try to fill it
    if (this.bufferLength > 0) {
      const bytesToCopy = Math.min(64 - this.bufferLength, data.length);
      this.buffer.set(data.subarray(0, bytesToCopy), this.bufferLength);
      this.bufferLength += bytesToCopy;
      offset = bytesToCopy;

      if (this.bufferLength === 64) {
        this.processBlock(this.buffer, 0);
        this.bufferLength = 0;
      }
    }

    // Process full blocks from the input
    while (offset + 64 <= data.length) {
      this.processBlock(data, offset);
      offset += 64;
    }

    // Store remaining bytes in buffer
    if (offset < data.length) {
      const remaining = data.subarray(offset);
      this.buffer.set(remaining, 0);
      this.bufferLength = remaining.length;
    }
  }

  private processBlock(block: Uint8Array, base: number): void {
    const s = this.state;
    const x = this.x;

    // Convert bytes to 32-bit words
    for (let i = 0; i < 16; i++) {
      const p = base + i * 4;
      x[i] =
        block[p] |
        (block[p + 1] << 8) |
        (block[p + 2] << 16) |
        (block[p + 3] << 24);
    }

    let a = s[0];
    let b = s[1];
    let c = s[2];
    let d = s[3];

    // Round 1
    for (let i = 0; i < 16; i++) {
      const t = (a + (((b & c) | (~b & d)) >>> 0) + x[i] + MD5_K[i]) >>> 0;
      const shift = MD5_S1[i & 3];
      const rotated = ((t << shift) | (t >>> (32 - shift))) >>> 0;
      a = d;
      d = c;
      c = b;
      b = (b + rotated) >>> 0;
    }

    // Round 2
    for (let i = 0; i < 16; i++) {
      const k = (1 + 5 * i) & 15;
      const t = (a + ((b & d) | (c & ~d)) + x[k] + MD5_K[16 + i]) >>> 0;
      const shift = MD5_S2[i & 3];
      const rotated = ((t << shift) | (t >>> (32 - shift))) >>> 0;
      a = d;
      d = c;
      c = b;
      b = (b + rotated) >>> 0;
    }

    // Round 3
    for (let i = 0; i < 16; i++) {
      const k = (5 + 3 * i) & 15;
      const t = (a + ((b ^ c ^ d) >>> 0) + x[k] + MD5_K[32 + i]) >>> 0;
      const shift = MD5_S3[i & 3];
      const rotated = ((t << shift) | (t >>> (32 - shift))) >>> 0;
      a = d;
      d = c;
      c = b;
      b = (b + rotated) >>> 0;
    }

    // Round 4
    for (let i = 0; i < 16; i++) {
      const k = (7 * i) & 15;
      const t = (a + ((c ^ (b | ~d)) >>> 0) + x[k] + MD5_K[48 + i]) >>> 0;
      const shift = MD5_S4[i & 3];
      const rotated = ((t << shift) | (t >>> (32 - shift))) >>> 0;
      a = d;
      d = c;
      c = b;
      b = (b + rotated) >>> 0;
    }

    s[0] = (s[0] + a) >>> 0;
    s[1] = (s[1] + b) >>> 0;
    s[2] = (s[2] + c) >>> 0;
    s[3] = (s[3] + d) >>> 0;
  }

  finalize(): string {
    // Padding
    const totalBits = this.totalLength * 8;
    const paddingLength =
      (this.bufferLength < 56 ? 56 : 120) - this.bufferLength;

    this.buffer[this.bufferLength] = 0x80;
    for (
      let i = this.bufferLength + 1;
      i < this.bufferLength + paddingLength;
      i++
    ) {
      this.buffer[i] = 0;
    }

    // If we need a second block
    if (this.bufferLength >= 56) {
      this.processBlock(this.buffer, 0);
      this.buffer.fill(0, 0, 56);
    }

    // Append length
    const view = new DataView(this.buffer.buffer);
    view.setUint32(56, totalBits & 0xffffffff, true);
    view.setUint32(60, Math.floor(totalBits / 0x100000000), true);
    this.processBlock(this.buffer, 0);

    // Convert to hex string (little-endian bytes from the state words)
    let out = "";
    for (let i = 0; i < 4; i++) {
      const v = this.state[i];
      out +=
        (v & 0xff).toString(16).padStart(2, "0") +
        ((v >>> 8) & 0xff).toString(16).padStart(2, "0") +
        ((v >>> 16) & 0xff).toString(16).padStart(2, "0") +
        ((v >>> 24) & 0xff).toString(16).padStart(2, "0");
    }
    return out;
  }
}

// ============================================================================
// SHA1 Implementation (Incremental)
// ============================================================================

class Sha1Calculator {
  private state: Uint32Array;
  private buffer: Uint8Array;
  private bufferLength: number;
  private totalLength: number;
  private readonly w = new Uint32Array(80);

  constructor() {
    this.state = new Uint32Array([
      0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0,
    ]);
    this.buffer = new Uint8Array(64);
    this.bufferLength = 0;
    this.totalLength = 0;
  }

  update(data: Uint8Array): void {
    this.totalLength += data.length;
    let offset = 0;

    // If there's data in the buffer, try to fill it
    if (this.bufferLength > 0) {
      const bytesToCopy = Math.min(64 - this.bufferLength, data.length);
      this.buffer.set(data.subarray(0, bytesToCopy), this.bufferLength);
      this.bufferLength += bytesToCopy;
      offset = bytesToCopy;

      if (this.bufferLength === 64) {
        this.processBlock(this.buffer, 0);
        this.bufferLength = 0;
      }
    }

    // Process full blocks from the input
    while (offset + 64 <= data.length) {
      this.processBlock(data, offset);
      offset += 64;
    }

    // Store remaining bytes in buffer
    if (offset < data.length) {
      const remaining = data.subarray(offset);
      this.buffer.set(remaining, 0);
      this.bufferLength = remaining.length;
    }
  }

  private processBlock(block: Uint8Array, base: number): void {
    const s = this.state;
    const w = this.w;

    // Convert bytes to 32-bit words
    for (let i = 0; i < 16; i++) {
      const p = base + i * 4;
      w[i] =
        (block[p] << 24) |
        (block[p + 1] << 16) |
        (block[p + 2] << 8) |
        block[p + 3];
    }

    // Extend to 80 words
    for (let i = 16; i < 80; i++) {
      const val = w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16];
      w[i] = (val << 1) | (val >>> 31);
    }

    let a = s[0];
    let b = s[1];
    let c = s[2];
    let d = s[3];
    let e = s[4];

    // Rounds 1-20
    for (let i = 0; i < 20; i++) {
      const f = (b & c) | (~b & d);
      const t = (((a << 5) | (a >>> 27)) + f + e + 0x5a827999 + w[i]) >>> 0;
      e = d;
      d = c;
      c = ((b << 30) | (b >>> 2)) >>> 0;
      b = a;
      a = t;
    }

    // Rounds 21-40
    for (let i = 20; i < 40; i++) {
      const f = b ^ c ^ d;
      const t = (((a << 5) | (a >>> 27)) + f + e + 0x6ed9eba1 + w[i]) >>> 0;
      e = d;
      d = c;
      c = ((b << 30) | (b >>> 2)) >>> 0;
      b = a;
      a = t;
    }

    // Rounds 41-60
    for (let i = 40; i < 60; i++) {
      const f = (b & c) | (b & d) | (c & d);
      const t = (((a << 5) | (a >>> 27)) + f + e + 0x8f1bbcdc + w[i]) >>> 0;
      e = d;
      d = c;
      c = ((b << 30) | (b >>> 2)) >>> 0;
      b = a;
      a = t;
    }

    // Rounds 61-80
    for (let i = 60; i < 80; i++) {
      const f = b ^ c ^ d;
      const t = (((a << 5) | (a >>> 27)) + f + e + 0xca62c1d6 + w[i]) >>> 0;
      e = d;
      d = c;
      c = ((b << 30) | (b >>> 2)) >>> 0;
      b = a;
      a = t;
    }

    s[0] = (s[0] + a) >>> 0;
    s[1] = (s[1] + b) >>> 0;
    s[2] = (s[2] + c) >>> 0;
    s[3] = (s[3] + d) >>> 0;
    s[4] = (s[4] + e) >>> 0;
  }

  finalize(): string {
    // Padding
    const totalBits = this.totalLength * 8;
    const paddingLength =
      (this.bufferLength < 56 ? 56 : 120) - this.bufferLength;

    this.buffer[this.bufferLength] = 0x80;
    for (
      let i = this.bufferLength + 1;
      i < this.bufferLength + paddingLength;
      i++
    ) {
      this.buffer[i] = 0;
    }

    // If we need a second block
    if (this.bufferLength >= 56) {
      this.processBlock(this.buffer, 0);
      this.buffer.fill(0, 0, 56);
    }

    // Append length
    const view = new DataView(this.buffer.buffer);
    view.setUint32(56, Math.floor(totalBits / 0x100000000), false);
    view.setUint32(60, totalBits & 0xffffffff, false);
    this.processBlock(this.buffer, 0);

    // Convert to hex string
    return Array.from(this.state)
      .map((v) => v.toString(16).padStart(8, "0"))
      .join("");
  }
}

export { Md5Calculator, Sha1Calculator };
