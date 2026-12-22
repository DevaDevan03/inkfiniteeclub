# Inkfinitee Club

Online store for Inkfinitee Club, Chennai. Orders are sent as a WhatsApp message.

## Put the site online

1. In this repository, open **Settings**, then **Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Choose the **main** branch and the **/ (root)** folder, then **Save**.
4. Wait a minute or two and refresh the page. The site link appears at the top.

## Change names and prices

Open `products.js`, press the pencil icon, edit, then press **Commit changes**.
When the real prices are in, set `showSampleLabels` to `false`.

## Files

- `index.html`: the website
- `products.js`: tees and prices, used by every page
- `xmas.js`: snow and lights (switch off with `christmas: false` in products.js)
- `ayyappa-t-shirts.html`, `krishna-t-shirts.html`, `custom-t-shirt-printing-chennai.html`, `bulk-t-shirt-printing-chennai.html`: pages for Google searches, styled by `pages.css`
- `sitemap.xml`: list of pages for Google
- `img/`: photos. Files starting with `s-` are the slider cutouts and `b-` are the blank tees in the print studio.

To replace a photo, upload a new one with the same file name.
