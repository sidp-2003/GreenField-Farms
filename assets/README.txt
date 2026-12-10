FOOD & FARM STORE TEMPLATE - QUICK SETUP
=========================================
Unzip, double-click index.html to preview. Save a file and refresh to see changes.

1. WHATSAPP NUMBER (do this first)
   Open js/app.js. At the top, change:
     phone: "919999999999"        (country code + number, digits only)
     displayPhone: "+91 99999 99999"
     currency: "₹"
   All orders and enquiries go to this number.

2. PRODUCTS AND PRICES
   In js/app.js, edit the PRODUCTS list (one line per product):
     name, price, unit ("kg" or "piece"), desc, cat (filter group), tag (badge)
   To add one: copy a line, give it a new unique id and slug.
   To remove one: delete its line. Keep the commas and quotes.

3. PHOTOS
   assets/products/<slug>.jpg   one per product (file name = its slug)
                                portrait 4:5, ~1200x1500, under 300 KB
   assets/farm.jpg              "Our farm" section
   assets/og.jpg                link preview image, 1200x630
   Missing photos show a coloured placeholder, so nothing breaks.

4. TEXT
   Open index.html and use Find (Cmd/Ctrl + F) to change the business name
   ("Greenfield"), headlines, and the reviews ("Kind words"). Replace the
   placeholder reviews with real ones or delete that section.

5. SEO DETAILS
   In index.html replace YOUR CITY, YOUR STATE and YOUR-DOMAIN.com.
   Do the same in robots.txt and sitemap.xml.
   No domain yet? Delete the canonical line in index.html and the
   "Sitemap:" line in robots.txt.

6. COLOURS
   css/styles.css, top lines (--forest, --moss, --sun, --clay). Change the
   hex values and the whole site updates.

7. PUT IT ONLINE (FREE)
   Go to app.netlify.com/drop and drag the whole folder onto the page.
   You get a live link at once. Add a custom domain later in its settings.

BEFORE LAUNCH: place a test order from your phone and check it reaches
your WhatsApp.

TROUBLESHOOTING
   Unstyled page    -> keep the file at css/styles.css
   Cart not working -> a comma or quote is missing in the PRODUCTS list
   Photo missing    -> file name must match the slug, lowercase, .jpg
