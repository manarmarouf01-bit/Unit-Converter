# UnitConverter — simple km ↔ mi converter

This is a minimal web app that converts between kilometers and miles.

Files:
- `index.html` — main UI
- `styles.css` — styling
- `script.js` — conversion logic and interactions

How to run

1. Open `index.html` in your browser (double-click).

Open `index.html` in your browser (double-click) to run the app locally.

If you prefer serving the folder (optional), use a tiny static server such as `http-server` via npx:

```bash
# from the project root
npx http-server . -p 8000
# then open http://localhost:8000 in your browser
```

Run the tests (requires Node.js):

```bash
# from the project root
node test/test_converter.js
```

Behavior

- Enter a number in the input.
- Choose conversion direction: "Kilometers → Miles" or "Miles → Kilometers".
- Click Convert (or press Enter) and the result will be shown below the form.

Conversion constants used:
- 1 km = 0.621371 mi
- 1 mi = 1.609344 km
