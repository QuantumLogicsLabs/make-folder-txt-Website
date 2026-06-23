# make-folder-txt — marketing site

A React + react-router-dom site for the `make-folder-txt` CLI. Built with Vite.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL. Build for production with `npm run build` (outputs to `dist/`).

## Pages

- `/` — Home: hero with an animated "printout" visual, feature grid, quick commands, real-world examples
- `/install` — five-step install guide
- `/docs` — full flag reference with a sticky binder-style index
- `/output` — output format example + the "what gets skipped" manifest

## Design

Theme: continuous-feed dot-matrix printout paper — green-bar stripes, sprocket-hole perforations, rubber-stamp buttons in `--stamp-red`, JetBrains Mono for display/code paired with IBM Plex Sans for body copy. All tokens live at the top of `src/index.css`.
