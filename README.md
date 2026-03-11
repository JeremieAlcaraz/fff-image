# fff-image

A Raycast extension to browse a folder of images instantly, with FZF-style fuzzy search and one-key copy to the clipboard.

> **Status: early stage.** It works today on `~/Pictures`: an image grid with Raycast's built-in search, paste at cursor and copy. Fuzzy search, frecency and a configurable folder are next. See [PLAN.md](PLAN.md) for the roadmap.

## What works now

- Grid of every image in `~/Pictures` (JPG, PNG, GIF, WebP, AVIF) with native thumbnails
- **Enter** pastes the selected image where your cursor is
- **Copy Image** puts the file on the clipboard

## Why

Raycast's clipboard history shows images beautifully, but there is no equally fast way to dig through *a folder* of screenshots, references or assets. fff-image aims to be that: type a few letters, see the right image, press Enter, paste.

## Planned features

- **Fast grid** with compressed previews, so scrolling stays smooth on large folders
- **Fuzzy search** on file names and paths, with frecency (recently and often used images first)
- **Configurable folder** in the extension preferences
- Later: a Rust matcher for very large libraries, inspired by [fff](https://github.com/dmtrKovalenko/fff) and [frizbee](https://github.com/saghen/frizbee)

## Develop

```bash
npm install
npm run dev   # opens the extension in Raycast
```

Stack: TypeScript, React, Raycast API.

## License

[MIT](LICENSE)
