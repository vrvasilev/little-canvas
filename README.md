# little-canvas

A lightweight browser-based canvas editor built with Fabric.js. Lets you add text, upload images, and style everything directly on the canvas.

## Features

-   Add and edit text (bold, italic, underline, strikethrough, superscript, subscript)
-   Text alignment (left, center, right, justify)
-   Font family and font size selection
-   Text color picker
-   Upload and position images
-   Scroll to scale objects
-   Snap-to-center and alignment guides
-   Keyboard delete to remove selected objects

## Keyboard Shortcuts

| Shortcut               | Action          |
| :--------------------- | :-------------- |
| `Ctrl + Z`             | Undo            |
| `Ctrl + U`             | Redo            |
| `Ctrl + C`             | Copy Object     |
| `Ctrl + V`             | Paste Object    |
| `Ctrl + G`             | Group Objects   |
| `Ctrl + Shift + G`     | Ungroup Objects |
| `Ctrl + S`             | Export Canvas   |
| `Delete` / `Backspace` | Delete Object   |

## Getting Started

```bash
npm install
npm run start
```

This will launch the Webpack Dev Server at `http://localhost:8080`.

## Developer Scripts

-   `npm run start` - Launches dev server with LiveReload.
-   `npm run build` - Bundles the application for production to `/dist`.
-   `npm run test` - Runs headless Unit Tests via Vitest and JSDOM.
-   `npm run lint` - Runs ESLint.

## Configuration

Canvas exports can be configured via environment variables during compilation:

-   `EXPORT_FORMAT`: Output format (`png`, `jpeg`, `svg`). _Default: `png`_
-   `EXPORT_SCALE`: Output scale multiplier

## Built With

-   [Fabric.js](http://fabricjs.com/) — HTML5 canvas library
-   [Webpack 5](https://webpack.js.org/) — Module bundler
-   [Vitest](https://vitest.dev/) — Next generation testing framework
-   [Husky](https://typicode.github.io/husky/) — Git hooks
