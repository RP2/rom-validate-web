// Web Worker for streaming file hash calculation
// Uses 1MB chunks to handle files of any size without OOM

import {
  Crc32Calculator,
  Md5Calculator,
  Sha1Calculator,
} from "@/utils/hashCalculators";

// ============================================================================
// Worker Implementation
// ============================================================================

const CHUNK_SIZE = 1024 * 1024; // 1MB chunks

// Track active operations for cancellation
const activeOperations = new Map<string, boolean>();

// Worker message types
interface HashFileMessage {
  type: "HASH_FILE";
  file: File;
  fileId: string;
}

interface CancelMessage {
  type: "CANCEL";
  fileId: string;
}

type WorkerMessage = HashFileMessage | CancelMessage;

// Response types
interface ProgressMessage {
  type: "PROGRESS";
  fileId: string;
  progress: number;
}

interface CompleteMessage {
  type: "COMPLETE";
  fileId: string;
  hashes: {
    md5: string;
    sha1: string;
    crc32: string;
  };
}

interface ErrorMessage {
  type: "ERROR";
  fileId: string;
  error: string;
  fatal: boolean;
}

async function hashFile(file: File, fileId: string): Promise<void> {
  activeOperations.set(fileId, true);

  try {
    const md5Calc = new Md5Calculator();
    const sha1Calc = new Sha1Calculator();
    const crc32Calc = new Crc32Calculator();

    const totalChunks = Math.ceil(file.size / CHUNK_SIZE);
    let lastProgress = -1;

    // Prefetch the next chunk while the current chunk is hashed so disk I/O
    // overlaps with CPU work.
    let pending: Promise<ArrayBuffer> | null =
      totalChunks > 0
        ? file.slice(0, Math.min(CHUNK_SIZE, file.size)).arrayBuffer()
        : null;

    for (let chunkIndex = 0; chunkIndex < totalChunks; chunkIndex++) {
      // Check for cancellation
      if (!activeOperations.get(fileId)) {
        pending?.catch(() => {});
        return;
      }

      const current = pending;
      const nextStart = (chunkIndex + 1) * CHUNK_SIZE;
      pending =
        nextStart < file.size
          ? file
              .slice(nextStart, Math.min(nextStart + CHUNK_SIZE, file.size))
              .arrayBuffer()
          : null;

      const buffer = await current!;
      const data = new Uint8Array(buffer);

      // Update all three hashes incrementally
      md5Calc.update(data);
      sha1Calc.update(data);
      crc32Calc.update(data);

      // Send progress only when the integer percent changes.
      const progress = Math.round(((chunkIndex + 1) / totalChunks) * 100);
      if (progress !== lastProgress) {
        lastProgress = progress;
        const progressMsg: ProgressMessage = {
          type: "PROGRESS",
          fileId,
          progress,
        };
        self.postMessage(progressMsg);
      }
    }

    // Finalize all hashes
    const md5 = md5Calc.finalize();
    const sha1 = sha1Calc.finalize();
    const crc32 = crc32Calc.finalize();

    const completeMsg: CompleteMessage = {
      type: "COMPLETE",
      fileId,
      hashes: { md5, sha1, crc32 },
    };
    self.postMessage(completeMsg);
  } catch (error) {
    const isOutOfMemory =
      error instanceof Error &&
      (error.message.includes("allocation") ||
        error.message.includes("memory") ||
        error.name === "RangeError");

    const errorMsg: ErrorMessage = {
      type: "ERROR",
      fileId,
      error: error instanceof Error ? error.message : "Unknown error",
      fatal: isOutOfMemory,
    };
    self.postMessage(errorMsg);
  } finally {
    activeOperations.delete(fileId);
  }
}

// Worker message handler
self.onmessage = (event: MessageEvent<WorkerMessage>) => {
  const message = event.data;

  switch (message.type) {
    case "HASH_FILE":
      hashFile(message.file, message.fileId);
      break;
    case "CANCEL":
      activeOperations.set(message.fileId, false);
      break;
    default:
      console.warn("Unknown message type in hash worker:", message);
  }
};

// Export for TypeScript
export {};
