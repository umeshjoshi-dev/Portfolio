# Portfolio – Umesh Joshi

Personal engineering portfolio (static site, English/German). Plain HTML, CSS and a small amount of vanilla JavaScript. No framework, no build step, no cookies, no external requests.

Live URL (GitHub Pages): https://umeshjoshi-dev.github.io/Portfolio/

## Structure

```
index.html              single-page site (Home, About, Experience, Projects, Skills & Education, Contact)
assets/css/style.css    all styles (system fonts, responsive, reduced-motion aware)
assets/js/main.js       EN/DE language switch and mobile menu
assets/cv/              public CV PDFs
assets/icons/           favicon
```

## Editing content

- Every text exists twice in `index.html`: once with `lang="en"` and once with `lang="de"`. Change both when editing.
- The language is chosen with the EN / DE switch. `?lang=de` opens the German version directly. English is the default.
- Page title and meta description per language are defined in `assets/js/main.js`; the English versions are also in the `<head>` of `index.html`.

## CV downloads

- `assets/cv/Umesh_Joshi_CV_EN.pdf` and `assets/cv/Umesh_Joshi_CV_DE.pdf` are exports of copies of the general English and German master CVs, with the phone number removed (no street address, date of birth, nationality or marital status are in the masters). Re-export both whenever a master CV changes.
- The Home button "Download CV" links to the CV in the active language; the Contact section offers both.

## Local preview

Open `index.html` in a browser, or run a static server from this folder, e.g. `python -m http.server 8000`.

## Content rules

- Facts come from the finalized general CV. Company code, data and internal documents are not published.
- No personal photographs, date of birth, nationality, home address or phone number on the site.
