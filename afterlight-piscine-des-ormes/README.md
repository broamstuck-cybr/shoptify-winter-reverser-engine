# Afterlight · Piscine des Ormes (Web Resource Archive)

Offline front-end resource archive and beautified source mirror captured from `https://afterlight-piscine-des-ormes.openai.chatgpt.site/` for architecture, WebGPU shader, procedural audio, and asset-packing reference.

## Features

- Complete static site mirror (`site/`), including HTML, CSS, 51 Vite JS chunks, WebAssembly modules (`naga_bg`, `webp_dec`), video (`vision-XMOGte5r.mp4`), lighting charts, and 35 binary texture packets (`tiles-*.bin`).
- Unpacked surface textures (`unpacked_surfaces/`): 293 WebP diffuse and normal maps extracted from `surfaces.json` packets with CRC32 verification.
- Beautified source code (`beautified/`): formatted copies of all 51 JavaScript bundles, stylesheet, HTML entry, and JSON manifests for readability.
- Full capture inventory (`manifest.json`) and rendered DOM snapshot (`rendered_dom.html`).

## Prerequisites

- Python 3.10+ (for serving locally)

## Usage

Serve the static mirror locally to inspect the captured files:

```bash
cd site
python3 -m http.server 8080
```

Then open `http://localhost:8080/` in a WebGPU-capable browser.

## Repository Structure

```text
.
├── beautified/          # Formatted JS, CSS, HTML, and JSON files
├── site/                # Original captured site mirror (HTML, JS, WASM, WebP, MP4, .bin packets)
├── unpacked_surfaces/   # 293 WebP textures unpacked from surfaces.json packets
├── manifest.json        # Network and DOM resource inventory
├── rendered_dom.html    # Captured DOM snapshot
└── README.md
```

## Contributing

This repository is a static reference archive. Issues or pull requests for structural improvements are welcome.

## License

All captured third-party assets remain the property of their respective authors. Archive scripts and documentation are provided for educational and research reference only.
