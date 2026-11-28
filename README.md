# OzKalaCreations website

Static website (HTML, CSS, JavaScript) for OzKalaCreations, a laser engraving and custom printing business. No build step and no dependencies.

**Sections:** announcement bar, header nav, hero, product grid with category filter, cart drawer, about, custom order call-out, FAQ, newsletter, footer.

**Categories:** Portraits, Personalised Key Chains, Personalised Bobbleheads, Earrings, and Catalog (all products).

All products, prices, FAQ answers and the contact email are dummy data. Product images in `img/products/` are illustrated placeholders (SVG) to be replaced with real or AI-generated product photos later.

## Open in VS Code
1. Unzip, then **File → Open Folder…** and choose `ozkala-creations`.
2. Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**. Or just open `index.html` in a browser.

## Project structure
```
index.html   page markup and copy
styles.css   colours (CSS variables at top), layout, responsive rules
script.js    product data, filters, cart, newsletter demo
img/         logo.jpg, hero.svg and products/ (placeholder product images)
```

## Replace placeholders with real images
1. Put product photos in `img/products/` (e.g. `family-portrait.jpg`, square images look best).
2. In `script.js`, change the product's `image:` value in the `PRODUCTS` array to the new path.
3. The category tiles near the top of `index.html` use the same files, so update those `<img src>` paths too.

## Colours and font
Palette variables are at the top of `styles.css` (ink black from the logo, laser ember red, birch wood, warm paper). The font is Poppins, loaded from Google Fonts.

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
