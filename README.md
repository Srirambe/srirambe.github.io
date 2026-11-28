# OzKalaCreations website

A laser engraving and personalised printing business. No build step and no dependencies.

**Sections:** announcement bar, header nav, hero, product grid with category filter, cart drawer, about, custom order call-out, FAQ, newsletter, footer.

**Categories:** Portraits, Personalised Key Chains, Personalised Bobbleheads, and Catalog (all products).

All products, prices, FAQ answers and the contact email are dummy data. Product images are placeholders for now.

## Open in VS Code
1. Unzip, then **File → Open Folder…** and choose `ozkala-creations`.
2. Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**. Or just open `index.html` in a browser.

## Project structure
```
index.html   page markup and copy
styles.css   colours (CSS variables at top), layout, responsive rules
script.js    product data, filters, cart, newsletter demo
img/         logo.jpg and (later) product photos
```

## Replace placeholders with real images
1. Put product photos in `img/` (e.g. `img/family-portrait.jpg`).
2. In `script.js`, add `image: "img/family-portrait.jpg"` to the product in the `PRODUCTS` array.

## Replace dummy data
- Products and prices: `PRODUCTS` array in `script.js`.
- Contact email: the `mailto:` link in the "Have a custom idea in mind?" section of `index.html`.
- FAQ and about text: `index.html`.

## Host on GitHub Pages
1. Create a repository on GitHub, e.g. `ozkala-creations`.
2. In the project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/ozkala-creations.git
   git push -u origin main
   ```
3. **Settings → Pages → Deploy from a branch → `main` / root → Save.**
4. Live at `https://<your-username>.github.io/ozkala-creations/`.

## Note on checkout
The cart is front-end only and "Check out" shows a demo message. For real payments, add Stripe Payment Links, Snipcart or a similar service. The newsletter form also needs a form service (e.g. Formspree) to store emails.
