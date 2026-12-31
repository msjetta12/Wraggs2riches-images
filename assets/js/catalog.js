/* ==========================================================================
   Wraggs2Riches™ Digital Market — CATALOG
   --------------------------------------------------------------------------
   This file is the single place products and prices live.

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

   Dec 27, 2026: eight PLACEHOLDER products sit together in Digital Products
   as a layout mockup (2 rows of 4 square cards), marked availability "soon"
   so they show as Coming soon and cannot be bought yet. Each carries demo
   sizes and colors dropdowns on its product page; keep those only where
   they apply when real products are loaded. Names, blurbs, prices and
   images are Marie's to finalise: set a real price and remove the
   availability line to sell.
   ========================================================================== */

window.W2R_CURRENCY = "USD";

window.W2R_CATALOG = {
  "digital-products": [
    {
      id: "positioned-digital-guide",
      name: "POSITIONED: The Digital Guide",
      price: 0,
      availability: "soon",
      image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/02-Digital-Market.jpg",
      blurb: "Placeholder: the digital companion to POSITIONED, for women rebuilding after loss. Final details and price to come.",
      badge: "Placeholder",
      sizes: ["S", "M", "L", "XL", "2X", "3X", "4X"],
      colors: ["Black", "Burgundy", "Navy", "Gold"]
    },
    {
      id: "ai-creator-prompt-pack-vol-1",
      name: "AI Creator Prompt Pack, Vol. 1",
      price: 0,
      availability: "soon",
      image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/03-AI-Creator-Lab.jpg",
      blurb: "Placeholder: ready to use prompts for captions, images and content. Final details and price to come.",
      badge: "Placeholder",
      sizes: ["S", "M", "L", "XL", "2X", "3X", "4X"],
      colors: ["Black", "Burgundy", "Navy", "Gold"]
    },
    {
      id: "dress-the-body-you-have",
      name: "Dress the Body You Have",
      price: 0,
      availability: "soon",
      image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/04-W2R-Academy.jpg",
      blurb: "Placeholder: the Style Studio course on dressing your real body with confidence. Final details and price to come.",
      badge: "Placeholder",
      sizes: ["S", "M", "L", "XL", "2X", "3X", "4X"],
      colors: ["Black", "Burgundy", "Navy", "Gold"]
    },
    {
      id: "educator-kit-leadership-pack",
      name: "The Educator Kit: Leadership Pack",
      price: 0,
      availability: "soon",
      image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/07-The-Educator-Kit.jpg",
      blurb: "Placeholder: practical tools for educators leading with clarity and care. Final details and price to come.",
      badge: "Placeholder",
      sizes: ["S", "M", "L", "XL", "2X", "3X", "4X"],
      colors: ["Black", "Burgundy", "Navy", "Gold"]
    },
    {
      id: "legacy-builder-bundle",
      name: "The Legacy Builder Bundle",
      price: 0,
      availability: "soon",
      image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/08-W2R-Vault.jpg",
      blurb: "Placeholder: a bundled set of Wraggs2Riches guides and tools in one place. Final details and price to come.",
      badge: "Placeholder",
      sizes: ["S", "M", "L", "XL", "2X", "3X", "4X"],
      colors: ["Black", "Burgundy", "Navy", "Gold"]
    },
    {
      id: "becoming-her-workbook",
      name: "Becoming Her: Women of the Bible Workbook",
      price: 0,
      availability: "soon",
      image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/05-W2R-Collective.jpg",
      blurb: "Placeholder: the 12 week workbook for the Becoming Her Bible study. Final details and price to come.",
      badge: "Placeholder",
      sizes: ["S", "M", "L", "XL", "2X", "3X", "4X"],
      colors: ["Black", "Burgundy", "Navy", "Gold"]
    },
    {
      id: "refuse-to-shrink-journal",
      name: "Refuse To Shrink Journal",
      price: 0,
      availability: "soon",
      image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/06-Refuse-To-Shrink.jpg",
      blurb: "Placeholder: a guided journal for women who refuse to shrink. Final details and price to come.",
      badge: "Placeholder",
      sizes: ["S", "M", "L", "XL", "2X", "3X", "4X"],
      colors: ["Black", "Burgundy", "Navy", "Gold"]
    },
    {
      id: "p5-playbook",
      name: "The P5 Playbook",
      price: 0,
      availability: "soon",
      image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/01-Homepage.jpg",
      blurb: "Placeholder: Pain, Purpose, Profit, Position, Pour. The full P5 framework in one playbook. Final details and price to come.",
      badge: "Placeholder",
      sizes: ["S", "M", "L", "XL", "2X", "3X", "4X"],
      colors: ["Black", "Burgundy", "Navy", "Gold"]
    },

     {
        id: "fashion-unlocked",
        name: "Fashion Unlocked: The Plus Size Brand Guide",
        price: 29.99,
        availability: "soon",
        image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/fashion-unlocked-mockup.webp",
        blurb: "200+ plus size brands organized by style, with size ranges, price points, and why each brand works. By Dr. Georgetta Wraggs.",
        badge: "New"
     }
     ,
     {
        id: "posing-guide",
        name: "The Posing Guide",
        price: 19.99,
        availability: "soon",
        badge: "New",
        image: "https://raw.githubusercontent.com/msjetta12/Wraggs2Riches-images/main/posing-guide-mockup.webp",
        blurb: "Photos that love you back. Dr. G teaches plus size women how to pose with confidence: find your angles, posture before pose, hands with a job, legs and feet that look natural, the three-quarter turn, mirror and phone photos, and sitting poses that work everywhere, even in the car. Launch price $14.99 (full price $19.99).",
        includes: "The complete posing system in eight lessons, with practice poses to try in your own mirror",
        format: "Digital guide (PDF)"
     }
  ],
  "ai-creator-tools": [],
  "online-courses": [
    {
      id: "course-dress-the-body-you-have",
      name: "Dress the Body You Have",
      price: 0,
      availability: "soon",
      image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/04-W2R-Academy.jpg",
      blurb: "Placeholder course: dress your real body with confidence, lesson by lesson. Price spot ready.",
      badge: "Placeholder",
      includes: "Placeholder: video lessons and a style workbook. Final list to come.",
      format: "Online course, learn at your own pace"
    },
    {
      id: "course-create-with-ai-starter",
      name: "Create With AI: Starter Course",
      price: 0,
      availability: "soon",
      image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/03-AI-Creator-Lab.jpg",
      blurb: "Placeholder course: your first AI prompts, images and content, step by step. Price spot ready.",
      badge: "Placeholder",
      includes: "Placeholder: video lessons and prompt templates. Final list to come.",
      format: "Online course, learn at your own pace"
    },
    {
      id: "course-legacy-leadership-educators",
      name: "Legacy Leadership for Educators",
      price: 0,
      availability: "soon",
      image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/07-The-Educator-Kit.jpg",
      blurb: "Placeholder course: lead your classroom and campus with clarity and care. Price spot ready.",
      badge: "Placeholder",
      includes: "Placeholder: video lessons and leadership tools. Final list to come.",
      format: "Online course, learn at your own pace"
    },
     {
        id: "microdrama-masterclass",
        name: "The Microdrama Masterclass",
        price: 297,
        availability: "soon",
        badge: "New",
        image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/microdrama-masterclass-mockup.webp",
        video: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/microdrama-masterclass-ad-final.mp4",
        blurb: "Ten live sessions that take you from a story idea to a finished Episode 1 of your own AI microdrama series, without showing your face. Includes the Microdrama Series Studio, student workbook, and session graphics. Founding cohort $147 (full price $297). Taught live by Dr. Georgetta Wraggs.",
        includes: "Microdrama Series Studio, student workbook, and session graphics",
        format: "Online course, ten live sessions"
     },
     {
              id: "ai-music-video",
        name: "Creating Your AI Music and Video",
        price: 247,
        availability: "soon",
        badge: "New",
        image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/ai-music-video-mockup.webp",
        video: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/ai-music-video-ad-final.mp4",
        blurb: "Eight live sessions that take you from an artist idea to a finished, released song and its music video. Build your AI artist, write the song, make the music, film the video, and promote the release on a seven-day plan. Founding cohort $127 (full price $247). Taught live by Dr. Georgetta Wraggs.",
        includes: "Student workbook, session graphics, and the seven-day promotion plan",
        format: "Online course, eight live sessions"
     }
  ],
  "community-memberships": [
    {
      id: "collective-starter-tier",
      name: "The Collective: Starter Tier",
      price: 0,
      availability: "soon",
      image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/05-W2R-Collective.jpg",
      blurb: "Placeholder tier: start here. Community access and monthly resources. Price spot ready.",
      badge: "Placeholder",
      includes: "Placeholder: member community, one live session a month, resource library. Final list to come.",
      format: "Monthly membership"
    },
    {
      id: "collective-legacy-tier",
      name: "The Collective: Legacy Tier",
      price: 0,
      availability: "soon",
      image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/09-W2R-Executive-Suite.jpg",
      blurb: "Placeholder tier: everything in Starter, plus more teaching and support. Price spot ready.",
      badge: "Placeholder",
      includes: "Placeholder: everything in Starter, two live sessions a month, early access to new products. Final list to come.",
      format: "Monthly membership"
    },
    {
      id: "collective-inner-circle-tier",
      name: "The Collective: Inner Circle Tier",
      price: 0,
      availability: "soon",
      image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/01-Homepage.jpg",
      blurb: "Placeholder tier: the closest circle. Direct time with Dr. Jetta. Price spot ready.",
      badge: "Placeholder",
      includes: "Placeholder: everything in Legacy, a monthly small group call, priority booking. Final list to come.",
      format: "Monthly membership"
    },
     {
            id: "wraggs2riches-collective",
                name: "The Wraggs2Riches Collective",
            price: 37,
            availability: "soon",
            image: "https://raw.githubusercontent.com/msjetta12/Wraggs2riches-images/main/collective-banner.webp",
            blurb: "Where Confidence Meets Curves. The Collective is Marie's fashion and confidence sisterhood, and the community itself is free to join. Inside, the Inner Circle Founding Queens tier is $37/month at founding launch: weekly Queen's Table, Build Her Empire Lab, AI for Her, and Queens Connect sessions, plus a quarterly Refuse To Shrink masterclass. Founding intake is limited to 25 to 50 members. The Legacy Table mastermind comes later.",
            badge: "New",
            includes: "Free community access, with the Inner Circle Founding Queens tier at $37/month",
            format: "Online community on Skool"
     }
        
  ],
  "fashion-confidence": [],
  "educator-resources": [],
  "premium-bundles": [],
  "booking-services": []
};
