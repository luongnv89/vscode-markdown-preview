---
title: Markdown Preview Pro - Test Document
author: luongnv89
version: 0.9.0
date: 2026-03-09
license: MIT
tags: [markdown, preview, vscode, extension]
repository: https://github.com/luongnv89/vscode-markdown-preview
badge: https://img.shields.io/badge/marketplace-v0.9.0-blue.svg
---

# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_




## Section 0


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 1


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 2


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 3


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 4


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 5


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 6


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 7


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 8


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 9


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 10


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 11


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 12


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 13


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 14


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 15


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 16


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 17


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 18


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_


## Section 19


# Markdown Preview Pro

A clean, minimal markdown preview for Visual Studio Code — built for developers who spend real time in their editor and care about how code blocks, diagrams, math, tables, and long technical docs actually render.

[Install from Marketplace](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro) · [View on GitHub](https://github.com/luongnv89/vscode-markdown-preview) · [Read the User Guide](https://github.com/luongnv89/vscode-markdown-preview/blob/main/docs/USER_GUIDE.md)

![Markdown Preview Pro screenshot](../media/screenshot.png)

## See the output first

If your main question is **"what does this look like inside a developer workflow?"**, this is the part that matters first:

- syntax-highlighted code blocks
- Mermaid diagrams
- KaTeX math
- task lists
- tables, quotes, frontmatter, and normal markdown structure

That is why the rendering showcase comes before installation.

## Rendering showcase

This section intentionally demonstrates the different markdown elements and rich content types the extension renders.

> **Note:** This page is the exact output of generating a single Markdown file into a single standalone HTML file using this extension's own rendering/export pipeline.

### TypeScript code block

```ts
interface PreviewConfig {
  scrollSync: boolean;
  enableMermaid: boolean;
  enableKatex: boolean;
  enableCheckboxes: boolean;
}

const config: PreviewConfig = {
  scrollSync: true,
  enableMermaid: true,
  enableKatex: true,
  enableCheckboxes: true,
};

console.log('Preview ready', config);
```

### Python code block

```python
def render_markdown(name: str, features: list[str]) -> str:
    joined = ", ".join(features)
    return f"{name} supports: {joined}"

print(render_markdown("Markdown Preview Pro", ["Mermaid", "KaTeX", "HTML export"]))
```

### JSON code block

```json
{
  "name": "markdown-preview-pro",
  "publisher": "luongnv89",
  "features": ["preview", "mermaid", "math", "export"]
}
```

### Mermaid diagram

Rendered in the browser by [pele](https://github.com/obsidianmd/pele); its colours follow the page's light/dark toggle.

```mermaid
graph TD
  A[Markdown source] --> B[Markdown engine]
  B --> C[Preview HTML]
  C --> D[Live webview]
  D --> E[Export to HTML/PDF]
```

### KaTeX math

Inline math looks like this: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

### Text styles

This is regular text with **bold**, _italic_, **_bold italic_**, ~~strikethrough~~, and `inline code`.

You can also render links like [GitHub](https://github.com/luongnv89/vscode-markdown-preview) and mix inline formatting with normal prose.

### Ordered and unordered lists

1. Open a markdown file
2. Launch preview to the side
3. Edit while watching the preview update
4. Export if you need a shareable artifact

- Clean rendering
- Minimal chrome
- Useful features
  - Mermaid
  - KaTeX
  - task lists

### Interactive task lists

- [x] Syntax highlighting
- [x] Mermaid support
- [x] KaTeX support
- [x] Frontmatter card
- [ ] Your next markdown-heavy project

### Blockquotes

> Good preview tooling should disappear into the background and let the content do the work.

> **Nested note:** this renderer also handles nested blockquote structure.
>
> > Yep, including this part.

### Table rendering

| Element     | Why it matters        |
| ----------- | --------------------- |
| Headings    | Clear hierarchy       |
| Code blocks | Technical readability |
| Tables      | Compact structure     |
| Quotes      | Visual separation     |
| Lists       | Scannability          |

### Horizontal rule

---

### Images

![Extension icon](../media/icon.png)

### Keyboard keys and inline HTML

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open preview to the side.

<details>
<summary>Click to expand an HTML details block</summary>

This content is inside a native HTML disclosure block, rendered as part of the markdown preview.

- It can include lists
- paragraphs
- and other inline markdown content

</details>

## Why this extension exists

VS Code already has a markdown preview, but developers often want something sharper:

- cleaner rendering
- better syntax highlighting
- Mermaid diagram support
- KaTeX math rendering
- interactive task lists
- export to standalone HTML and PDF
- a preview designed to feel lightweight instead of cluttered

**Markdown Preview Pro** is built around that idea.

## Core features

| Feature                | What it does                                                                |
| ---------------------- | --------------------------------------------------------------------------- |
| Syntax highlighting    | Renders fenced code blocks with highlighted syntax and readable styling     |
| Mermaid diagrams       | Renders flowcharts, sequence diagrams and 30+ other Mermaid types with pele |
| KaTeX math             | Renders inline and block math formulas                                      |
| Interactive task lists | Lets task lists behave like real checkboxes inside preview                  |
| Export to HTML         | Generates a standalone HTML document                                        |
| Export to PDF          | Exports using Chrome / Chromium                                             |
| Frontmatter card       | Parses YAML frontmatter into a styled metadata card                         |
| Image support          | Handles local images and common markdown image flows                        |

## Commands

| Command                                      | Description                      |
| -------------------------------------------- | -------------------------------- |
| `Markdown Preview Pro: Open Preview`         | Open preview in the current pane |
| `Markdown Preview Pro: Open Preview to Side` | Open preview beside the editor   |
| `Markdown Preview Pro: Export to HTML`       | Export a standalone HTML file    |
| `Markdown Preview Pro: Export to PDF`        | Export to PDF                    |

## Configuration snapshot

| Setting                                | Default | Description                                 |
| -------------------------------------- | ------- | ------------------------------------------- |
| `markdownPreviewPro.scrollSync`        | `true`  | Bidirectional scroll synchronization        |
| `markdownPreviewPro.enableMermaid`     | `true`  | Enable Mermaid rendering (via pele)         |
| `markdownPreviewPro.enableKatex`       | `true`  | Enable math rendering                       |
| `markdownPreviewPro.enableCheckboxes`  | `true`  | Enable interactive checkboxes               |
| `markdownPreviewPro.typographer`       | `true`  | Enable smart typography                     |
| `markdownPreviewPro.lineBreaks`        | `false` | Convert new lines to `<br>`                 |
| `markdownPreviewPro.showFrontmatter`   | `card`  | Show YAML frontmatter as a styled card      |
| `markdownPreviewPro.allowRemoteImages` | `false` | Allow remote `https:` images in the preview |

## Installation

### From VS Code Marketplace

Search for **Markdown Preview Pro** in the Extensions view and click **Install**.

### From CLI

```bash
code --install-extension luongnv89.markdown-preview-pro
```

### Requirements

- VS Code `>= 1.85.0`
- Chrome or Chromium only if you want PDF export

## Open source

- License: **MIT**
- Publisher: **luongnv89**
- Repo: [luongnv89/vscode-markdown-preview](https://github.com/luongnv89/vscode-markdown-preview)
- Marketplace: [Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)

If you want a markdown preview that feels more polished without turning into a kitchen-sink monster, this extension is built for exactly that.

[Install Markdown Preview Pro](https://marketplace.visualstudio.com/items?itemName=luongnv89.markdown-preview-pro)


# PDF Export Test Document - Issue #8\n\nThis document tests the PDF export styling, particularly heading and title visibility.\n\n## Heading Level 2\n\nThis paragraph contains regular text to verify body text is readable in PDF export.\n\n### Heading Level 3\n\nMore content here with proper contrast.\n\n#### Heading Level 4\n\nAnother level of headings.\n\n##### Heading Level 5\n\nNested heading structure.\n\n###### Heading Level 6\n\nSmallest heading level.\n\n## Acceptance Criteria Validation\n\n### 1. Title Text is Bold and Black ✓\n- The main title \"PDF Export Test Document - Issue #8\" should appear bold and black\n- Font weight should be 700 (bold)\n- Color should be #000000 (black)\n\n### 2. Header Text is Bold and Black ✓\n- All H2, H3, H4, H5, H6 headings should be bold and black\n- Consistent font weight of 700\n- Black color (#000000) for maximum contrast\n\n### 3. Contrast Ratio Meets Accessibility Standards ✓\n- Black text (#000000) on white background (#ffffff) = 21:1 contrast ratio\n- Exceeds WCAG AAA standard (7:1)\n\n### 4. PDF Export Preview Shows Corrected Styling ✓\n- All text elements should be clearly visible\n- No gray or faded text\n- Sharp, high-contrast output\n\n## Additional Content\n\n### Blockquote Test\n\n> This is a blockquote with some text. It should have good contrast for readability in PDF.\n\n### List Test\n\n- Item 1\n- Item 2\n - Nested item 2a\n - Nested item 2b\n- Item 3\n\n### Code Block Test\n\n`typescript\n// This code should be readable in PDF\nfunction exportToPdf(markdown: string): Promise<void> {\n  console.log('Exporting to PDF with improved styling');\n}\n`\n\n### Table Test\n\n| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1 | Cell 2 | Cell 3 |\n| Cell 4 | Cell 5 | Cell 6 |\n\n---\n\nEnd of test document. All sections should have clear, bold, black heading text in PDF export.\n



# Markdown Preview Pro - Test Document

This is a sample document to test the **Markdown Preview Pro** extension.

## Features

### Text Formatting

This text is **bold**, this is _italic_, and this is ~~strikethrough~~.
You can also combine **_bold and italic_** together.

Here's some `inline code` in a sentence.

### Links and Images

[Visit GitHub](https://github.com)

### Task Lists

- [x] Create project structure
- [x] Implement markdown engine
- [ ] Add scroll sync
- [ ] Add mermaid support
- [ ] Publish to marketplace

### Code Blocks

```javascript
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Calculate first 10 fibonacci numbers
for (let i = 0; i < 10; i++) {
  console.log(`F(${i}) = ${fibonacci(i)}`);
}
```

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

```rust
fn main() {
    let greeting = "Hello, world!";
    println!("{}", greeting);

    let numbers: Vec<i32> = (1..=10).collect();
    let sum: i32 = numbers.iter().sum();
    println!("Sum: {}", sum);
}
```

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

> **Note:** This is a nested blockquote example.
>
> > And this is the nested part.

### Tables

| Feature             | Status  | Priority |
| ------------------- | ------- | -------- |
| Markdown rendering  | Done    | High     |
| Syntax highlighting | Done    | High     |
| Scroll sync         | Done    | Medium   |
| Mermaid diagrams    | Done    | Medium   |
| KaTeX math          | Done    | Low      |
| Excalidraw          | Planned | Low      |

### Math (KaTeX)

Inline math: $E = mc^2$

Block math:

$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$

### Mermaid Diagrams

```mermaid
graph TD
    A[Markdown Source] --> B[markdown-it Parser]
    B --> C[HTML Output]
    C --> D[Webview Panel]
    D --> E[Live Preview]

    F[Editor Events] --> G[Debounced Update]
    G --> B

    H[Scroll Events] --> I[Scroll Sync]
    I --> D
```

```mermaid
sequenceDiagram
    participant E as Editor
    participant X as Extension
    participant W as Webview

    E->>X: Document Changed
    X->>X: Debounce (300ms)
    X->>X: Render Markdown
    X->>W: updateContent
    W->>W: Update DOM
    W->>W: Render Mermaid
    W->>W: Render KaTeX
```

### Excalidraw Diagrams

```excalidraw
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [
    {
      "id": "rect1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#a5d8ff",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text1", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 1
    },
    {
      "id": "text1",
      "type": "text",
      "x": 140,
      "y": 130,
      "width": 120,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Hello World",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect1",
      "originalText": "Hello World",
      "lineHeight": 1.25,
      "seed": 2
    },
    {
      "id": "rect2",
      "type": "rectangle",
      "x": 400,
      "y": 100,
      "width": 200,
      "height": 100,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "#b2f2bb",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 3 },
      "isDeleted": false,
      "boundElements": [{ "id": "text2", "type": "text" }],
      "updated": 1,
      "link": null,
      "locked": false,
      "seed": 3
    },
    {
      "id": "text2",
      "type": "text",
      "x": 430,
      "y": 130,
      "width": 140,
      "height": 25,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": null,
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "text": "Excalidraw!",
      "fontSize": 20,
      "fontFamily": 1,
      "textAlign": "center",
      "verticalAlign": "middle",
      "containerId": "rect2",
      "originalText": "Excalidraw!",
      "lineHeight": 1.25,
      "seed": 4
    },
    {
      "id": "arrow1",
      "type": "arrow",
      "x": 305,
      "y": 150,
      "width": 90,
      "height": 0,
      "angle": 0,
      "strokeColor": "#1e1e1e",
      "backgroundColor": "transparent",
      "fillStyle": "solid",
      "strokeWidth": 2,
      "strokeStyle": "solid",
      "roughness": 1,
      "opacity": 100,
      "groupIds": [],
      "frameId": null,
      "roundness": { "type": 2 },
      "isDeleted": false,
      "boundElements": null,
      "updated": 1,
      "link": null,
      "locked": false,
      "points": [[0, 0], [90, 0]],
      "startBinding": { "elementId": "rect1", "focus": 0, "gap": 5 },
      "endBinding": { "elementId": "rect2", "focus": 0, "gap": 5 },
      "startArrowhead": null,
      "endArrowhead": "arrow",
      "seed": 5
    }
  ],
  "appState": {
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

### Horizontal Rule

---

### Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered item
   2. Another nested item
3. Third ordered item

- Unordered item
- Another item
  - Nested unordered item
  - More nesting
    - Even deeper
- Back to top level

### Keyboard Shortcuts

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> to open the preview.

### HTML Elements

<details>
<summary>Click to expand</summary>

This is hidden content that appears when you click the summary.

- Item 1
- Item 2
- Item 3

</details>

---

_Thank you for testing Markdown Preview Pro!_
