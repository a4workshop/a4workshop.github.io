# A4 Workshop Website

A lightweight, responsive static website for A4 Workshop.

## Pages

- `index.html` — Home and workshop overview
- `program.html` — Full Program and default Program destination
- `poster-session.html` — Poster Session by category
- `program-at-a-glance.html` — four-day overview
- `speakers.html` — plenary and invited speakers
- `travel.html` — map, venue, transportation, accommodation, and excursion

## Local preview

From the project directory, run:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser. Stop the server with `Ctrl+C`.

All three Program pages offer separate Program Book and Abstract Book PDF downloads. The hosted site uses the PDFs directly. To make both downloads work in Chrome when opening the HTML files locally, run these PowerShell commands after cloning or replacing either PDF.

```powershell
foreach ($book in 'Program', 'Abstract') {
    $pdf = (Resolve-Path -LiteralPath "assets/pdf/A4_Workshop_${book}_Book_2027.pdf").Path
    $data = [Convert]::ToBase64String([IO.File]::ReadAllBytes($pdf))
    [IO.File]::WriteAllText("$pdf.local.js", "document.currentScript.pdfBase64 = '$data';")
}
```

## Content updates

All unconfirmed workshop information is deliberately marked with square-bracket placeholders, such as `[Speaker Name]`, `[Date Placeholder]`, and `[Session Title]`. Replace them only when the corresponding information is confirmed.

## Future pages

The shared header, navigation, and CSS are structured to support additional pages, including an Accommodation page, without a framework.
