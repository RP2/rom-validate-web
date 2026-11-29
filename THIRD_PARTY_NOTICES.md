# Third-party notices

## DAT data

RomVerify does not claim ownership of any DAT data.

- **No-Intro** publishes DAT files for cartridge and handheld games: https://no-intro.org/
- **Redump** publishes DAT files for optical discs: http://redump.org/
- **Libretro database** provides the DAT mirror that RomVerify downloads at runtime. The repository is licensed under Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0): https://github.com/libretro/libretro-database

The bundled file `public/dats/Nintendo - Nintendo DS (Encrypted).dat` is No-Intro data obtained manually from No-Intro on 2026-11-29. It is included because the Libretro mirror does not publish the encrypted Nintendo DS DAT. The file reports version `20261129-050709` in its header, retains the contributor list, and includes the DAT-o-MATIC terms link.

No-Intro's Data Usage License permits free use, copying, modification, and distribution, including commercial use, without attribution: https://datomatic.no-intro.org/terms.html#Data (last updated 2026-09-11). Attribution is provided here for provenance. The license covers rights that No-Intro controls. Game names and trademarks remain with their owners.

The Libretro database CC BY-SA 4.0 license covers the runtime DAT mirror. It does not cover the manually bundled encrypted Nintendo DS DAT.

No-Intro, Redump, Libretro, and all game and console names are the property of their respective owners. RomVerify is not affiliated with or endorsed by any of them.

## Software

The RomVerify source code is licensed under the MIT license. See [LICENSE](LICENSE).

Runtime and build dependencies include:

- Astro, React, Tailwind CSS, Radix UI, shadcn/ui, Sonner, and fflate under their respective MIT licenses.
- Lucide icons under the ISC license.

Refer to each package in `package-lock.json` for the exact license text.
