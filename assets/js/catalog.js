/* ==========================================================================
   Wraggs2Riches™ Digital Market — CATALOG
   --------------------------------------------------------------------------
   This file is the single place products and prices live.
   Nothing here is pre-filled: no products or prices have been invented.

   To add a product, append an object to the matching category array:

     {
       id:       "unique-slug",          // required, must be unique
       name:     "Product name",         // required
       price:    0,                      // required, number only (no currency symbol)
       currency: "USD",                  // optional, defaults to W2R_CURRENCY
       image:    "assets/hero/hero-2.jpg", // optional
       blurb:    "One short sentence.",  // optional
       badge:    "New",                  // optional
       cta:      "Add to cart"           // optional, defaults to "Add to cart"
     }

   Categories map 1:1 to the pages of the site.
   ========================================================================== */

window.W2R_CURRENCY = "USD";

window.W2R_CATALOG = {
  "digital-products": [],
  "ai-creator-tools": [],
  "online-courses": [],
  "community-memberships": [],
  "fashion-confidence": [],
  "educator-resources": [],
  "premium-bundles": [],
  "booking-services": []
};
