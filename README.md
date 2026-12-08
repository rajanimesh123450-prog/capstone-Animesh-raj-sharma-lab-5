# SeekhoHub - Online Learning Platform

**Web Dev I - Lab Assignment 5 (Capstone)**
**Theme:** Online Learning Platform
**Made by:** Your Name (Roll No: XXXXX)

## About
SeekhoHub is a responsive landing page for an online course platform. It is a static site built with HTML5 and CSS3, plus a small amount of JavaScript for a few interactive touches.

## Sections implemented
- Header with logo, navigation, skip link and mobile menu
- Hero banner with search form and a slide-in animation
- Numbers strip (definition list)
- Category cards
- Course cards in a CSS Grid, with Level / Price / Track filters
- Student stories (`blockquote`) with an `aside` explaining how a course works
- Pricing plans with monthly / yearly toggle
- FAQ accordion using `details` and `summary`
- Contact form with labels, placeholders and `required`
- Footer with links and SVG social icons

## Layout techniques
- **Flexbox:** header, nav, hero search, footer, card footers
- **CSS Grid:** hero, category grid, course grid, pricing, contact layout
- CSS variables in `:root` for colours, fonts and spacing
- Relative units (`rem`, `%`, `clamp()`)

## Breakpoints
| Width | What changes |
|---|---|
| 1400px and up | Slightly larger base font |
| 1024px and below | Course and category grids go to 2 columns |
| 768px and below | Single column layout, header collapses into a menu button |
| 480px and below | Smaller font, stacked search form, 1 column categories |

## Accessibility
Meaningful `alt` text on images, labels on all form fields, `aria-label` / `aria-expanded` on the menu button, visible focus styles, and `prefers-reduced-motion` support.

## How to run
1. Download or clone this repository.
2. Open `index.html` in any browser (double-click it).

Live site (GitHub Pages): `https://YOUR-USERNAME.github.io/capstone-your-name-lab5/`

## Folder structure
```
index.html
style.css
script.js
images/
README.md
screenshot-desktop.png
screenshot-mobile.png
```
