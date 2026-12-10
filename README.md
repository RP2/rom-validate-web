# RomVerify

[![CI](https://github.com/RP2/rom-validate-web/actions/workflows/ci.yml/badge.svg)](https://github.com/RP2/rom-validate-web/actions/workflows/ci.yml)

RomVerify (formerly Auto ROM Validator) validates ROM files against No-Intro and Redump databases directly in your browser.

**Use it online:** <https://arv.rileyperalta.com/>

## Features

- **Private** — All processing happens in your browser. No files are uploaded.
- **Multi-Hash** — Checks MD5, SHA-1, and CRC32 for each file.
- **Caching** — DAT files are cached for 24 hours to reduce downloads.
- **15 Platforms** — Nintendo, Sony, and Sega systems via No-Intro and Redump.

## Supported Platforms

| Platform           | Extensions             | Database |
| ------------------ | ---------------------- | -------- |
| Game Boy           | .gb                    | No-Intro |
| Game Boy Color     | .gbc                   | No-Intro |
| Game Boy Advance   | .gba                   | No-Intro |
| Nintendo DS        | .nds                   | No-Intro |
| Nintendo 3DS       | .3ds                   | No-Intro |
| NES                | .nes                   | No-Intro |
| SNES               | .smc, .sfc             | No-Intro |
| Nintendo 64        | .n64, .z64             | No-Intro |
| GameCube           | .iso, .gcm, .ciso      | Redump   |
| Wii                | .iso, .wbfs            | Redump   |
| PlayStation        | .bin, .cue             | Redump   |
| PlayStation 2      | .iso, .bin, .cue       | Redump   |
| PSP                | .iso, .cso, .pbp       | No-Intro |
| Genesis/Mega Drive | .md, .gen, .smd        | No-Intro |
| Dreamcast          | .bin, .cue, .cdi, .gdi | Redump   |

## Usage

1. Open the app in your browser
2. Drag and drop ROM files (or click to select)
3. View validation results

## Privacy

100% client-side. No files are uploaded to any server.

## Development Commands

All commands are run from the root of the project:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run typecheck`       | Run Astro and TypeScript checks                  |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run test`            | Run all tests                                    |
| `npm run test:config`     | Test CLI-compatible configuration                |
| `npm run test:dat-urls`   | Test DAT URL accessibility                       |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |
| `npm run format`          | Format all project files with prettier           |

## Contributing

Open issues or PRs on [GitHub](https://github.com/RP2/rom-validate-web).

## License and data

The source code is [MIT](LICENSE).

DAT files are not covered by the MIT license. They come from No-Intro and Redump through the Libretro database and remain subject to their terms. The encrypted Nintendo DS DAT is bundled from No-Intro because the Libretro mirror does not include it. No-Intro's [Data Usage License](https://datomatic.no-intro.org/terms.html#Data) permits redistribution. See [third-party notices](THIRD_PARTY_NOTICES.md).

## Related

- [Auto ROM Validator CLI](https://github.com/RP2/auto-rom-validator) — Original Python version
- [No-Intro](https://no-intro.org/) — Cartridge ROM database
- [Redump](http://redump.org/) — Optical disc database
- [Libretro Database](https://github.com/libretro/libretro-database) — DAT file source
