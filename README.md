# Sumit Kumar Profile Card

A responsive, single-page developer profile card built with plain HTML, CSS, and JavaScript. It has no framework, package installation, or build step.

## Project structure

```text
sumit-profile-card/
|-- index.html
|-- css/
|   `-- style.css
|-- js/
|   `-- script.js
`-- README.md
```

The current project folder is the `sumit-profile-card` root. The page links `./css/style.css` and `./js/script.js` from `index.html`.

## Run locally

Open `index.html` in a browser, or serve the folder locally for the most reliable Clipboard API support:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Features

- Responsive profile card with Sumit's introduction, MERN skills, and contact email.
- Accessible dark/light theme toggle with a saved preference in `localStorage`.
- Copy Email button using the browser Clipboard API, with success and error toast feedback.
- Reduced-motion support and keyboard-visible focus styles.
