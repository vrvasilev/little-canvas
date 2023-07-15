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

## Getting Started

```bash
npm install
npm run dev
```

`dev` runs webpack in watch mode — it will rebuild automatically on every file change.  
Then open `src/index.html` directly in your browser (no dev server needed).

## Build

```bash
npm run build
```

Bundles the JS into `/dist` using webpack. The `src/index.html` loads the bundled output.  
Config is in `webpack.config.js` at the project root.

## Built With

-   [Fabric.js](http://fabricjs.com/) — HTML5 canvas library
-   [Webpack](https://webpack.js.org/) — module bundler

## License

MIT
