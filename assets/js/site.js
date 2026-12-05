/* ==========================================================================
   Wraggs2Riches™ Digital Market — site behaviour
   Navigation, cart, checkout, catalog rendering.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     CONFIG
     --------------------------------------------------------------------- */
  var CONFIG = {
    // Set this to your payment provider's checkout endpoint (e.g. a Stripe
    // Checkout Session creator on a Worker) to enable live payment.
    // While empty, the checkout form collects the order but cannot take payment.
    CHECKOUT_ENDPOINT: "",
    CART_KEY: "w2r_cart_v1"
  };

  /* ---------------------------------------------------------------------
     NAV
     --------------------------------------------------------------------- */
  var NAV = [
    { href: "index.html",                label: "Home" },
    { href: "digital-products.html",     label: "Digital Products" },
    { href: "ai-creator-tools.html",     label: "AI Creator Tools" },
    { href: "online-courses.html",       label: "Online Courses" },
    { href: "community-memberships.html",label: "Community Memberships" },
    { href: "fashion-confidence.html",   label: "Fashion & Confidence" },
    { href: "educator-resources.html",   label: "Educator Resources" },
    { href: "premium-bundles.html",      label: "Premium Bundles" },
    { href: "booking.html",              label: "Booking Services" }
  ];

  var HEADER_NAV = ["digital-products.html", "online-courses.html", "premium-bundles.html", "booking.html"];

  var current = (location.pathname.split("/").pop() || "index.html");
  if (current === "") current = "index.html";

  /* ---------------------------------------------------------------------
     Helpers
     --------------------------------------------------------------------- */
  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (k === "class") n.className = attrs[k]; else n.setAttribute(k, attrs[k]); }
    if (html != null) n.innerHTML = html;
    return n;
  }
  function money(amount, currency) {
    var c = currency || (window.W2R_CURRENCY || "USD");
    try {
      return new Intl.NumberFormat(undefined, { style: "currency", currency: c }).format(amount);
    } catch (e) {
      return c + " " + Number(amount).toFixed(2);
    }
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  /* ---------------------------------------------------------------------
     CART STATE
     --------------------------------------------------------------------- */
  var cart = [];
  try {
    cart = JSON.parse(localStorage.getItem(CONFIG.CART_KEY) || "[]") || [];
  } catch (e) { cart = []; }

  function saveCart() {
    try { localStorage.setItem(CONFIG.CART_KEY, JSON.stringify(cart)); } catch (e) {}
  }
  function cartCount() {
    return cart.reduce(function (n, i) { return n + i.qty; }, 0);
  }
  function cartTotal() {
    return cart.reduce(function (n, i) { return n + i.price * i.qty; }, 0);
  }
  function addToCart(product) {
    var found = cart.filter(function (i) { return i.id === product.id; })[0];
    if (found) found.qty += 1;
    else cart.push({
      id: product.id, name: product.name, price: Number(product.price),
      currency: product.currency || window.W2R_CURRENCY || "USD",
      image: product.image || "", qty: 1
    });
    saveCart(); renderCart(); openDrawer();
  }
  function setQty(id, delta) {
    cart = cart.map(function (i) {
      if (i.id === id) i.qty = Math.max(0, i.qty + delta);
      return i;
    }).filter(function (i) { return i.qty > 0; });
    saveCart(); renderCart();
  }
  function removeItem(id) {
    cart = cart.filter(function (i) { return i.id !== id; });
    saveCart(); renderCart();
  }

  /* ---------------------------------------------------------------------
     BUILD: header nav + menu overlay
     --------------------------------------------------------------------- */
  function buildHeaderNav() {
    var nav = document.querySelector(".hdr-nav");
    if (!nav) return;
    nav.innerHTML = "";
    HEADER_NAV.forEach(function (href) {
      var item = NAV.filter(function (n) { return n.href === href; })[0];
      if (!item) return;
      var a = el("a", { href: item.href }, esc(item.label));
      if (item.href === current) a.setAttribute("aria-current", "page");
      nav.appendChild(a);
    });
  }

  function buildMenu() {
    var overlay = el("div", { class: "menu-overlay", id: "menuOverlay", role: "dialog", "aria-modal": "true", "aria-label": "Site menu" });
    var list = NAV.map(function (n, i) {
      var cur = n.href === current ? ' aria-current="page"' : "";
      return '<li><a href="' + n.href + '"' + cur + '><span class="idx">' + String(i + 1).padStart(2, "0") + "</span>" + esc(n.label) + "</a></li>";
    }).join("");

    overlay.innerHTML =
      '<div class="menu-top">' +
        '<a class="brand" href="index.html">' +
          '<span class="brand-mark">W</span>' +
          '<span class="brand-txt"><span class="brand-name">Wraggs2Riches™</span><span class="brand-sub">Digital Market</span></span>' +
        "</a>" +
        '<button class="menu-close" type="button" aria-label="Close menu">✕</button>' +
      "</div>" +
      '<div class="menu-body">' +
        '<ul class="menu-list">' + list + "</ul>" +
        '<div class="menu-aside">' +
          "<h4>The House</h4>" +
          "<p>A curated digital marketplace for creators, educators and anyone building a bolder version of themselves.</p>" +
          "<h4>Enquiries</h4>" +
          '<p><a href="mailto:hello@wraggs2riches.com" style="color:var(--gold-300)">hello@wraggs2riches.com</a></p>' +
        "</div>" +
      "</div>" +
      '<div class="menu-foot">Wraggs2Riches™ Digital Market</div>';

    document.body.appendChild(overlay);
    overlay.querySelector(".menu-close").addEventListener("click", closeMenu);
    overlay.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { closeMenu(); });
    });
  }

  function openMenu() {
    var m = document.getElementById("menuOverlay");
    if (!m) return;
    m.classList.add("is-open");
    document.body.classList.add("is-locked");
  }
  function closeMenu() {
    var m = document.getElementById("menuOverlay");
    if (!m) return;
    m.classList.remove("is-open");
    document.body.classList.remove("is-locked");
  }

  /* ---------------------------------------------------------------------
     BUILD: cart drawer
     --------------------------------------------------------------------- */
  function buildDrawer() {
    var scrim = el("div", { class: "scrim", id: "scrim" });
    var drawer = el("aside", { class: "drawer", id: "cartDrawer", role: "dialog", "aria-modal": "true", "aria-label": "Shopping bag" });
    drawer.innerHTML =
      '<div class="drawer-head">' +
        "<h3>Your Bag</h3>" +
        '<button class="icon-btn" type="button" data-close-drawer aria-label="Close bag">✕</button>' +
      "</div>" +
      '<div class="drawer-body" id="cartBody"></div>' +
      '<div class="drawer-foot" id="cartFoot"></div>';
    document.body.appendChild(scrim);
    document.body.appendChild(drawer);

    scrim.addEventListener("click", closeDrawer);
    drawer.querySelector("[data-close-drawer]").addEventListener("click", closeDrawer);
  }

  function renderCart() {
    var body = document.getElementById("cartBody");
    var foot = document.getElementById("cartFoot");
    if (!body || !foot) return;

    // header counters
    document.querySelectorAll(".cart-count").forEach(function (n) {
      var c = cartCount();
      n.textContent = c;
      n.setAttribute("data-empty", c === 0 ? "true" : "false");
    });

    if (!cart.length) {
      body.innerHTML =
        '<div class="empty" style="padding:2.4rem 1.2rem">' +
          '<div class="empty-mark">✦</div>' +
          "<h3>Your bag is empty</h3>" +
          "<p>Explore the collections to find something worth keeping.</p>" +
          '<a class="btn btn-ghost btn-sm" href="digital-products.html">Browse the market</a>' +
        "</div>";
      foot.innerHTML = "";
      return;
    }

    body.innerHTML = cart.map(function (i) {
      var img = i.image
        ? '<img src="' + esc(i.image) + '" alt="" loading="lazy">'
        : '<img alt="" aria-hidden="true">';
      return (
        '<div class="line-item">' + img +
          '<div class="li-body">' +
            "<h4>" + esc(i.name) + "</h4>" +
            '<div class="li-meta">' + money(i.price, i.currency) + "</div>" +
            '<div class="qty">' +
              '<button type="button" data-dec="' + esc(i.id) + '" aria-label="Decrease quantity">−</button>' +
              "<span>" + i.qty + "</span>" +
              '<button type="button" data-inc="' + esc(i.id) + '" aria-label="Increase quantity">+</button>' +
            "</div>" +
            '<button type="button" class="li-remove" data-rm="' + esc(i.id) + '">Remove</button>' +
          "</div>" +
          '<div class="price" style="font-size:1.05rem">' + money(i.price * i.qty, i.currency) + "</div>" +
        "</div>"
      );
    }).join("");

    body.querySelectorAll("[data-inc]").forEach(function (b) {
      b.addEventListener("click", function () { setQty(b.getAttribute("data-inc"), 1); });
    });
    body.querySelectorAll("[data-dec]").forEach(function (b) {
      b.addEventListener("click", function () { setQty(b.getAttribute("data-dec"), -1); });
    });
    body.querySelectorAll("[data-rm]").forEach(function (b) {
      b.addEventListener("click", function () { removeItem(b.getAttribute("data-rm")); });
    });

    var cur = cart[0].currency;
    foot.innerHTML =
      '<div class="totals">' +
        "<div><span>Subtotal</span><span>" + money(cartTotal(), cur) + "</span></div>" +
        "<div><span>Tax &amp; delivery</span><span>Calculated at checkout</span></div>" +
        '<div class="grand"><span>Total</span><span>' + money(cartTotal(), cur) + "</span></div>" +
      "</div>" +
      '<button class="btn btn-gold btn-block" type="button" id="goCheckout">Secure checkout</button>';

    var go = document.getElementById("goCheckout");
    if (go) go.addEventListener("click", function () { closeDrawer(); openCheckout(); });
  }

  function openDrawer() {
    var d = document.getElementById("cartDrawer");
    var s = document.getElementById("scrim");
    if (!d) return;
    d.classList.add("is-open");
    if (s) s.classList.add("is-open");
    document.body.classList.add("is-locked");
  }
  function closeDrawer() {
    var d = document.getElementById("cartDrawer");
    var s = document.getElementById("scrim");
    if (!d) return;
    d.classList.remove("is-open");
    if (s) s.classList.remove("is-open");
    document.body.classList.remove("is-locked");
  }

  /* ---------------------------------------------------------------------
     BUILD: checkout modal
     --------------------------------------------------------------------- */
  function buildCheckout() {
    var modal = el("div", { class: "modal", id: "checkoutModal", role: "dialog", "aria-modal": "true", "aria-label": "Checkout" });
    var live = !!CONFIG.CHECKOUT_ENDPOINT;
    modal.innerHTML =
      '<div class="scrim is-open" data-close-checkout style="position:absolute;inset:0;z-index:1"></div>' +
      '<div class="modal-card">' +
        '<button class="modal-close" type="button" data-close-checkout aria-label="Close checkout">✕</button>' +
        "<h3>Secure Checkout</h3>" +
        '<p class="lede">Review your order and confirm your details.</p>' +
        '<div id="checkoutSummary" class="totals" style="margin-bottom:1.4rem"></div>' +
        (live
          ? '<div class="notice">You will be redirected to our secure payment provider to complete your purchase.</div>'
          : '<div class="notice notice--warn"><strong>Payment is not yet connected.</strong> Your order details can be recorded, but no card will be charged until a payment provider is linked to this store.</div>') +
        '<form id="checkoutForm" novalidate>' +
          '<div class="field-row">' +
            '<div class="field"><label for="co-name">Full name</label><input id="co-name" name="name" type="text" autocomplete="name" required></div>' +
            '<div class="field"><label for="co-email">Email</label><input id="co-email" name="email" type="email" autocomplete="email" required></div>' +
          "</div>" +
          '<div class="field"><label for="co-note">Order notes (optional)</label><textarea id="co-note" name="note" placeholder="Anything we should know?"></textarea></div>' +
          '<button class="btn btn-gold btn-block" type="submit" id="payBtn"' + (live ? "" : " disabled") + ">" +
            (live ? "Pay securely" : "Payment not connected") +
          "</button>" +
          '<p class="form-note">By continuing you agree to the store terms and privacy policy.</p>' +
        "</form>" +
      "</div>";
    document.body.appendChild(modal);

    modal.querySelectorAll("[data-close-checkout]").forEach(function (b) {
      b.addEventListener("click", closeCheckout);
    });
    modal.querySelector("#checkoutForm").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!CONFIG.CHECKOUT_ENDPOINT) return;
      var data = {
        items: cart.map(function (i) { return { id: i.id, name: i.name, price: i.price, qty: i.qty }; }),
        total: cartTotal(),
        currency: cart[0] ? cart[0].currency : (window.W2R_CURRENCY || "USD"),
        name: e.target.name.value,
        email: e.target.email.value,
        note: e.target.note.value
      };
      fetch(CONFIG.CHECKOUT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      }).then(function (r) { return r.json(); }).then(function (res) {
        if (res && res.url) { window.location.href = res.url; }
        else { alert("We could not start checkout. Please try again."); }
      }).catch(function () {
        alert("We could not start checkout. Please try again.");
      });
    });
  }

  function openCheckout() {
    var m = document.getElementById("checkoutModal");
    if (!m) return;
    var summary = document.getElementById("checkoutSummary");
    if (summary) {
      if (!cart.length) {
        summary.innerHTML = "<div><span>Your bag is empty</span><span></span></div>";
      } else {
        var cur = cart[0].currency;
        summary.innerHTML = cart.map(function (i) {
          return "<div><span>" + esc(i.name) + " × " + i.qty + "</span><span>" + money(i.price * i.qty, i.currency) + "</span></div>";
        }).join("") +
        '<div class="grand"><span>Total</span><span>' + money(cartTotal(), cur) + "</span></div>";
      }
    }
    m.classList.add("is-open");
    document.body.classList.add("is-locked");
  }
  function closeCheckout() {
    var m = document.getElementById("checkoutModal");
    if (!m) return;
    m.classList.remove("is-open");
    document.body.classList.remove("is-locked");
  }

  /* ---------------------------------------------------------------------
     CATALOG RENDERING
     --------------------------------------------------------------------- */
  function renderCatalogs() {
    document.querySelectorAll("[data-catalog]").forEach(function (host) {
      var key = host.getAttribute("data-catalog");
      var items = (window.W2R_CATALOG && window.W2R_CATALOG[key]) || [];

      if (!items.length) {
        host.innerHTML =
          '<div class="empty">' +
            '<div class="empty-mark">✦</div>' +
            "<h3>This collection is being curated</h3>" +
            "<p>New pieces are added regularly. Join the list below and you will be the first to know when this collection opens.</p>" +
            '<a class="btn btn-ghost btn-sm" href="#notify">Join the list</a>' +
          "</div>";
        return;
      }

      host.innerHTML = items.map(function (p, idx) {
        var isBooking = key === "booking-services";
        var media = p.image
          ? '<div class="product-media"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">' +
            (p.badge ? '<span class="product-badge">' + esc(p.badge) + "</span>" : "") + "</div>"
          : '<div class="product-media">' + (p.badge ? '<span class="product-badge">' + esc(p.badge) + "</span>" : "") + "</div>";

        var action = isBooking
          ? '<a class="btn btn-dark btn-sm" href="booking.html#request">Request booking</a>'
          : '<button class="btn btn-gold btn-sm" type="button" data-add="' + idx + '">' + esc(p.cta || "Add to cart") + "</button>";

        return (
          '<article class="product">' + media +
            '<div class="product-body">' +
              "<h3>" + esc(p.name) + "</h3>" +
              (p.blurb ? "<p>" + esc(p.blurb) + "</p>" : "") +
              '<div class="product-foot">' +
                '<span class="price">' + money(p.price, p.currency) + "</span>" +
                action +
              "</div>" +
            "</div>" +
          "</article>"
        );
      }).join("");

      host.querySelectorAll("[data-add]").forEach(function (b) {
        b.addEventListener("click", function () {
          addToCart(items[Number(b.getAttribute("data-add"))]);
        });
      });
    });
  }

  /* ---------------------------------------------------------------------
     INIT
     --------------------------------------------------------------------- */
  function init() {
    buildHeaderNav();
    buildMenu();
    buildDrawer();
    buildCheckout();
    renderCatalogs();
    renderCart();

    document.querySelectorAll("[data-open-menu]").forEach(function (b) {
      b.addEventListener("click", openMenu);
    });
    document.querySelectorAll("[data-open-cart]").forEach(function (b) {
      b.addEventListener("click", openDrawer);
    });

    // newsletter / notify forms
    document.querySelectorAll("[data-notify-form]").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var note = f.querySelector("[data-notify-msg]");
        if (note) {
          note.hidden = false;
          note.textContent = "Thank you — you are on the list.";
        }
        f.reset();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeMenu(); closeDrawer(); closeCheckout(); }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
