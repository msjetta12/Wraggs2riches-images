/* ==========================================================================
   Wraggs2Riches™ Digital Market — site behaviour
   Navigation, search, breadcrumbs, cart, checkout, catalog rendering.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     CONFIG
     --------------------------------------------------------------------- */
  var CONFIG = {
    CHECKOUT_ENDPOINT: "",   // set to enable live payment
    ACCOUNT_ENDPOINT: "",    // set to enable real accounts
    CART_KEY: "w2r_cart_v1"
  };

  var ANNOUNCEMENT = "Discover. Create. Grow. Refuse to Shrink.";

  /* ---------------------------------------------------------------------
     NAVIGATION
     --------------------------------------------------------------------- */
  var COLLECTIONS = [
    { href: "digital-products.html",      label: "Digital Products" },
    { href: "ai-creator-tools.html",      label: "AI Creator Tools" },
    { href: "online-courses.html",        label: "Online Courses" },
    { href: "community-memberships.html", label: "Community Memberships" },
    { href: "fashion-confidence.html",    label: "Fashion & Confidence" },
    { href: "educator-resources.html",    label: "Educator Resources" },
    { href: "premium-bundles.html",       label: "Premium Bundles" },
    { href: "booking.html",               label: "Booking Services" }
  ];

  var NAV = [
    { href: "index.html", label: "Home" },
    { href: "index.html#collections", label: "Shop Collections", children: COLLECTIONS },
    { href: "ai-creator-tools.html", label: "AI Creator Lab" },
    { href: "online-courses.html", label: "Courses" },
    { href: "community-memberships.html", label: "Community" },
    { href: "free-resources.html", label: "Free Resources" },
    { href: "about.html", label: "About the Founder" },
    { href: "booking.html", label: "Contact & Booking" }
  ];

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
    } catch (e) { return c + " " + Number(amount).toFixed(2); }
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }
  function allProducts() {
    var out = [];
    var cat = window.W2R_CATALOG || {};
    Object.keys(cat).forEach(function (k) {
      (cat[k] || []).forEach(function (p) { out.push(Object.assign({ category: k }, p)); });
    });
    return out;
  }

  /* ---------------------------------------------------------------------
     CART
     --------------------------------------------------------------------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(CONFIG.CART_KEY) || "[]") || []; } catch (e) { cart = []; }

  function saveCart() { try { localStorage.setItem(CONFIG.CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function cartCount() { return cart.reduce(function (n, i) { return n + i.qty; }, 0); }
  function cartTotal() { return cart.reduce(function (n, i) { return n + i.price * i.qty; }, 0); }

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
    cart = cart.map(function (i) { if (i.id === id) i.qty = Math.max(0, i.qty + delta); return i; })
               .filter(function (i) { return i.qty > 0; });
    saveCart(); renderCart();
  }
  function removeItem(id) { cart = cart.filter(function (i) { return i.id !== id; }); saveCart(); renderCart(); }

  /* ---------------------------------------------------------------------
     Announcement bar
     --------------------------------------------------------------------- */
  function buildAnnouncement() {
    var bar = document.querySelector(".announce");
    if (bar) bar.innerHTML = esc(ANNOUNCEMENT);
  }

  /* ---------------------------------------------------------------------
     Header navigation
     --------------------------------------------------------------------- */
  function buildHeaderNav() {
    var nav = document.querySelector(".hdr-nav");
    if (!nav) return;
    nav.innerHTML = "";

    NAV.forEach(function (item) {
      var isActive = item.href === current ||
        (item.children && item.children.some(function (c) { return c.href === current; }));

      if (item.children) {
        var wrap = el("div", { class: "nav-item has-children" });
        var btn = el("button", { type: "button", class: "nav-link", "aria-expanded": "false", "aria-haspopup": "true" }, esc(item.label) + ' <span class="caret" aria-hidden="true">▾</span>');
        if (isActive) btn.setAttribute("aria-current", "page");

        var sub = el("div", { class: "nav-sub" });
        sub.innerHTML = item.children.map(function (c) {
          var cur = c.href === current ? ' aria-current="page"' : "";
          return '<a href="' + c.href + '"' + cur + ">" + esc(c.label) + "</a>";
        }).join("");

        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          var open = wrap.classList.toggle("is-open");
          btn.setAttribute("aria-expanded", open ? "true" : "false");
        });
        wrap.appendChild(btn);
        wrap.appendChild(sub);
        nav.appendChild(wrap);
      } else {
        var a = el("a", { href: item.href, class: "nav-link" }, esc(item.label));
        if (item.href === current) a.setAttribute("aria-current", "page");
        nav.appendChild(a);
      }
    });

    document.addEventListener("click", function () {
      nav.querySelectorAll(".has-children.is-open").forEach(function (n) {
        n.classList.remove("is-open");
        var b = n.querySelector(".nav-link");
        if (b) b.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------------------------------------------------------------------
     Full-screen menu
     --------------------------------------------------------------------- */
  function buildMenu() {
    var overlay = el("div", { class: "menu-overlay", id: "menuOverlay", role: "dialog", "aria-modal": "true", "aria-label": "Site menu" });

    var list = NAV.map(function (n, i) {
      var cur = n.href === current ? ' aria-current="page"' : "";
      var row = '<li><a href="' + n.href + '"' + cur + '><span class="idx">' + String(i + 1).padStart(2, "0") + "</span>" + esc(n.label) + "</a></li>";
      if (n.children) {
        row += '<li class="menu-sub"><ul>' + n.children.map(function (c) {
          var cc = c.href === current ? ' aria-current="page"' : "";
          return '<li><a href="' + c.href + '"' + cc + ">" + esc(c.label) + "</a></li>";
        }).join("") + "</ul></li>";
      }
      return row;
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
    overlay.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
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
     Breadcrumbs
     --------------------------------------------------------------------- */
  function buildBreadcrumbs() {
    var page = document.body.getAttribute("data-page");
    if (!page || page === "home") return;
    var main = document.querySelector("main");
    if (!main || main.querySelector(".breadcrumbs")) return;

    var label = null;
    COLLECTIONS.forEach(function (c) { if (c.href === current) label = c.label; });
    if (!label) {
      NAV.forEach(function (n) { if (n.href === current) label = n.label; });
    }
    if (!label) return;

    var isCollection = COLLECTIONS.some(function (c) { return c.href === current; });

    var trail = '<a href="index.html">Home</a><span aria-hidden="true">/</span>';
    if (isCollection) trail += '<a href="index.html#collections">Shop Collections</a><span aria-hidden="true">/</span>';
    trail += '<span aria-current="page">' + esc(label) + "</span>";

    var nav = el("nav", { class: "breadcrumbs", "aria-label": "Breadcrumb" }, trail);
    main.insertBefore(nav, main.firstChild);
  }

  /* ---------------------------------------------------------------------
     Search
     --------------------------------------------------------------------- */
  function buildSearch() {
    var overlay = el("div", { class: "search-overlay", id: "searchOverlay", role: "dialog", "aria-modal": "true", "aria-label": "Search products" });
    overlay.innerHTML =
      '<div class="search-panel">' +
        '<div class="search-head">' +
          '<input id="searchInput" type="search" placeholder="Search the market…" aria-label="Search products" autocomplete="off">' +
          '<button class="search-close" type="button" aria-label="Close search">✕</button>' +
        "</div>" +
        '<div class="search-filters">' +
          '<label class="sr-only" for="filterCategory">Category</label>' +
          '<select id="filterCategory"><option value="">All collections</option>' +
            COLLECTIONS.map(function (c) { return '<option value="' + c.href.replace(".html", "") + '">' + esc(c.label) + "</option>"; }).join("") +
          "</select>" +
          '<label class="sr-only" for="filterSort">Sort</label>' +
          '<select id="filterSort">' +
            '<option value="">Sort: featured</option>' +
            '<option value="price-asc">Price: low to high</option>' +
            '<option value="price-desc">Price: high to low</option>' +
            '<option value="name">Name A–Z</option>' +
          "</select>" +
        "</div>" +
        '<div class="search-results" id="searchResults"></div>' +
      "</div>";
    document.body.appendChild(overlay);

    overlay.querySelector(".search-close").addEventListener("click", closeSearch);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) closeSearch(); });

    var input = overlay.querySelector("#searchInput");
    var catSel = overlay.querySelector("#filterCategory");
    var sortSel = overlay.querySelector("#filterSort");
    [input, catSel, sortSel].forEach(function (n) {
      n.addEventListener("input", runSearch);
      n.addEventListener("change", runSearch);
    });
  }

  function runSearch() {
    var q = (document.getElementById("searchInput").value || "").toLowerCase().trim();
    var cat = document.getElementById("filterCategory").value;
    var sort = document.getElementById("filterSort").value;
    var host = document.getElementById("searchResults");
    if (!host) return;

    var items = allProducts().filter(function (p) {
      if (cat && p.category !== cat) return false;
      if (!q) return true;
      return (p.name + " " + (p.blurb || "")).toLowerCase().indexOf(q) !== -1;
    });

    if (sort === "price-asc") items.sort(function (a, b) { return a.price - b.price; });
    if (sort === "price-desc") items.sort(function (a, b) { return b.price - a.price; });
    if (sort === "name") items.sort(function (a, b) { return a.name.localeCompare(b.name); });

    if (!items.length) {
      host.innerHTML =
        '<div class="empty" style="padding:2.4rem 1.2rem">' +
          '<div class="empty-mark">✦</div>' +
          "<h3>No products to search yet</h3>" +
          "<p>The catalogue is empty, so there is nothing to match. Products appear here as soon as they are added.</p>" +
          '<a class="btn btn-ghost btn-sm" href="index.html#collections">Browse collections</a>' +
        "</div>";
      return;
    }

    host.innerHTML = items.map(function (p, i) {
      return '<a class="search-row" href="' + p.category + '.html">' +
        '<span class="search-row-name">' + esc(p.name) + "</span>" +
        '<span class="search-row-price">' + money(p.price, p.currency) + "</span>" +
      "</a>";
    }).join("");
  }

  function openSearch() {
    var o = document.getElementById("searchOverlay");
    if (!o) return;
    o.classList.add("is-open");
    document.body.classList.add("is-locked");
    runSearch();
    setTimeout(function () { var i = document.getElementById("searchInput"); if (i) i.focus(); }, 60);
  }
  function closeSearch() {
    var o = document.getElementById("searchOverlay");
    if (!o) return;
    o.classList.remove("is-open");
    document.body.classList.remove("is-locked");
  }

  /* ---------------------------------------------------------------------
     Account
     --------------------------------------------------------------------- */
  function buildAccount() {
    var modal = el("div", { class: "modal", id: "accountModal", role: "dialog", "aria-modal": "true", "aria-label": "Account" });
    modal.innerHTML =
      '<div class="modal-card">' +
        '<button class="modal-close" type="button" data-close-account aria-label="Close">✕</button>' +
        "<h3>Your Account</h3>" +
        '<p class="lede">Sign in to track orders, revisit your downloads and manage your membership.</p>' +
        '<div class="notice notice--warn"><strong>Accounts are not yet enabled.</strong> Customer sign-in needs an identity provider connected to this store. Until then, your bag is saved on this device.</div>' +
        '<form data-notify-form novalidate>' +
          '<div class="field"><label for="ac-email">Email</label><input id="ac-email" type="email" name="email" placeholder="Your email address" required></div>' +
          '<button class="btn btn-gold btn-block" type="submit">Notify me when accounts open</button>' +
          '<p class="form-note" data-notify-msg hidden></p>' +
        "</form>" +
      "</div>";
    document.body.appendChild(modal);
    modal.querySelectorAll("[data-close-account]").forEach(function (b) {
      b.addEventListener("click", closeAccount);
    });
    modal.addEventListener("click", function (e) { if (e.target === modal) closeAccount(); });
  }
  function openAccount() {
    var m = document.getElementById("accountModal");
    if (!m) return;
    m.classList.add("is-open");
    document.body.classList.add("is-locked");
  }
  function closeAccount() {
    var m = document.getElementById("accountModal");
    if (!m) return;
    m.classList.remove("is-open");
    document.body.classList.remove("is-locked");
  }

  /* ---------------------------------------------------------------------
     Cart drawer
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
          '<a class="btn btn-ghost btn-sm" href="index.html#collections">Browse the market</a>' +
        "</div>";
      foot.innerHTML = "";
      return;
    }

    body.innerHTML = cart.map(function (i) {
      var img = i.image ? '<img src="' + esc(i.image) + '" alt="" loading="lazy">' : '<img alt="" aria-hidden="true">';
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

    body.querySelectorAll("[data-inc]").forEach(function (b) { b.addEventListener("click", function () { setQty(b.getAttribute("data-inc"), 1); }); });
    body.querySelectorAll("[data-dec]").forEach(function (b) { b.addEventListener("click", function () { setQty(b.getAttribute("data-dec"), -1); }); });
    body.querySelectorAll("[data-rm]").forEach(function (b) { b.addEventListener("click", function () { removeItem(b.getAttribute("data-rm")); }); });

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
    var d = document.getElementById("cartDrawer"), s = document.getElementById("scrim");
    if (!d) return;
    d.classList.add("is-open");
    if (s) s.classList.add("is-open");
    document.body.classList.add("is-locked");
  }
  function closeDrawer() {
    var d = document.getElementById("cartDrawer"), s = document.getElementById("scrim");
    if (!d) return;
    d.classList.remove("is-open");
    if (s) s.classList.remove("is-open");
    document.body.classList.remove("is-locked");
  }

  /* ---------------------------------------------------------------------
     Checkout
     --------------------------------------------------------------------- */
  function buildCheckout() {
    var modal = el("div", { class: "modal", id: "checkoutModal", role: "dialog", "aria-modal": "true", "aria-label": "Checkout" });
    var live = !!CONFIG.CHECKOUT_ENDPOINT;
    modal.innerHTML =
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
    modal.addEventListener("click", function (e) { if (e.target === modal) closeCheckout(); });
    modal.querySelectorAll("[data-close-checkout]").forEach(function (b) { b.addEventListener("click", closeCheckout); });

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
        if (res && res.url) window.location.href = res.url;
        else alert("We could not start checkout. Please try again.");
      }).catch(function () { alert("We could not start checkout. Please try again."); });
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
        }).join("") + '<div class="grand"><span>Total</span><span>' + money(cartTotal(), cur) + "</span></div>";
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
     Catalog rendering
     --------------------------------------------------------------------- */
  function productCard(p, idx, key) {
    var isBooking = key === "booking-services";
    var soon = p.availability === "soon";
    var media = '<div class="product-media">' +
      (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">' : "") +
      (p.badge ? '<span class="product-badge">' + esc(p.badge) + "</span>" : "") +
      (soon ? '<span class="product-badge product-badge--soon">Coming soon</span>' : "") +
      "</div>";
    var action = isBooking
      ? '<a class="btn btn-dark btn-sm" href="booking.html#request">Request booking</a>'
      : soon
        ? '<button class="btn btn-ghost btn-sm" type="button" disabled>Coming soon</button>'
        : '<button class="btn btn-gold btn-sm" type="button" data-add="' + idx + '">' + esc(p.cta || "Add to Bag") + "</button>";
    return '<article class="product" data-category="' + esc(p.category || "") + '" data-availability="' + (soon ? "soon" : "in") + '" data-price="' + Number(p.price || 0) + '" data-name="' + esc(p.name) + '">' + media +
      '<div class="product-body">' +
        "<h3>" + esc(p.name) + "</h3>" +
        (p.blurb ? "<p>" + esc(p.blurb) + "</p>" : "") +
        '<div class="product-foot">' +
          '<span class="price">' + (soon && !p.price ? "—" : money(p.price, p.currency)) + "</span>" + action +
        "</div>" +
        '<a class="product-link" href="product.html?id=' + encodeURIComponent(p.id) + '">View details →</a>' +
      "</div></article>";
  }

  function emptyState() {
    return '<div class="empty">' +
      '<div class="empty-mark">✦</div>' +
      "<h3>This collection is being curated</h3>" +
      "<p>New pieces are added regularly. Join the list and you will be the first to know when this collection opens.</p>" +
      '<a class="btn btn-ghost btn-sm" href="#notify">Join the list</a>' +
    "</div>";
  }

  function renderCatalogs() {
    document.querySelectorAll("[data-catalog]").forEach(function (host) {
      var key = host.getAttribute("data-catalog");
      var items = (window.W2R_CATALOG && window.W2R_CATALOG[key]) || [];
      if (!items.length) { host.innerHTML = emptyState(); return; }
      host.innerHTML = items.map(function (p, i) { return productCard(p, i, key); }).join("");
      host.querySelectorAll("[data-add]").forEach(function (b) {
        b.addEventListener("click", function () { addToCart(items[Number(b.getAttribute("data-add"))]); });
      });
    });
  }

  /* Featured products — pulls from the real catalogue, never invents */
  function renderFeatured() {
    var host = document.querySelector("[data-featured]");
    if (!host) return;
    var limit = Number(host.getAttribute("data-featured")) || 4;
    var items = allProducts().filter(function (p) { return p.featured; });
    if (!items.length) items = allProducts();
    items = items.slice(0, limit);

    if (!items.length) { host.innerHTML = emptyState(); return; }

    host.innerHTML = items.map(function (p, i) { return productCard(p, i, p.category); }).join("");
    host.querySelectorAll("[data-add]").forEach(function (b) {
      b.addEventListener("click", function () { addToCart(items[Number(b.getAttribute("data-add"))]); });
    });
  }

  /* ---------------------------------------------------------------------
     Init
     --------------------------------------------------------------------- */
  function init() {
    buildAnnouncement();
    buildHeaderNav();
    buildMenu();
    buildSearch();
    buildAccount();
    buildDrawer();
    buildCheckout();
    buildBreadcrumbs();
    renderCatalogs();
    renderFeatured();
    renderCart();

    document.querySelectorAll("[data-open-menu]").forEach(function (b) { b.addEventListener("click", openMenu); });
    document.querySelectorAll("[data-open-cart]").forEach(function (b) { b.addEventListener("click", openDrawer); });
    document.querySelectorAll("[data-open-search]").forEach(function (b) { b.addEventListener("click", openSearch); });
    document.querySelectorAll("[data-open-account]").forEach(function (b) { b.addEventListener("click", openAccount); });

    document.querySelectorAll("[data-notify-form]").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var note = f.querySelector("[data-notify-msg]");
        if (note) { note.hidden = false; note.textContent = "Thank you — you are on the list."; }
        f.reset();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeMenu(); closeDrawer(); closeCheckout(); closeSearch(); closeAccount(); }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
