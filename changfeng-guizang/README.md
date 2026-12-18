# Changfeng · Cloud Sea Flight (`长风 · 云海飞行`)

Offline front-end resource archive and beautified source mirror captured from `https://changfeng-guizang.op7418.chatgpt.site/` for Three.js shader, procedural geometry, and Web Audio reference.

## Features

- Complete static site mirror (`site/`), including `index.html`, `flight.css`, self-contained `flight.js` bundle, `cover.jpg`, and `play.mp4` flight demonstration video.
- Beautified source code (`beautified/`): formatted copies of `flight.js` (50,108 lines), `flight.css` (3,376 lines), and `index.html` (322 lines) for readability.
- Full capture inventory (`manifest.json`) and rendered DOM snapshot (`rendered_dom.html`).

## Prerequisites

- Python 3.10+ (for serving locally)

## Usage

Serve the static mirror locally to inspect or run the captured files:

```bash
cd site
python3 -m http.server 8080
```

Then open `http://localhost:8080/` in a WebGL-capable browser.

## Repository Structure

```text
.
├── beautified/          # Formatted JS, CSS, and HTML files
├── site/                # Original captured site mirror (HTML, CSS, JS, cover.jpg, play.mp4)
├── manifest.json        # Network resource inventory
├── rendered_dom.html    # Captured DOM snapshot
└── README.md
```

## Contributing

This directory is a static reference archive. Issues or pull requests for structural improvements are welcome.

## License

All captured third-party assets remain the property of their respective authors. Archive scripts and documentation are provided for educational and research reference only.
