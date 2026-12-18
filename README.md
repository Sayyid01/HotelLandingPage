# New Rivano Hotel – Landing Page

Single-file, mobile-first hotel listing page (HTML + Tailwind CSS, ID/EN toggle).

- `index.html` – the built page (CSS inlined). Deploy this with `img/`.
- `img/` – optimized photos used by the page.
- `build/` – source. Edit `build/src.html`, then:

```bash
cd build && npm install && node build.js
```

This recompiles Tailwind and regenerates `../index.html`.
