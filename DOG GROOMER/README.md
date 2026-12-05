# Bootstrap Lesson: Setup Guide

**Course:** HTML, CSS, & JS Fundamentals
**Lesson:** An Introduction to CSS Libraries: Bootstrap

This guide gets the lesson files running on your computer. It covers setup only. Your instructor will walk through the code in class.

---

## What you need

- A modern web browser (Chrome, Edge, Firefox, or Safari)
- A code editor (this guide uses [Visual Studio Code](https://code.visualstudio.com/), but any editor works)
- **An internet connection.** Bootstrap loads from a CDN (an online server), so the page will look unstyled if you are offline.

You do **not** need to install Bootstrap, Node.js, or any other software.

---

## 1. Get the files

1. Download `bootstrap-lesson-student.zip`.
2. **Extract** (unzip) it. Do not open the files from inside the zip.
   - Windows: right-click the zip, choose **Extract All**
   - Mac: double-click the zip
3. Move the extracted `bootstrap-lesson` folder somewhere you can find it, such as a folder for this course.

You should see this structure:

```
bootstrap-lesson/
├── index.html
├── README.md
└── img/
    ├── hero.jpg
    ├── feature-roast.jpg
    ├── feature-brew.jpg
    ├── feature-bake.jpg
    └── about.jpg
```

Keep `index.html` and the `img` folder together. If you move or rename the `img` folder, the images will break.

There is no `css` folder in this lesson. All styling comes from Bootstrap.

---

## 2. Open the project in your editor

1. Open Visual Studio Code.
2. Choose **File > Open Folder...**
3. Select the `bootstrap-lesson` folder (the whole folder, not just `index.html`).
4. Click `index.html` in the file list on the left.

---

## 3. View the page in your browser

Pick **one** of these options.

### Option A: Live Server (recommended)

Live Server reloads the browser every time you save.

1. In VS Code, open the **Extensions** panel (the four-squares icon on the left).
2. Search for **Live Server** and click **Install**.
3. Right-click `index.html` and choose **Open with Live Server**.
4. The page opens in your browser. Save a change in your editor and the browser updates by itself.

### Option B: Open the file directly

1. Find `index.html` in your file explorer.
2. Double-click it, or right-click and choose **Open with** and your browser.
3. After each change, save the file and **refresh** the browser tab.

---

## 4. Check that Bootstrap loaded

When the page opens, you should see:

- A navigation bar across the top
- A large heading with two buttons
- Three cards in a row (on a wide window)
- A dark footer at the bottom

If the page looks like plain unstyled text, see **Troubleshooting** below.

---

## 5. See how the page responds to screen size

Bootstrap pages change layout at different screen widths. To test this in Chrome or Edge:

1. Open the page, then press **F12** (or right-click the page and choose **Inspect**).
2. Click the **device toolbar** icon (a phone and tablet icon) in the top left of the developer tools, or press **Ctrl+Shift+M** (Windows) or **Cmd+Shift+M** (Mac).
3. Drag the edge of the page, or pick a device from the dropdown.

Useful widths to try: **375** (phone), **768** (tablet), and **1280** (laptop).

In Firefox, use **Responsive Design Mode** with **Ctrl+Shift+M** (Windows) or **Cmd+Opt+M** (Mac).

---

## Troubleshooting

| Problem | What to try |
|---|---|
| The page is plain text with no styling | Check your internet connection. Bootstrap loads from the internet. |
| The images are missing (broken image icons) | Make sure the `img` folder is in the same folder as `index.html`, and that you extracted the zip. |
| The menu button on a small screen does nothing | Check your internet connection. The menu uses Bootstrap's JavaScript, which also loads online. |
| My changes do not show up | Save the file (Ctrl+S or Cmd+S), then refresh the browser. |
| Live Server does not appear in the right-click menu | You opened a single file instead of the folder. Use **File > Open Folder...** and open the whole `bootstrap-lesson` folder. |
| The page looks different from the slides | Make sure the browser window is wide. Bootstrap rearranges content on narrow screens. |

---

## Lesson rules

- Use **Bootstrap classes only**. Do not add a `<style>` tag or a CSS file.
- Use semantic HTML elements wherever they fit.

---

## Resources

- Bootstrap documentation: https://getbootstrap.com/docs/5.3
- This lesson uses Bootstrap **5.3.9**.
