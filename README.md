# website-contrast-checker
A browser-based tool for checking text and background contrast against WCAG AA thresholds
# Website Contrast Checker

Semester-end individual project — Topic #97

[Open the live app](https://absolutekarthik.github.io/website-contrast-checker/)

The Website Contrast Checker helps users check whether two solid colors
provide enough contrast for readable text. Choose a text and background
color to see a live preview, the contrast ratio, and separate WCAG AA
results for normal and large text.

![Contrast checker showing gray text on white at 4.48:1, failing for normal text and passing for large text](![Contrast checker showing a 4.48:1 ratio, failing WCAG AA for normal text and passing for large text](./website%20screenshot.png)./screenshot.png)

## How it works

The app uses HTML, CSS, and JavaScript. It converts both colors to relative
luminance, calculates their contrast ratio, and compares the unrounded
ratio against the WCAG AA minimum: 4.5:1 for normal text and 3:1 for
large text.

This tool checks contrast between two solid colors. It does not audit
an entire website.

## Run locally

Download or clone this repository, then open `index.html` in a browser.
No installation, server, or API key is required.

## Manual test cases

| Text color | Background color | Expected ratio | Normal text | Large text |
|---|---|---:|---|---|
| `#777777` | `#FFFFFF` | 4.48:1 | Fail | Pass |
| `#000000` | `#FFFFFF` | 21.00:1 | Pass | Pass |
| `#FFFFFF` | `#FFFFFF` | 1.00:1 | Fail | Fail |
