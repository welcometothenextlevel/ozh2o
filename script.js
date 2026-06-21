const products = [
  {
    id: "pctro104",
    name: "Benchtop Reverse Osmosis System",
    category: "benchtop filtration",
    tag: "No plumbing",
    price: 468.98,
    displayPrice: "$468.98",
    image:
      "https://i0.wp.com/www.ozh2o.com.au/wp-content/uploads/2017/07/PCTRO104.png?fit=600%2C600&ssl=1",
    text: "Portable tap-connected purification with no plumbing required.",
  },
  {
    id: "pctro-alk",
    name: "Reverse Osmosis System + Alkaliser",
    category: "benchtop filtration",
    tag: "Upgrade",
    price: 519.99,
    displayPrice: "$519.99",
    image:
      "https://i0.wp.com/www.ozh2o.com.au/wp-content/uploads/2017/07/PCTRO105-2.png?fit=600%2C600&ssl=1",
    text: "Enhanced benchtop RO option with added alkaliser benefits.",
  },
  {
    id: "pct101",
    name: "Benchtop Water Filter System",
    category: "benchtop filtration",
    tag: "Best seller",
    price: 178,
    displayPrice: "$178.00 - $180.43",
    image:
      "https://i0.wp.com/www.ozh2o.com.au/wp-content/uploads/2017/07/Countertop-Water-Filter-System-PCT101.png?fit=600%2C600&ssl=1",
    text: "DIY countertop filtration with premium ceramic cartridge options.",
  },
  {
    id: "psavh908",
    name: "Vitamin Shower - Essential",
    category: "shower sale",
    tag: "Sale",
    price: 99.99,
    oldPrice: "$174.56",
    displayPrice: "$99.99",
    image:
      "https://i0.wp.com/www.ozh2o.com.au/wp-content/uploads/2018/08/AromaSenseQShowerHead.jpg?fit=500%2C500&ssl=1",
    text: "Vitamin C shower head designed for softer water, hair and skin.",
  },
  {
    id: "cooler-plumbed",
    name: "Plumbed In Water Coolers",
    category: "cooler filtration",
    tag: "Commercial",
    price: 539.84,
    displayPrice: "$539.84 - $542.38",
    image:
      "https://i0.wp.com/www.ozh2o.com.au/wp-content/uploads/2018/07/OZH2O-Home.png?fit=800%2C576&ssl=1",
    text: "Full-size and benchtop water cooler choices for workplaces.",
  },
  {
    id: "cooler-bottle",
    name: "15 Litre Water Cooler Bottles",
    category: "cooler accessory",
    tag: "Accessory",
    price: 106.32,
    displayPrice: "$106.32",
    image:
      "https://i0.wp.com/www.ozh2o.com.au/wp-content/uploads/2017/09/OZ-H2O-15L-water-bottle-water-cooler-bottle.jpg?fit=500%2C560&ssl=1",
    text: "Reusable bottles for cooler setups and office hydration stations.",
  },
  {
    id: "caps",
    name: "Water Cooler Bottle Caps",
    category: "accessory cooler",
    tag: "Options",
    price: 28.75,
    displayPrice: "$28.75 - $204.55",
    image:
      "https://i0.wp.com/www.ozh2o.com.au/wp-content/uploads/2020/04/H2O-water-cooler-caps.jpg?fit=600%2C600&ssl=1",
    text: "Bottle caps and non-spill cap options for water cooler systems.",
  },
  {
    id: "gravity",
    name: "Gravity Fed Filter",
    category: "cartridge cooler",
    tag: "Bottle cooler",
    price: 152.03,
    displayPrice: "$152.03",
    image:
      "https://i0.wp.com/www.ozh2o.com.au/wp-content/uploads/2017/08/OZ-H2O-Aquanet-Gravity-Fed-Filter.png?fit=500%2C500&ssl=1",
    text: "Replacement filtration cartridge for bottle cooler systems.",
  },
  {
    id: "carbon",
    name: "Carbon Filters",
    category: "cartridge filtration",
    tag: "Replacement",
    price: 52.28,
    displayPrice: "$52.28 - $151.69",
    image:
      "https://i0.wp.com/www.ozh2o.com.au/wp-content/uploads/2017/07/Untitled.png?fit=300%2C300&ssl=1",
    text: "Carbon replacement filters for cleaner taste and odour reduction.",
  },
  {
    id: "undersink-twin",
    name: "Twin Under Sink Water Filter System",
    category: "filtration",
    tag: "Installed",
    price: 422.98,
    displayPrice: "$422.98",
    image:
      "https://i0.wp.com/www.ozh2o.com.au/wp-content/uploads/2017/07/OZ-H2O-Twin-Under-Sink-System-PTUS300.png?fit=600%2C600&ssl=1",
    text: "A refined kitchen solution for homeowners who want hidden filtration.",
  },
  {
    id: "fluoride",
    name: "Fluoride Removal System",
    category: "filtration cartridge",
    tag: "Specialist",
    price: 479.76,
    displayPrice: "$479.76",
    image:
      "https://i0.wp.com/www.ozh2o.com.au/wp-content/uploads/2017/07/OZ-H2O-TwinUnderSink-PTUSF302.png?fit=600%2C600&ssl=1",
    text: "Targeted system pathway for households seeking fluoride reduction.",
  },
  {
    id: "cups",
    name: "Water Cooler Cups",
    category: "accessory",
    tag: "Essentials",
    price: 38.78,
    displayPrice: "$38.78",
    image:
      "https://i0.wp.com/www.ozh2o.com.au/wp-content/uploads/2017/07/OZ-H2O-ACUPS.png?fit=500%2C500&ssl=1",
    text: "Simple consumables for office coolers, fountains and waiting rooms.",
  },
];

const state = {
  filter: "all",
  search: "",
  cart: [],
  wishlist: new Set(),
};

const productGrid = document.querySelector("#productGrid");
const productSearch = document.querySelector("#productSearch");
const filterButtons = document.querySelectorAll("[data-filter]");
const cartCount = document.querySelector("#cartCount");
const wishlistCount = document.querySelector("#wishlistCount");
const cartItems = document.querySelector("#cartItems");
const wishlistItems = document.querySelector("#wishlistItems");
const cartTotal = document.querySelector("#cartTotal");
const cartPanel = document.querySelector("#cartPanel");
const wishlistPanel = document.querySelector("#wishlistPanel");
const overlay = document.querySelector(".overlay");
const navbar = document.querySelector(".navbar");
const navToggle = document.querySelector(".nav-toggle");

function money(value) {
  return value.toLocaleString("en-AU", {
    style: "currency",
    currency: "AUD",
  });
}

function activeProducts() {
  return products.filter((product) => {
    const matchesFilter = state.filter === "all" || product.category.includes(state.filter);
    const haystack = `${product.name} ${product.category} ${product.tag} ${product.text}`.toLowerCase();
    return matchesFilter && haystack.includes(state.search);
  });
}

function renderProducts() {
  const visible = activeProducts();

  if (!visible.length) {
    productGrid.innerHTML = `<div class="empty-state">No products match that search yet. Try another category or term.</div>`;
    return;
  }

  productGrid.innerHTML = visible
    .map(
      (product) => `
        <article class="product-card">
          <span class="product-badge">${product.tag}</span>
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <div class="product-info">
            <span class="product-meta">${product.category.split(" ")[0]}</span>
            <h3>${product.name}</h3>
            <p>${product.text}</p>
            <div class="price-row">
              <strong>${product.displayPrice}</strong>
              ${product.oldPrice ? `<s>${product.oldPrice}</s>` : ""}
            </div>
            <div class="product-actions">
              <button class="add-cart" type="button" data-add-cart="${product.id}">Add to cart</button>
              <button class="save-item ${state.wishlist.has(product.id) ? "saved" : ""}" type="button" data-save="${product.id}" aria-label="Save ${product.name}">+</button>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderPanels() {
  cartCount.textContent = state.cart.length;
  wishlistCount.textContent = state.wishlist.size;

  if (!state.cart.length) {
    cartItems.innerHTML = `<div class="empty-state">Your cart is ready for cleaner water.</div>`;
  } else {
    cartItems.innerHTML = state.cart
      .map((id) => products.find((product) => product.id === id))
      .map(
        (product) => `
          <div class="panel-row">
            <img src="${product.image}" alt="">
            <div>
              <strong>${product.name}</strong>
              <small>${product.displayPrice}</small>
            </div>
          </div>
        `,
      )
      .join("");
  }

  const total = state.cart
    .map((id) => products.find((product) => product.id === id).price)
    .reduce((sum, price) => sum + price, 0);
  cartTotal.textContent = money(total);

  const savedProducts = [...state.wishlist].map((id) => products.find((product) => product.id === id));
  wishlistItems.innerHTML = savedProducts.length
    ? savedProducts
        .map(
          (product) => `
            <div class="panel-row">
              <img src="${product.image}" alt="">
              <div>
                <strong>${product.name}</strong>
                <small>${product.displayPrice}</small>
              </div>
            </div>
          `,
        )
        .join("")
    : `<div class="empty-state">Save products while comparing systems.</div>`;
}

function openPanel(panel) {
  cartPanel.classList.toggle("open", panel === "cart");
  wishlistPanel.classList.toggle("open", panel === "wishlist");
  overlay.classList.add("open");
  document.body.classList.add("panel-open");
  cartPanel.setAttribute("aria-hidden", panel === "cart" ? "false" : "true");
  wishlistPanel.setAttribute("aria-hidden", panel === "wishlist" ? "false" : "true");
}

function closePanels() {
  cartPanel.classList.remove("open");
  wishlistPanel.classList.remove("open");
  overlay.classList.remove("open");
  document.body.classList.remove("panel-open");
  cartPanel.setAttribute("aria-hidden", "true");
  wishlistPanel.setAttribute("aria-hidden", "true");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderProducts();
  });
});

document.querySelectorAll("[data-filter-link]").forEach((link) => {
  link.addEventListener("click", () => {
    const target = link.dataset.filterLink;
    const button = document.querySelector(`[data-filter="${target}"]`);
    button?.click();
  });
});

productSearch.addEventListener("input", (event) => {
  state.search = event.target.value.trim().toLowerCase();
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add-cart]");
  const saveButton = event.target.closest("[data-save]");

  if (addButton) {
    state.cart.push(addButton.dataset.addCart);
    renderPanels();
    openPanel("cart");
  }

  if (saveButton) {
    const id = saveButton.dataset.save;
    if (state.wishlist.has(id)) {
      state.wishlist.delete(id);
    } else {
      state.wishlist.add(id);
    }
    renderProducts();
    renderPanels();
  }
});

document.querySelectorAll("[data-open-panel]").forEach((button) => {
  button.addEventListener("click", () => openPanel(button.dataset.openPanel));
});

document.querySelectorAll("[data-close-panel]").forEach((button) => {
  button.addEventListener("click", closePanels);
});

navToggle.addEventListener("click", () => {
  const isOpen = navbar.classList.toggle("menu-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("menu-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  button.textContent = "Enquiry sent";
  setTimeout(() => {
    button.textContent = "Send enquiry";
    event.currentTarget.reset();
  }, 1800);
});

renderProducts();
renderPanels();
