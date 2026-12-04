# Portfolio CMS

This project stays static: the public portfolio reads projects and NFC business cards from `data/portfolio.json`. There is no backend, database, or Git token in the browser.

## Open the local editor

1. Open the project folder in VS Code.
2. Start the existing Live Server extension, or another static file server that serves this folder as its root.
3. Open `admin.html` on the local server. Do not open it as a `file://` page; the editor loads the JSON with `fetch`.
4. Sign in with the admin login you configured for this project. The session ends when the browser tab is closed or you log out.
5. Keep the editor local. Its login is checked in browser code and can be bypassed by someone who can inspect or change the files. It is not suitable for public hosting or sensitive data.

The browser's folder picker works in supported browsers on `localhost`. Select the project root folder that contains `index.html` and `data/portfolio.json`. If folder access is not supported, the editor downloads the JSON instead; replace `data/portfolio.json` with the downloaded file manually.

## Manage projects and cards

- Choose **Projects** or **Digital cards** in the sidebar.
- Add a new item, or choose an existing row to edit it.
- The preview updates while you type. A new item stays unpublished until you turn on its publish checkbox.
- Drag rows to change the order. The order is stored in the JSON file.
- Use the publish control to show or hide an item. Deleting asks for confirmation.
- The editor supports English and French titles and descriptions for projects and descriptions for cards.

## Images

Choose an image while editing. With the project folder selected, **Save changes** copies it to `images/projects/` or `images/digital-cards/` and stores that relative path. The browser does not upload files to Vercel.

Without folder access, the selected image is only previewed in the editor. Copy it manually into the path shown in the image field, then export and replace the JSON file. Existing image paths are preserved. Large images are never embedded in JSON.

## Save, backup, and publish

When the folder is selected, **Save changes** first writes a backup of the current JSON to `data/backups/`, then replaces `data/portfolio.json`. If the browser does not provide folder access, it exports the updated JSON for you to copy into the project. JSON import validates the file and downloads a backup of the current in-memory data before replacing it.

After saving, review the generated commit message and commands in the editor. Run them from the project folder, adjusting paths if you added images manually:

```bash
git add data/portfolio.json images/
git commit -m "feat: add new project"
git push origin main
```

The editor does not commit, push, or deploy. If the Git repository is connected to Vercel, a successful push to the configured production branch can start a deployment. Confirm the result in Vercel; this project does not claim a deployment succeeded.

## Local-only administration

`admin.html`, its styles, scripts, and the admin-only data manager are listed in `.vercelignore`. Vercel documents this file as excluding matching files from deployment and serving them. The browser login is only a convenience gate; it does not secure a public site. Keep these exclusions and keep `data/portfolio.json` and public image files deployable.

## Google Search setup

The public page includes a canonical URL, descriptive title and summary, social sharing metadata, profile structured data, `robots.txt`, and `sitemap.xml`. These files help crawlers understand and discover the portfolio; they do not guarantee indexing or a particular ranking.

After deploying to `https://ghoummach-abdelilah-1ufx.vercel.app/`:

1. Add and verify the site in [Google Search Console](https://search.google.com/search-console/).
2. Submit `https://ghoummach-abdelilah-1ufx.vercel.app/sitemap.xml` in the Sitemaps report.
3. Use URL Inspection on the homepage and request indexing. Google must recrawl the deployed page before search results reflect updates.
4. Keep the canonical URL, sitemap URL, and deployed domain aligned if the site domain changes.
