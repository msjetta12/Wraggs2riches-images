/* ==========================================================================
   Wraggs2Riches™ — collection data, filters, FAQs, related, footer, product page
   Loaded after site.js. Drives every collection page from one source of truth.
   ========================================================================== */
(function () {
  "use strict";

  var C = {
    "digital-products": {
      title: "Digital Products",
      headline: "Everything in Digital Products",
      lede: "Templates, planners, toolkits and e-books — designed to be opened, used and finished. Everything here is digital, so it is yours the moment you check out.",
      categories: ["Templates", "Planners", "Toolkits", "E-books", "Printable Resources"],
      faqs: [
        ["How are these delivered?", "Digitally, immediately after a verified purchase. Nothing ships."],
        ["What format are the files?", "Each product lists its own file format on its detail page, before you buy."],
        ["Can I use these commercially?", "Licensing terms are stated on each product page. Nothing is assumed."]
      ],
      related: ["premium-bundles", "ai-creator-tools", "educator-resources"]
    },

    "ai-creator-tools": {
      title: "AI Creator Tools",
      headline: "Create Smarter. Build Boldly. Imagine Beyond Limits.",
      lede: "Explore innovative AI-powered tools designed to simplify creativity, streamline business tasks and turn your ideas into polished results.",
      categories: ["AI Image and Prompt Generators", "AI Twin and Brand Model Tools", "Social Media Content Tools", "Marketing and Branding Tools", "Digital Product Creation Tools", "Business Productivity Tools"],
      featured: { label: "Try Before You Buy", href: "index.html#ai-demo", text: "Test the AI Prompt Builder before you buy anything. It composes a real, usable prompt from three choices — no account, no cost." },
      faqs: [
        ["Do I need a ChatGPT account?", "Only for tools delivered as custom GPTs. Each tool states its access requirements before purchase."],
        ["Are these web apps or downloads?", "Both exist. Every tool lists its access method — free interactive, downloadable generator, web application, custom GPT link, or member-exclusive."],
        ["Is the AI connected to a live service?", "Only where the integration is operational. Nothing is simulated or presented as AI when it is not."]
      ],
      related: ["online-courses", "digital-products", "premium-bundles"]
    },

    "online-courses": {
      title: "Online Courses",
      headline: "W2R Academy",
      lede: "Learn, build, grow, scale. Structured courses and workshops that take you from curious to capable — at your own pace, on your own schedule.",
      categories: ["AI for beginners", "AI for content creators", "Digital product creation", "Entrepreneurship and business development", "Personal branding", "Educational leadership", "AI for educators", "Professional development", "Confidence and personal growth"],
      faqs: [
        ["How long do I have access?", "Access terms are stated on each course page before purchase."],
        ["Are courses included in membership?", "Eligible courses can be included in membership plans. Each course states whether it is included."],
        ["Is there progress tracking?", "Courses support progress tracking once enrolled, where the course is published."]
      ],
      related: ["community-memberships", "educator-resources", "digital-products"]
    },

    "community-memberships": {
      title: "Community Memberships",
      headline: "The W2R Collective",
      lede: "A community for women ready to create confidently, lead authentically, grow intentionally and build lasting impact.",
      categories: ["Leadership and personal growth", "Confidence and personal branding", "AI and technology", "Entrepreneurship and business growth", "Wealth-building education", "Fashion and personal image", "Purpose and impact", "Legacy building"],
      faqs: [
        ["Is there a free option?", "Membership tiers are configurable. Free and paid options are published only once approved."],
        ["What do members get?", "Community access, member-only events, learning resources, announcements and collaboration opportunities."],
        ["Can I cancel?", "Membership terms are set out in the Membership Terms policy."]
      ],
      related: ["online-courses", "fashion-confidence", "premium-bundles"]
    },

    "fashion-confidence": {
      title: "Fashion & Confidence",
      headline: "Confidence Has No Size Limit.",
      lede: "Refuse To Shrink™ celebrates women who embrace their curves, own their presence and express their individuality without apology. Discover fashion inspiration, personal styling resources, confidence-building experiences and tools designed to help you show up as your most authentic self.",
      categories: ["Plus-size fashion and style", "Fashion education", "Confidence and self-image", "Personal styling resources", "Digital style guides", "Seasonal fashion inspiration", "Refuse To Shrink™ signature experiences"],
      featured: { label: "The Style Edit", href: "#collection", text: "Approved fashion editorials, styling tips and shoppable pieces appear here as they are released. Nothing is published before it is real." },
      faqs: [
        ["Are there physical products?", "Not yet. The boutique is being prepared and will open only once inventory and fulfilment are verified."],
        ["Are these digital or physical?", "Everything currently offered is digital. Physical inventory is not sold until it exists."],
        ["How does styling work?", "Personal styling is available by appointment through Contact & Booking."]
      ],
      related: ["community-memberships", "digital-products", "booking"]
    },

    "educator-resources": {
      title: "Educator Resources",
      headline: "Empowering Educators. Strengthening Leadership. Transforming Learning.",
      lede: "Practical tools and innovative resources designed to help educators work smarter, lead effectively and create meaningful learning experiences.",
      categories: ["Classroom Resources", "Educational Leadership", "Instructional Coaching", "Professional Development", "School Operations", "AI for Educators", "Teacher Productivity", "Assessment and Data Tools"],
      faqs: [
        ["Who are these for?", "Classroom teachers, instructional coaches, campus administrators and school leaders. Use the audience filter to narrow the collection."],
        ["Do these require student data?", "No. No student information is requested or stored through any form on this site."],
        ["Are you affiliated with a district?", "No affiliation or endorsement by any school district or institution is implied."]
      ],
      related: ["online-courses", "digital-products", "booking"]
    },

    "premium-bundles": {
      title: "Premium Bundles",
      headline: "The W2R Vault",
      lede: "Exclusive resources, premium bundles and member perks — the best of the house, gathered behind a single door.",
      categories: ["Premium Bundles", "Member Exclusives", "Creator Toolkits", "Digital Downloads", "Special Offers"],
      faqs: [
        ["Are bundles limited?", "Releases are limited and announced to the list first."],
        ["What is inside a bundle?", "Every bundle lists its full contents on its detail page before purchase."],
        ["Do members get early access?", "Member-exclusive releases and early access are part of the Vault."]
      ],
      related: ["digital-products", "ai-creator-tools", "community-memberships"]
    },

    "booking-services": {
      title: "Booking Services",
      headline: "Let's Build Something Extraordinary.",
      lede: "Whether you are ready to grow your business, elevate your brand, explore AI, strengthen educational leadership or create a transformative learning experience, Wraggs2Riches™ is here to help you take the next step.",
      categories: ["Business Strategy", "Brand Development", "AI Training and Consulting", "Digital Product Development", "Educational Consulting", "Professional Development", "Speaking Engagements", "Workshops and Group Training", "Creative Services", "General Inquiries"],
      faqs: [
        ["How do I start?", "Send an enquiry through the form on this page. You will hear back with availability and next steps."],
        ["Is anything charged up front?", "No. Nothing is charged until a booking is confirmed in writing."],
        ["What should I include?", "Your goal, your timeline and any constraints. The more specific the brief, the better the first conversation."]
      ],
      related: ["community-memberships", "online-courses", "about"]
    }
  };

  window.W2R_COLLECTIONS = C;

  var current = (location.pathname.split("/").pop() || "index.html");
  var key = document.body.getAttribute("data-collection");
  var data = key ? C[key] : null;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  /* ------------------------------------------------------------------
     Category filters — filter the rendered product grid in place
     ------------------------------------------------------------------ */
  function buildFilters() {
    var host = document.querySelector("[data-filters]");
    if (!host || !data) return;

    host.innerHTML =
      '<div class="filter-row">' +
        '<button class="chip is-active" type="button" data-cat="">All</button>' +
        data.categories.map(function (c) {
          return '<button class="chip" type="button" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
        }).join("") +
      "</div>" +
      '<div class="filter-row filter-row--meta">' +
        '<label class="sr-only" for="sortSelect">Sort</label>' +
        '<select id="sortSelect">' +
          "<option value=\"\">Sort: featured</option>" +
          "<option value=\"price-asc\">Price: low to high</option>" +
          "<option value=\"price-desc\">Price: high to low</option>" +
          "<option value=\"name\">Name A–Z</option>" +
        "</select>" +
        '<label class="sr-only" for="availSelect">Availability</label>' +
        '<select id="availSelect">' +
          '<option value="">All availability</option>' +
          '<option value="in">Available now</option>' +
          '<option value="soon">Coming soon</option>' +
        "</select>" +
      "</div>";

    host.querySelectorAll("[data-cat]").forEach(function (b) {
      b.addEventListener("click", function () {
        host.querySelectorAll("[data-cat]").forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active");
        applyFilter(b.getAttribute("data-cat"));
      });
    });
    var sort = host.querySelector("#sortSelect");
    var avail = host.querySelector("#availSelect");
    if (sort) sort.addEventListener("change", function () { applyFilter(null); });
    if (avail) avail.addEventListener("change", function () { applyFilter(null); });
  }

  function applyFilter(cat) {
    var grid = document.querySelector("[data-catalog]");
    if (!grid) return;
    var sortEl = document.getElementById("sortSelect");
    var availEl = document.getElementById("availSelect");
    var sort = sortEl ? sortEl.value : "";
    var avail = availEl ? availEl.value : "";

    var cards = Array.prototype.slice.call(grid.querySelectorAll(".product"));
    if (!cards.length) return;

    cards.forEach(function (card) {
      var c = card.getAttribute("data-category") || "";
      var a = card.getAttribute("data-availability") || "in";
      var show = (!cat || c === cat) && (!avail || a === avail);
      card.hidden = !show;
    });

    if (sort) {
      cards.sort(function (x, y) {
        var px = Number(x.getAttribute("data-price") || 0);
        var py = Number(y.getAttribute("data-price") || 0);
        if (sort === "price-asc") return px - py;
        if (sort === "price-desc") return py - px;
        return (x.getAttribute("data-name") || "").localeCompare(y.getAttribute("data-name") || "");
      });
      cards.forEach(function (c) { grid.appendChild(c); });
    }
  }

  /* ------------------------------------------------------------------
     FAQ
     ------------------------------------------------------------------ */
  function buildFaq() {
    var host = document.querySelector("[data-faq]");
    if (!host || !data) return;
    host.innerHTML =
      '<div class="wrap">' +
        '<div class="section-head"><p class="eyebrow">Questions</p><h2>Frequently asked</h2></div>' +
        '<div class="faq">' + data.faqs.map(function (f) {
          return '<details class="faq-item"><summary>' + esc(f[0]) + "</summary><p>" + esc(f[1]) + "</p></details>";
        }).join("") + "</div>" +
      "</div>";
  }

  /* ------------------------------------------------------------------
     Related collections
     ------------------------------------------------------------------ */
  function buildRelated() {
    var host = document.querySelector("[data-related]");
    if (!host || !data) return;
    var items = (data.related || []).map(function (k) { return C[k]; }).filter(Boolean);
    if (!items.length) { host.hidden = true; return; }

    host.innerHTML =
      '<div class="wrap">' +
        '<div class="section-head"><p class="eyebrow on-dark">Keep exploring</p><h2>You may also like</h2></div>' +
        '<div class="grid grid-3">' + items.map(function (r) {
          var href = Object.keys(C).filter(function (k) { return C[k] === r; })[0] + ".html";
          return '<a class="card card--dark" href="' + href + '">' +
            "<h3>" + esc(r.title) + "</h3>" +
            "<p>" + esc(r.lede.split(". ")[0]) + ".</p>" +
            '<span class="eyebrow on-dark" style="margin:1rem 0 0">Enter →</span>' +
          "</a>";
        }).join("") + "</div>" +
      "</div>";
  }

  /* ------------------------------------------------------------------
     Featured strip (AI Lab "Try Before You Buy", Style Edit)
     ------------------------------------------------------------------ */
  function buildFeaturedStrip() {
    var host = document.querySelector("[data-featured-strip]");
    if (!host || !data || !data.featured) { if (host) host.hidden = true; return; }
    host.innerHTML =
      '<div class="wrap">' +
        '<div class="guide-card">' +
          "<div>" +
            '<span class="guide-badge">' + esc(data.featured.label) + "</span>" +
            "<h2>" + esc(data.featured.label) + "</h2>" +
            '<p class="lede">' + esc(data.featured.text) + "</p>" +
          "</div>" +
          '<div><a class="btn btn-gold" href="' + esc(data.featured.href) + '">Open it now</a></div>' +
        "</div>" +
      "</div>";
  }

  /* ------------------------------------------------------------------
     Footer — one source of truth for every page
     ------------------------------------------------------------------ */
  function buildFooter() {
    var f = document.querySelector(".ftr");
    if (!f) return;
    f.innerHTML =
      '<div class="wrap">' +
        '<div class="ftr-brand">' +
          '<a class="brand" href="index.html">' +
            '<span class="brand-mark" aria-hidden="true">W</span>' +
            '<span class="brand-txt"><span class="brand-name">Wraggs2Riches™</span><span class="brand-sub">Digital Market</span></span>' +
          "</a>" +
          '<p class="ftr-statement">Create Confidently. Grow Intentionally. Build Your Legacy.</p>' +
        "</div>" +
        '<div class="ftr-grid">' +
          '<div><h4>Explore</h4><ul>' +
            '<li><a href="index.html#collections">Shop Collections</a></li>' +
            '<li><a href="ai-creator-tools.html">AI Creator Lab</a></li>' +
            '<li><a href="online-courses.html">Online Courses</a></li>' +
            '<li><a href="community-memberships.html">Wraggs2Riches Collective</a></li>' +
            '<li><a href="free-resources.html">Free Resources</a></li>' +
          "</ul></div>" +
          '<div><h4>Customer Care</h4><ul>' +
            '<li><a href="account.html">My Account</a></li>' +
            '<li><a href="booking.html#request">Order Support</a></li>' +
            '<li><a href="faq.html">Frequently Asked Questions</a></li>' +
            '<li><a href="booking.html">Contact &amp; Booking</a></li>' +
          "</ul></div>" +
          '<div><h4>Company</h4><ul>' +
            '<li><a href="about.html">About the Founder</a></li>' +
            '<li><a href="about.html#story">Our Mission</a></li>' +
            '<li><a href="fashion-confidence.html">Refuse To Shrink™</a></li>' +
            '<li><a href="educator-resources.html">The Educator Kit</a></li>' +
          "</ul></div>" +
          '<div><h4>Policies</h4><ul>' +
            '<li><a href="policies.html#privacy">Privacy Policy</a></li>' +
            '<li><a href="policies.html#terms">Terms of Use</a></li>' +
            '<li><a href="policies.html#refunds">Refund &amp; Cancellation</a></li>' +
            '<li><a href="policies.html#licensing">Digital Product Licensing</a></li>' +
            '<li><a href="policies.html#membership">Membership Terms</a></li>' +
            '<li><a href="policies.html#accessibility">Accessibility Statement</a></li>' +
          "</ul></div>" +
        "</div>" +
        '<div class="ftr-social" data-social hidden></div>' +
        '<div class="ftr-bottom">' +
          "<span>© <span id=\"yr\">" + new Date().getFullYear() + "</span> Wraggs2Riches™. All rights reserved.</span>" +
          '<span><a href="policies.html#privacy">Privacy</a> · <a href="policies.html#terms">Terms</a> · <a href="policies.html#accessibility">Accessibility</a></span>' +
        "</div>" +
      "</div>";
  }

  /* ------------------------------------------------------------------
     Product detail page
     ------------------------------------------------------------------ */
  function buildProduct() {
    var host = document.querySelector("[data-product]");
    if (!host) return;

    var id = new URLSearchParams(location.search).get("id");
    var cat = window.W2R_CATALOG || {};
    var found = null;
    Object.keys(cat).forEach(function (k) {
      (cat[k] || []).forEach(function (p) { if (p.id === id) found = Object.assign({ category: k }, p); });
    });

    if (!found) {
      host.innerHTML =
        '<div class="wrap"><div class="empty">' +
          '<div class="empty-mark">✦</div>' +
          "<h3>Product not found</h3>" +
          "<p>This product may have been moved, archived, or not yet published.</p>" +
          '<a class="btn btn-ghost btn-sm" href="index.html#collections">Browse the collections</a>' +
        "</div></div>";
      return;
    }

    var p = found;
    var cur = p.currency || window.W2R_CURRENCY || "USD";
    var price = "";
    try { price = new Intl.NumberFormat(undefined, { style: "currency", currency: cur }).format(p.price); }
    catch (e) { price = cur + " " + Number(p.price).toFixed(2); }

    var soon = p.availability === "soon";

    host.innerHTML =
      '<div class="wrap">' +
        '<div class="product-detail">' +
          '<div class="product-detail-media">' +
            (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '">' : "") +
       (p.video ? '<video class="product-detail-video" controls preload="metadata" poster="' + esc(p.image || "") + '"><source src="' + esc(p.video) + '" type="video/mp4"></video>' : "") +
          "</div>" +
          "<div>" +
            '<p class="eyebrow">' + esc((window.W2R_COLLECTIONS[p.category] || {}).title || p.category) + "</p>" +
            "<h1>" + esc(p.name) + "</h1>" +
            (p.blurb ? '<p class="lede">' + esc(p.blurb) + "</p>" : "") +
            '<div class="product-detail-price">' + (soon && !p.price ? "Coming soon" : esc(price)) + "</div>" +
           (p.sizes ? '<p><label>Size<br><select id="pdSize">' + p.sizes.map(function (s) { return '<option>' + esc(s) + '</option>'; }).join("") + '</select></label></p>' : "") +
           (p.colors ? '<p><label>Color<br><select id="pdColor">' + p.colors.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join("") + '</select></label></p>' : "") +
            (soon
              ? '<button class="btn btn-ghost btn-block" type="button" disabled>Not yet available</button>'
              : '<button class="btn btn-gold btn-block" type="button" id="pdAdd">Add to Bag</button>') +
            '<dl class="spec">' +
              "<div><dt>Designed for</dt><dd>" + esc(p.audience || "To be confirmed") + "</dd></div>" +
              "<div><dt>What is included</dt><dd>" + esc(p.includes || "To be confirmed") + "</dd></div>" +
              "<div><dt>Format / access</dt><dd>" + esc(p.format || "To be confirmed") + "</dd></div>" +
              "<div><dt>How to use</dt><dd>" + esc(p.instructions || "Instructions are supplied with the product.") + "</dd></div>" +
              "<div><dt>License</dt><dd>" + esc(p.license || "See Digital Product Licensing.") + "</dd></div>" +
            "</dl>" +
          "</div>" +
        "</div>" +
      "</div>";

    var add = document.getElementById("pdAdd");
    if (add) {
      add.addEventListener("click", function () {
        var cart = [];
        try { cart = JSON.parse(localStorage.getItem("w2r_cart_v1") || "[]") || []; } catch (e) { cart = []; }
        var hit = cart.filter(function (i) { return i.id === p.id; })[0];
        if (hit) hit.qty += 1;
        else cart.push({ id: p.id, name: p.name, price: Number(p.price), currency: cur, image: p.image || "", qty: 1 });
        try { localStorage.setItem("w2r_cart_v1", JSON.stringify(cart)); } catch (e) {}
        var btn = document.querySelector("[data-open-cart]");
        if (btn) btn.click();
      });
    }
  }

  function init() {
    buildFooter();
    buildFilters();
    buildFaq();
    buildRelated();
    buildFeaturedStrip();
    buildProduct();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
