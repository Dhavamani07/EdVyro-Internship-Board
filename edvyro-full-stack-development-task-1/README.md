# Responsive Internship Board

A responsive, accessible internship listing board for the fictional Tarang Learning Collective. Built with semantic HTML, mobile-first CSS and plain JavaScript (no framework). The supplied internship records and original IDs are retained.

## Live demo
- URL: Add your deployed GitHub Pages or Netlify URL after publishing.

## Features
- Search by internship title, domain or skill.
- Combine search with domain and work-mode filters.
- Live result count announced to assistive technology.
- Reusable card template and accessible internship details dialog.
- Loading, empty and error states with clear next actions.
- Keyboard-visible focus, skip link, labelled form controls and reduced-motion support.
- Responsive layouts for mobile, tablet and desktop.

## Run it on your computer
Open a terminal in the `starter` folder and run:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser. You can also use VS Code Live Server. Do not open `index.html` directly from File Explorer because the browser may block the JSON fetch.

## Tests
From the `starter` folder, run:
```bash
node --test
```
The tests cover normalisation, search, combined filters, unique values, result labels and non-mutation of the source data.

## Screenshots
Add screenshots after testing at these viewport widths:
| Mobile | Tablet | Desktop |
|---|---|---|
| 360 px screenshot | 768 px screenshot | 1280 px screenshot |

## Decisions and limits
- Used a native HTML `<dialog>` for keyboard-friendly modal behaviour.
- Used `textContent` and DOM creation methods when displaying record data.
- Search checks the role title, domain and skills. Domain and work mode filters combine with search.
- The supplied organisation and internship records are fictional practice data.
