const menuData = {
  hot: {
    sections: [
      {
        title: "Espresso",
        items: [
          { name: "Espresso",        desc: "Single origin shot, pulled short for clarity and sweetness.",               price: "$3.50", tag: "Classic" },
          { name: "Double Espresso", desc: "Two ristretto shots for a richer, more complex cup.",                      price: "$4.50" },
          { name: "Americano",       desc: "Espresso diluted with hot water to a clean, long-drinking strength.",      price: "$4.00" },
          { name: "Long Black",      desc: "Hot water poured over a double ristretto — crema preserved.",              price: "$4.50" },
          { name: "Macchiato",       desc: "Espresso 'stained' with a spoonful of velvety steamed milk foam.",         price: "$4.00" },
          { name: "Cortado",         desc: "Equal parts espresso and warm milk. Short, balanced, elegant.",            price: "$4.50" },
        ]
      },
      {
        title: "Milk Drinks",
        items: [
          { name: "Flat White",   desc: "Double ristretto with silky micro-foam. Our most popular drink.",           price: "$5.50", tag: "Fan Favourite", featured: true, img: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=600&q=80" },
          { name: "Cappuccino",   desc: "Espresso, steamed milk, and a deep crown of dry foam.",                     price: "$5.00", tag: "Classic",       featured: true, img: "https://images.unsplash.com/photo-1529892485617-25f63cd7b1e9?w=600&q=80" },
          { name: "Latte",        desc: "Gentle and creamy — three parts steamed milk to one part espresso.",        price: "$5.50", tag: "Smooth",         featured: true, img: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=600&q=80" },
          { name: "Mocha",        desc: "Espresso, Valrhona dark chocolate, and velvety steamed milk.",              price: "$6.00", tag: "Indulgent",      featured: true, img: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&q=80" },
          { name: "Breve",        desc: "Espresso with half-and-half steamed to a rich, custard-like texture.",      price: "$6.00" },
          { name: "Piccolo",      desc: "Ristretto in a small glass topped with silky milk. Intense and sweet.",     price: "$4.50" },
        ]
      },
      {
        title: "Filter & Specialty",
        items: [
          { name: "Pour Over",    desc: "Single origin, brewed to order over 4 minutes. Ask your barista for today's origin.", price: "$5.50", tag: "Specialty" },
          { name: "Chai Latte",   desc: "House-blended Indian spices, black tea concentrate, and steamed oat milk.",            price: "$5.50", tag: "Spiced"    },
          { name: "Matcha Latte", desc: "Ceremonial-grade Japanese matcha whisked with steamed oat milk and honey.",            price: "$6.00"                  },
          { name: "Hot Chocolate",desc: "Melted Valrhona 70% dark chocolate with steamed whole milk and sea salt.",            price: "$5.50", tag: "Seasonal"  },
          { name: "London Fog",   desc: "Earl Grey tea, steamed milk, and a hint of vanilla. Warm and fragrant.",              price: "$5.00"                  },
        ]
      }
    ]
  },
  cold: {
    sections: [
      {
        title: "Cold Coffee",
        items: [
          { name: "Cold Brew",           desc: "Steeped 14 hours in filtered water. Silky, low-acid, naturally sweet.",           price: "$6.50", tag: "Signature", featured: true, img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80" },
          { name: "Iced Latte",          desc: "Double espresso over ice with whole milk. Clean and refreshing.",                  price: "$5.50", tag: "Popular",   featured: true, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80" },
          { name: "Iced Flat White",     desc: "Double ristretto over ice with a thin pour of cold oat milk.",                    price: "$6.00" },
          { name: "Iced Americano",      desc: "Double espresso pulled over ice and topped with cold still water.",               price: "$4.50" },
          { name: "Cold Brew Tonic",     desc: "Cold brew over ice with fever-tree tonic. Bright, citrusy, unexpected.",         price: "$7.00", tag: "House Special" },
          { name: "Nitro Cold Brew",     desc: "Cold brew on nitrogen tap — thick, creamy head. No milk needed.",                price: "$7.50", tag: "On Tap" },
          { name: "Iced Mocha",          desc: "Espresso, dark chocolate syrup, cold milk, and ice.",                           price: "$6.50" },
          { name: "Affogato",            desc: "A scoop of vanilla gelato 'drowned' in a hot double espresso shot.",             price: "$7.00", tag: "Dessert"    },
        ]
      },
      {
        title: "Cold Specialty",
        items: [
          { name: "Iced Matcha Latte",   desc: "Whisked ceremonial matcha over ice with cold oat milk and honey.",              price: "$6.50", tag: "Plant-Based", featured: true, img: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=600&q=80" },
          { name: "Blended Mocha",       desc: "Espresso, chocolate, milk, and ice — blended until thick and frothy.",          price: "$7.50", tag: "Indulgent",   featured: true, img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80" },
          { name: "Iced Chai Latte",     desc: "House chai concentrate over ice with oat milk. Warming spices, cold glass.",    price: "$6.00" },
          { name: "Sparkling Lemonade",  desc: "House-pressed lemon, cane syrup, and sparkling water over ice.",               price: "$5.00" },
          { name: "Strawberry Spritzer", desc: "Muddled fresh strawberries, rose syrup, and fever-tree elderflower tonic.",    price: "$6.00", tag: "No Caffeine" },
        ]
      }
    ]
  },
  food: {
    sections: [
      {
        title: "All-Day Breakfast",
        items: [
          { name: "Avocado Toast",         desc: "Sourdough, smashed avo, crumbled feta, chilli flakes, microgreens.",           price: "$14.00", tag: "Best Seller", featured: true, img: "https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=600&q=80" },
          { name: "Granola Bowl",          desc: "House-toasted granola, seasonal fruit, wildflower honey, Greek yogurt.",       price: "$12.00", tag: "Vegan",       featured: true, img: "https://images.unsplash.com/photo-1494597564530-871f2b93ac55?w=600&q=80" },
          { name: "Eggs on Toast",         desc: "Two free-range eggs your way on thick-cut sourdough with cultured butter.",    price: "$13.00" },
          { name: "Smoked Salmon Bagel",   desc: "Everything bagel, cream cheese, smoked salmon, capers, red onion.",           price: "$16.00", tag: "Weekend Special" },
          { name: "Acai Bowl",             desc: "Blended acai, banana, coconut milk, topped with granola and fresh berries.",  price: "$14.00" },
        ]
      },
      {
        title: "Pastries & Bakery",
        items: [
          { name: "Butter Croissant",       desc: "Laminated in-house, baked fresh every morning. Flaky and golden.",           price: "$5.00",  tag: "Baked Daily", featured: true, img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80" },
          { name: "Almond Croissant",       desc: "Day-old croissant soaked in rum syrup, filled and topped with frangipane.",  price: "$6.00" },
          { name: "Pain au Chocolat",       desc: "Dark Valrhona chocolate batons wrapped in buttery laminated dough.",         price: "$5.50" },
          { name: "Banana Bread",           desc: "Moist, warmly spiced, with toasted walnuts and served with whipped butter.", price: "$6.00" },
          { name: "Cinnamon Roll",          desc: "Soft-baked roll with cream cheese glaze. Served warm.",                      price: "$6.50", tag: "Warm"        },
          { name: "Blueberry Muffin",       desc: "Bursting with blueberries and topped with a crunchy lemon sugar crust.",     price: "$4.50" },
        ]
      },
      {
        title: "Sandwiches & Savoury",
        items: [
          { name: "Grilled Cheese",         desc: "Sourdough, aged cheddar, Gruyère, and Dijon butter. Pressed to order.",      price: "$13.00", tag: "Classic",  featured: true, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80" },
          { name: "Turkey Club",            desc: "Sliced turkey, crispy bacon, Swiss, avocado, lettuce, tomato, aioli.",       price: "$16.00" },
          { name: "Caprese Panini",         desc: "Fresh mozzarella, heirloom tomato, basil pesto on ciabatta, pressed warm.",  price: "$14.00", tag: "Vegetarian" },
          { name: "BLT Sourdough",          desc: "Thick-cut bacon, heirloom tomato, butter lettuce, and house mayo.",          price: "$14.00" },
          { name: "Mushroom Toast",         desc: "Sautéed wild mushrooms, thyme cream, poached egg on toasted sourdough.",     price: "$15.00", tag: "Vegetarian" },
        ]
      },
      {
        title: "Desserts",
        items: [
          { name: "New York Cheesecake",    desc: "Dense and creamy with a warm mixed-berry compote and graham crust.",         price: "$9.00",  tag: "House Made", featured: true, img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80" },
          { name: "Chocolate Brownie",      desc: "Dense, fudgy Valrhona brownie with sea salt flakes. Served warm.",           price: "$7.00",  tag: "Warm"       },
          { name: "Lemon Tart",             desc: "Crisp pastry shell, silky lemon curd, and a torched Italian meringue.",      price: "$8.00" },
          { name: "Tiramisu",               desc: "Mascarpone cream, espresso-soaked ladyfingers, Kahlúa, and cocoa dust.",     price: "$9.00" },
          { name: "Affogato",               desc: "Vanilla gelato drowned in a hot double espresso. Italy in a glass.",         price: "$7.00",  tag: "Coffee"     },
        ]
      }
    ]
  }
};

function renderMenu(category) {
  const wrap = document.getElementById("menuGrid");
  const { sections } = menuData[category];

  wrap.style.opacity = "0";
  wrap.style.transform = "translateY(12px)";

  setTimeout(() => {
    wrap.innerHTML = sections.map(section => {
      const featured = section.items.filter(i => i.featured);
      const list     = section.items.filter(i => !i.featured);

      const featuredHTML = featured.length ? `
        <div class="menu-cards">
          ${featured.map(item => `
            <div class="menu-card fade-up">
              <div class="menu-card__img">
                <img src="${item.img}" alt="${item.name}" loading="lazy" />
                ${item.tag ? `<span class="menu-card__badge">${item.tag}</span>` : ''}
              </div>
              <div class="menu-card__body">
                <div class="menu-card__name">${item.name}</div>
                <div class="menu-card__desc">${item.desc}</div>
                <div class="menu-card__footer">
                  <span class="menu-card__price">${item.price}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      ` : '';

      const listHTML = list.length ? `
        <ul class="menu-list">
          ${list.map(item => `
            <li class="menu-list__item fade-up">
              <div class="menu-list__left">
                <span class="menu-list__name">${item.name}</span>
                ${item.tag ? `<span class="menu-list__tag">${item.tag}</span>` : ''}
                <span class="menu-list__desc">${item.desc}</span>
              </div>
              <span class="menu-list__price">${item.price}</span>
            </li>
          `).join('')}
        </ul>
      ` : '';

      return `
        <div class="menu-section fade-up">
          <div class="menu-section__header">
            <h3 class="menu-section__title">${section.title}</h3>
            <div class="menu-section__rule"></div>
          </div>
          ${featuredHTML}
          ${listHTML}
        </div>
      `;
    }).join('');

    wrap.style.transition = "opacity .3s ease, transform .3s ease";
    wrap.style.opacity    = "1";
    wrap.style.transform  = "translateY(0)";
    observeFadeUps();
  }, 120);
}

document.querySelectorAll(".menu__tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".menu__tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    renderMenu(tab.dataset.category);
  });
});

renderMenu("hot");

const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 50);
}, { passive: true });

const hamburger     = document.getElementById("hamburger");
const navLinks      = document.querySelector(".nav__links");
const drawerOverlay = document.getElementById("drawerOverlay");

function openDrawer() {
  navLinks.classList.add("open");
  hamburger.classList.add("open");
  drawerOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeDrawer() {
  navLinks.classList.remove("open");
  hamburger.classList.remove("open");
  drawerOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

hamburger.addEventListener("click", () => {
  navLinks.classList.contains("open") ? closeDrawer() : openDrawer();
});
drawerOverlay.addEventListener("click", closeDrawer);
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", closeDrawer));

document.addEventListener("keydown", e => { if (e.key === "Escape") closeDrawer(); });

/* ── RESERVATION FORM ── */
(function () {
  const form        = document.getElementById("contactForm");
  const submitBtn   = document.getElementById("submitBtn");
  const successPanel = document.getElementById("formSuccess");
  const resetBtn    = document.getElementById("resetFormBtn");

  /* ── field descriptors ── */
  const fields = {
    name:  { el: document.getElementById("f-name"),  grp: document.getElementById("grp-name") },
    email: { el: document.getElementById("f-email"), grp: document.getElementById("grp-email") },
    phone: { el: document.getElementById("f-phone"), grp: document.getElementById("grp-phone") },
    date:  { el: document.getElementById("f-date"),  grp: document.getElementById("grp-date") },
    time:  { el: document.getElementById("f-time"),  grp: document.getElementById("grp-time") },
  };

  /* ── validators ── */
  const rules = {
    name(v)  { return v.trim().length >= 2 ? null : "Please enter your full name."; },
    email(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? null : "Please enter a valid email address."; },
    phone(v) { if (!v.trim()) return null; return /^[+\d][\d\s\-().]{6,}$/.test(v.trim()) ? null : "Please enter a valid phone number."; },
    date(v)  {
      if (!v) return "Please select a date.";
      const chosen = new Date(v + "T00:00:00");
      const today  = new Date(); today.setHours(0,0,0,0);
      return chosen >= today ? null : "Please choose today or a future date.";
    },
    time(v)  { return v ? null : "Please select a preferred time."; },
  };

  /* ── show / clear error on a group ── */
  function setError(key, msg) {
    const { el, grp } = fields[key];
    const errEl = grp.querySelector(".form-error");
    if (msg) {
      grp.classList.add("is-invalid");
      grp.classList.remove("is-valid");
      errEl.textContent = msg;
      el.setAttribute("aria-invalid", "true");
    } else {
      grp.classList.remove("is-invalid");
      grp.classList.add("is-valid");
      errEl.textContent = "";
      el.setAttribute("aria-invalid", "false");
    }
  }

  function validateField(key) {
    const val = fields[key].el.value;
    const msg = rules[key](val);
    setError(key, msg);
    return !msg;
  }

  function validateAll() {
    return Object.keys(rules).map(k => validateField(k)).every(Boolean);
  }

  /* ── live validation: only after first blur ── */
  Object.keys(fields).forEach(key => {
    const el = fields[key].el;
    let touched = false;
    el.addEventListener("blur", () => { touched = true; validateField(key); });
    el.addEventListener("input", () => { if (touched) validateField(key); });
  });

  /* ── submit ── */
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!validateAll()) {
      /* scroll first error into view */
      const firstInvalid = form.querySelector(".is-invalid input, .is-invalid select");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    /* loading state */
    submitBtn.classList.add("is-loading");
    submitBtn.disabled = true;

    /* simulate async (replace with real fetch when backend exists) */
    setTimeout(() => {
      submitBtn.classList.remove("is-loading");
      submitBtn.disabled = false;
      showSuccess();
    }, 1400);
  });

  /* ── format date for display ── */
  function formatDate(iso) {
    if (!iso) return "";
    const [y, m, d] = iso.split("-");
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return `${months[+m - 1]} ${+d}, ${y}`;
  }

  /* ── show success panel ── */
  function showSuccess() {
    document.getElementById("successName").textContent  = fields.name.el.value.trim().split(" ")[0];
    document.getElementById("successEmail").textContent = fields.email.el.value.trim();
    document.getElementById("successDate").textContent  = formatDate(fields.date.el.value);
    document.getElementById("successTime").textContent  = fields.time.el.value;

    form.classList.add("is-hidden");
    successPanel.classList.add("is-visible");
    successPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* ── reset ── */
  resetBtn.addEventListener("click", () => {
    form.reset();
    Object.keys(fields).forEach(k => {
      fields[k].grp.classList.remove("is-valid", "is-invalid");
      const errEl = fields[k].grp.querySelector(".form-error");
      if (errEl) errEl.textContent = "";
      fields[k].el.removeAttribute("aria-invalid");
    });
    successPanel.classList.remove("is-visible");
    form.classList.remove("is-hidden");
    form.querySelector("input").focus();
  });
})();

function observeFadeUps() {
  const els = document.querySelectorAll(".fade-up:not(.visible)");
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 60);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

/* animate rating bars when the summary scrolls into view */
const ratingObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll(".rating-bar__fill").forEach((bar, i) => {
        setTimeout(() => bar.classList.add("animated"), i * 80);
      });
      ratingObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
const ratingSummary = document.querySelector(".rating-summary");
if (ratingSummary) ratingObs.observe(ratingSummary);

document.querySelectorAll(
  ".about__text, .about__img-wrap, .section-header, .testimonial-card, .contact__item, .stat, .contact__form-wrap, .contact__info, .gallery__header"
).forEach(el => el.classList.add("fade-up"));

observeFadeUps();

window.addEventListener("load", () => {
  document.querySelector(".hero").classList.add("loaded");
  setTimeout(() => {
    const bar = document.getElementById("accentBar");
    if (bar) bar.classList.add("visible");
  }, 600);
});
