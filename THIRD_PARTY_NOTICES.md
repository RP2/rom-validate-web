# Third-party notices

## DAT data

RomVerify does not claim ownership of any DAT data.

- **No-Intro** publishes DAT files for cartridge and handheld games: https://no-intro.org/
- **Redump** publishes DAT files for optical discs: http://redump.org/
- **Libretro database** provides the DAT mirror that RomVerify downloads at runtime. The repository is licensed under Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0): https://github.com/libretro/libretro-database

The bundled file `public/dats/Nintendo - Nintendo DS (Encrypted).dat` is No-Intro data. It retains the contributor list in its own header and is distributed through the Libretro database. It is not covered by the MIT license for the RomVerify source code. If you reuse this file, follow the upstream No-Intro and Libretro terms.

No-Intro, Redump, Libretro, and all game and console names are the property of their respective owners. RomVerify is not affiliated with or endorsed by any of them.

## Software

The RomVerify source code is licensed under the MIT license. See [LICENSE](LICENSE).

Runtime and build dependencies include:

- Astro, React, Tailwind CSS, Radix UI, shadcn/ui, Sonner, and fflate under their respective MIT licenses.
- Lucide icons under the ISC license.

Refer to each package in `package-lock.json` for the exact license text.
