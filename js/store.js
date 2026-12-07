// =====================================
// NEXORA PRODUCT COLLECTION
// =====================================

const products = [
  {
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    category: "Smartphones",
    price: 144900,
    oldPrice: 159900,
    rating: 4.9,
    reviews: 284,
    image: "https://icotech.vn/iphone-16-promax.jpg",
    isNew: true,
    badge: "NEW"
  },
  {
    name: "Samsung Galaxy S25",
    brand: "Samsung",
    category: "Smartphones",
    price: 79999,
    oldPrice: 84999,
    rating: 4.7,
    reviews: 196,
    image: "https://pliki.telepolis.pl/file/216051/original.jpg",
    isNew: true,
    badge: "NEW"
  },
  {
    name: "OnePlus 13",
    brand: "OnePlus",
    category: "Smartphones",
    price: 69999,
    oldPrice: 74999,
    rating: 4.7,
    reviews: 172,
    image: "https://image01-in.oneplus.net/media/202412/17/828ac8c16ce196b73cf17aac825faae1.png?x-amz-process=image%2Fformat%2Cwebp%2Fquality%2CQ_80",
    isNew: true,
    badge: "NEW"
  },
  {
    name: "Motorola Edge 50 Ultra",
    brand: "Motorola",
    category: "Smartphones",
    price: 54999,
    oldPrice: 59999,
    rating: 4.7,
    reviews: 118,
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=700",
    isNew: false,
    badge: "POPULAR"
  },
  {
    name: "MacBook Air M3",
    brand: "Apple",
    category: "Laptops",
    price: 114900,
    oldPrice: 124900,
    rating: 4.9,
    reviews: 231,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=700",
    isNew: false,
    badge: "TOP RATED"
  },
  {
    name: "Dell XPS 13",
    brand: "Dell",
    category: "Laptops",
    price: 99999,
    oldPrice: 109999,
    rating: 4.7,
    reviews: 139,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700",
    isNew: false,
    badge: "FEATURED"
  },
  {
    name: "Bose QuietComfort Ultra",
    brand: "Bose",
    category: "Headphones",
    price: 29900,
    oldPrice: 34900,
    rating: 4.8,
    reviews: 184,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    isNew: false,
    badge: "POPULAR"
  },
  {
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Headphones",
    price: 24990,
    oldPrice: 29990,
    rating: 4.7,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700",
    isNew: true,
    badge: "NEW"
  },
  {
    name: "Samsung Galaxy Watch 7",
    brand: "Samsung",
    category: "Smartwatches",
    price: 22999,
    oldPrice: 26999,
    rating: 4.6,
    reviews: 143,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    isNew: false,
    badge: "POPULAR"
  },
  {
    name: "Apple Watch Series 10",
    brand: "Apple",
    category: "Smartwatches",
    price: 46900,
    oldPrice: 49900,
    rating: 4.8,
    reviews: 205,
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=700",
    isNew: true,
    badge: "NEW"
  },
  {
    name: "iPad Air",
    brand: "Apple",
    category: "Tablets",
    price: 59900,
    oldPrice: 64900,
    rating: 4.8,
    reviews: 167,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700",
    isNew: false,
    badge: "TOP RATED"
  },
  {
    name: "Samsung Galaxy Tab S10",
    brand: "Samsung",
    category: "Tablets",
    price: 52999,
    oldPrice: 57999,
    rating: 4.7,
    reviews: 121,
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=700",
    isNew: true,
    badge: "NEW"
  },
  {
    name: "AirPods Pro",
    brand: "Apple",
    category: "Accessories",
    price: 24900,
    oldPrice: 26900,
    rating: 4.7,
    reviews: 188,
    image: "https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=700",
    isNew: false,
    badge: "POPULAR"
  },
  {
    name: "Samsung Galaxy Buds",
    brand: "Samsung",
    category: "Accessories",
    price: 11999,
    oldPrice: 13999,
    rating: 4.6,
    reviews: 102,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=700",
    isNew: true,
    badge: "NEW"
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    category: "Smartphones",
    price: 89999,
    oldPrice: 109999,
    rating: 4.8,
    reviews: 512,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",
    isNew: false,
    badge: "TOP RATED"
  },
  {
    name: "iPhone 16",
    brand: "Apple",
    category: "Smartphones",
    price: 69900,
    oldPrice: 79900,
    rating: 4.7,
    reviews: 421,
    image: "https://ireland.apollo.olxcdn.com/v1/files/cl4quyxz4uui2-PL/image%3Bs%3D1200x0",
    isNew: true,
    badge: "NEW"
  }
];

let cartCount = 0;
let cartItems = [];
try { cartItems = JSON.parse(localStorage.getItem("nexoraCart") || "[]"); } catch (e) { cartItems = []; }
let wishlistItems = [];
try { wishlistItems = JSON.parse(localStorage.getItem("nexoraWish") || "[]"); } catch (e) { wishlistItems = []; }
const saveCart = () => { try { localStorage.setItem("nexoraCart", JSON.stringify(cartItems)); } catch (e) {} setBadge(true); window.dispatchEvent(new Event("cartchange")); };
const saveWish = () => { try { localStorage.setItem("nexoraWish", JSON.stringify(wishlistItems)); } catch (e) {} };
function setBadge(animate){
  const n = cartItems.reduce((s,i)=>s+i.quantity,0);
  const el = document.getElementById("cart-count");
  if (!el) return;
  const was = Number(el.dataset.n || 0);
  el.textContent = n; el.dataset.n = n;
  // Fade in only on the empty -> first-item transition. Never strip the class
  // on redundant calls in the same tick (that cancelled the animation before).
  if (animate === true && n > 0 && was === 0){
    el.classList.remove("badge-fade"); void el.offsetWidth; el.classList.add("badge-fade");
    el.addEventListener("animationend", () => el.classList.remove("badge-fade"), { once: true });
  }
}


function cartQty(name){ const it = cartItems.find(c => c.name === name); return it ? it.quantity : 0; }
function changeQty(name, delta){
  const i = cartItems.findIndex(c => c.name === name);
  if (i < 0) return;
  cartItems[i].quantity += delta;
  if (cartItems[i].quantity <= 0) cartItems.splice(i, 1);
  saveCart(); updateCartPage();
}

const money = value =>
  "₹" + Number(value).toLocaleString("en-IN");


// PAGE NAVIGATION (separate pages)
const PAGE_URL = {home:"index.html",shop:"shop.html","new-in":"new.html","pc-builder":"builder.html",offers:"offers.html",wishlist:"wishlist.html",cart:"cart.html"};
function showPage(name){ location.href = PAGE_URL[name] || "index.html"; }
function openCategory(category){ location.href = "shop.html?category=" + encodeURIComponent(category); }
const safeEl = id => document.getElementById(id) || { addEventListener(){}, focus(){}, classList:{add(){},remove(){},toggle(){}}, style:{} };
document.querySelectorAll("[data-href]").forEach(el => el.addEventListener("click", e => { e.preventDefault(); location.href = el.dataset.href; }));
const hdrQ = document.getElementById("hdrQ");
(function(){ const p = new URLSearchParams(location.search); if (hdrQ && p.get("q")) hdrQ.value = p.get("q"); })();

// =====================================
// PRODUCT CARD CREATION
// =====================================
// Secondary hover photos: official manufacturer press images (Motorola, Sony, Bose, Apple, Samsung) plus Wikimedia Commons (CC BY / CC BY-SA / PD), hotlinked. All fill the image box edge to edge.
// Secondary hover photos (Wikimedia Commons, CC BY / CC BY-SA / PD, hotlinked). Products with no entry get a close-up crop of the main photo.
const SECONDARY_IMAGES = {
  "iPhone 16 Pro Max": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Back_view_of_iPhone_16_Pro_Max_Natural_Titanium.jpg/960px-Back_view_of_iPhone_16_Pro_Max_Natural_Titanium.jpg",
  "Samsung Galaxy S25": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Galaxy_S25_Black_%28front%29.png/960px-Galaxy_S25_Black_%28front%29.png",
  "OnePlus 13": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/OnePlus_13_back.jpg/960px-OnePlus_13_back.jpg",
  "Dell XPS 13": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Dell_XPS_13_9350.jpg/960px-Dell_XPS_13_9350.jpg",
  "Samsung Galaxy Watch 7": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Galaxy_Watch_7.jpg/960px-Galaxy_Watch_7.jpg",
  "Apple Watch Series 10": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Apple_Watch_Series_10.png/960px-Apple_Watch_Series_10.png",
  "Samsung Galaxy Buds": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/SAMSUNG_Galaxy_Buds%2B_%281%29.jpg/960px-SAMSUNG_Galaxy_Buds%2B_%281%29.jpg",
  "Samsung Galaxy S24 Ultra": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/SAMSUNG_Galaxy_S24_Ultra.jpg/960px-SAMSUNG_Galaxy_S24_Ultra.jpg",
  "iPhone 16": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Back_view_of_iPhone_16_Ultramarine.jpg/960px-Back_view_of_iPhone_16_Ultramarine.jpg",
  // Official manufacturer press / product images of the exact model (full-bleed, no grey backdrop)
  "Motorola Edge 50 Ultra": "https://wsrv.nl/?url=motorolanews.com/wp-content/uploads/2024/04/50-ultra-lifestyle-3.png&w=800&h=950&fit=cover&output=jpg&q=82",
  "Sony WH-1000XM5": "https://www.sony.co.in/image/687e2481771f2dc8462341c56a7f71ae?fmt=jpeg&wid=900&qlt=80",
  "Bose QuietComfort Ultra": "https://assets.bosecreative.com/transform/0030bb24-fa1a-4b4f-acd2-966244b3181b/QCUHLE24_PDP_GALLERY_SF_Sandstone_01_2400x1800?quality=90&io=width:816,height:667,transform:fit",
  "MacBook Air M3": "https://www.apple.com/newsroom/images/2024/03/apple-unveils-the-new-13-and-15-inch-macbook-air-with-the-powerful-m3-chip/article/Apple-MacBook-Air-lifestyle-gaming-240304_big.jpg.large_2x.jpg",
  "Samsung Galaxy Tab S10": "https://images.samsung.com/is/image/samsung/p6pim/in/sm-x826bzaains/gallery/in-galaxy-tab-s10-plus-sm-x820-524846-sm-x826bzaains-thumb-543759656?$Q90_720_720_F_JPG$",
  "iPad Air": "https://www.apple.com/newsroom/images/2024/05/apple-unveils-the-redesigned-11-inch-and-all-new-13-inch-ipad-air-with-m2/article/Apple-iPad-Air-lifestyle-240507_big.jpg.large.jpg",
  "AirPods Pro": "https://www.apple.com/newsroom/images/product/airpods/standard/Apple-AirPods-Pro-2nd-gen-hero-220907_big.jpg.large.jpg",
};
// Where to centre the crop for photos whose subject is off-centre
const SECONDARY_POS = { "Sony WH-1000XM5": "58% 60%", "MacBook Air M3": "64% 50%", "iPad Air": "42% 50%" };
// Zoom for studio renders that float in white space, so the photo fills the whole box
const SECONDARY_ZOOM = { "Samsung Galaxy Tab S10": 2.3 };

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const imageArea = document.createElement("div");
  imageArea.className = "product-image";

  const badge = document.createElement("span");
  badge.className = "product-badge";
  badge.textContent = product.badge;

  const wishlist = document.createElement("button");
  wishlist.className = "wishlist-btn";
  wishlist.setAttribute("aria-label", "Add to wishlist");
  wishlist.innerHTML = '<i class="fa-regular fa-heart"></i>';

  const setHeart = on => {
    wishlist.classList.toggle("liked", on);
    const heart = wishlist.querySelector("i");
    heart.classList.toggle("fa-solid", on);
    heart.classList.toggle("fa-regular", !on);
  };
  setHeart(wishlistItems.some(w => w.name === product.name));
  wishlist.addEventListener("click", () => {
    const i = wishlistItems.findIndex(w => w.name === product.name);
    if (i >= 0) wishlistItems.splice(i, 1); else wishlistItems.push(product);
    saveWish(); setHeart(i < 0);
    if (document.body.dataset.page === "wishlist") renderWishlist();
  });

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.name;
  image.loading = "lazy";

  const alt = document.createElement("img");
  alt.className = "product-image-alt";
  alt.alt = "";
  alt.setAttribute("aria-hidden", "true");
  alt.loading = "lazy";
  const altSrc = SECONDARY_IMAGES[product.name];
  if (altSrc) { alt.src = altSrc; if (SECONDARY_POS[product.name]) alt.style.objectPosition = SECONDARY_POS[product.name]; if (SECONDARY_ZOOM[product.name]) { alt.classList.add("has-zoom"); alt.style.setProperty("--alt-zoom", SECONDARY_ZOOM[product.name]); } } else { alt.src = product.image; alt.classList.add("is-closeup"); }
  alt.addEventListener("error", () => { alt.remove(); });

  imageArea.append(badge, wishlist, image, alt);

  if (window.matchMedia("(hover: hover) and (min-width: 900px) and (prefers-reduced-motion: no-preference)").matches) {
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const nx = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1);
      const ny = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1);
      card.classList.add("is-tilting");
      card.style.transform = "perspective(1000px) rotateY(" + (nx * 3).toFixed(2) + "deg) rotateX(" + (-ny * 3).toFixed(2) + "deg) scale(1.03)";
    });
    card.addEventListener("mouseleave", () => { card.classList.remove("is-tilting"); card.style.transform = ""; });
  }

  const info = document.createElement("div");
  info.className = "product-info";

  const meta = document.createElement("div");
  meta.className = "product-meta";

  const brand = document.createElement("span");
  brand.className = "product-brand";
  brand.textContent = product.brand;

  const rating = document.createElement("span");
  rating.className = "product-rating";
  rating.innerHTML =
    `<i class="fa-solid fa-star"></i> ${product.rating} ` +
    `<span>(${product.reviews})</span>`;

  meta.append(brand, rating);

  const title = document.createElement("h3");
  title.textContent = product.name;

  const bottom = document.createElement("div");
  bottom.className = "product-bottom";

  const priceStack = document.createElement("div");
  priceStack.className = "price-stack";

  const price = document.createElement("strong");
  price.className = "product-price";
  price.textContent = money(product.price);

  const oldPrice = document.createElement("span");
  oldPrice.className = "product-old-price";
  oldPrice.textContent = money(product.oldPrice);

  priceStack.append(price, oldPrice);

  const ctl = document.createElement("div");
  ctl.className = "cart-ctl";

  const addButton = document.createElement("button");
  addButton.className = "add-cart-btn";
  addButton.type = "button";
  addButton.setAttribute("aria-label", "Add to cart");
  addButton.innerHTML = '<i class="fa-solid fa-plus"></i><span class="add-cart-label">Add</span>';

  const stepper = document.createElement("div");
  stepper.className = "qty-stepper";
  stepper.setAttribute("role", "group");
  stepper.setAttribute("aria-label", "Quantity in cart");
  stepper.innerHTML =
    '<button type="button" class="qs-btn qs-minus" aria-label="Decrease quantity">−</button>' +
    '<span class="qs-count" aria-live="polite">1</span>' +
    '<button type="button" class="qs-btn qs-plus" aria-label="Increase quantity">+</button>';
  const countEl = stepper.querySelector(".qs-count");

  const syncCtl = () => {
    const q = cartQty(product.name);
    const on = q > 0;
    if (on) countEl.textContent = q;
    ctl.classList.toggle("in-cart", on);
    stepper.setAttribute("aria-hidden", on ? "false" : "true");
    stepper.querySelectorAll("button").forEach(b => { b.tabIndex = on ? 0 : -1; });
    addButton.tabIndex = on ? -1 : 0;
  };
  syncCtl();
  window.addEventListener("cartchange", syncCtl);

  addButton.addEventListener("click", () => { addToCart(product); });
  stepper.querySelector(".qs-plus").addEventListener("click", () => { addToCart(product); });
  stepper.querySelector(".qs-minus").addEventListener("click", () => { changeQty(product.name, -1); });

  ctl.append(addButton, stepper);
  const addBtnFinal = ctl;
  bottom.append(priceStack, addBtnFinal);
  info.append(meta, title, bottom);
  card.append(imageArea, info);

  return card;
}


// =====================================
// FILTERING AND SORTING
// =====================================

function getSelectedValue(name, fallback) {
  return document.querySelector(`input[name="${name}"]:checked`)?.value || fallback;
}

function getCheckedBrands(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)]
    .map(input => input.value);
}

function filterProducts(settings) {
  let result = [...products];

  if (settings.newOnly) {
    result = result.filter(product => product.isNew);
  }

  const category = getSelectedValue(settings.categoryName, "all");

  if (category !== "all") {
    result = result.filter(product => product.category === category);
  }

  const brands = getCheckedBrands(settings.brandName);

  if (brands.length > 0) {
    result = result.filter(product => brands.includes(product.brand));
  }

  const minPrice = Number(document.getElementById(settings.minId).value) || 0;
  const maxPrice = Number(document.getElementById(settings.maxId).value) || Infinity;

  result = result.filter(product =>
    product.price >= minPrice && product.price <= maxPrice
  );

  const minRating = Number(getSelectedValue(settings.ratingName, "4"));

  result = result.filter(product => product.rating >= minRating);

  const searchText = document.getElementById(settings.searchId).value
    .trim()
    .toLowerCase();

  if (searchText) {
    result = result.filter(product =>
      product.name.toLowerCase().includes(searchText) ||
      product.brand.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText)
    );
  }

  const sort = document.getElementById(settings.sortId).value;

  if (sort === "low-high") {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === "high-low") {
    result.sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    result.sort((a, b) => b.rating - a.rating);
  }

  return result;
}

function displayProductList(settings) {
  const grid = document.getElementById(settings.gridId);
  const total = document.getElementById(settings.totalId);

  const filtered = filterProducts(settings);

  total.textContent = filtered.length;
  grid.innerHTML = "";

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-products">
        <i class="fa-solid fa-box-open"></i>
        <h3>No products found</h3>
        <p>Try changing your filters to discover more products.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(product => {
    grid.appendChild(createProductCard(product));
  });
}

const shopSettings = {
  categoryName: "shop-category",
  brandName: "shop-brand",
  ratingName: "shop-rating",
  minId: "shop-min-price",
  maxId: "shop-max-price",
  searchId: "shop-search",
  sortId: "shop-sort",
  gridId: "shop-product-grid",
  totalId: "shop-product-total",
  newOnly: false
};

const newSettings = {
  categoryName: "new-category",
  brandName: "new-brand",
  ratingName: "new-rating",
  minId: "new-min-price",
  maxId: "new-max-price",
  searchId: "new-search",
  sortId: "new-sort",
  gridId: "new-product-grid",
  totalId: "new-product-total",
  newOnly: true
};

function renderShopProducts() {
  displayProductList(shopSettings);
}

function renderNewProducts() {
  displayProductList(newSettings);
}

// Build the Brands filter from the products each page actually lists,
// so a brand never appears without at least one matching product.
function buildBrandFilter(settings) {
  const list = document.getElementById(`${settings.brandName}-list`);
  if (!list) return;
  const brands = [...new Set(
    products.filter(p => !settings.newOnly || p.isNew).map(p => p.brand)
  )].sort();
  list.innerHTML = "";
  brands.forEach(brand => {
    const label = document.createElement("label");
    label.className = "choice-row";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.name = settings.brandName;
    input.value = brand;
    const span = document.createElement("span");
    span.textContent = brand;
    label.append(input, span);
    list.appendChild(label);
  });
}

if (document.getElementById("shop-product-grid")) buildBrandFilter(shopSettings);
if (document.getElementById("new-product-grid")) buildBrandFilter(newSettings);

function connectFilters(settings, renderFunction) {
  document.querySelectorAll(`input[name="${settings.categoryName}"]`).forEach(input => {
    input.addEventListener("change", renderFunction);
  });

  document.querySelectorAll(`input[name="${settings.brandName}"]`).forEach(input => {
    input.addEventListener("change", renderFunction);
  });

  document.querySelectorAll(`input[name="${settings.ratingName}"]`).forEach(input => {
    input.addEventListener("change", renderFunction);
  });

  document.getElementById(settings.minId).addEventListener("input", renderFunction);
  document.getElementById(settings.maxId).addEventListener("input", renderFunction);
  document.getElementById(settings.searchId).addEventListener("input", renderFunction);
  document.getElementById(settings.sortId).addEventListener("change", renderFunction);

  document.getElementById(
    settings.newOnly ? "apply-new-filters" : "apply-shop-filters"
  ).addEventListener("click", renderFunction);
}

if (document.getElementById("shop-product-grid")) connectFilters(shopSettings, renderShopProducts);
if (document.getElementById("new-product-grid")) connectFilters(newSettings, renderNewProducts);


// =====================================
// RESET FILTERS
// =====================================

function resetFilters(settings, renderFunction, clearButtonId) {
  document.getElementById(clearButtonId).addEventListener("click", () => {
    document.querySelector(
      `input[name="${settings.categoryName}"][value="all"]`
    ).checked = true;

    document.querySelectorAll(`input[name="${settings.brandName}"]`).forEach(input => {
      input.checked = false;
    });

    document.querySelector(
      `input[name="${settings.ratingName}"][value="4"]`
    ).checked = true;

    document.getElementById(settings.minId).value = "";
    document.getElementById(settings.maxId).value = "";
    document.getElementById(settings.searchId).value = "";
    document.getElementById(settings.sortId).value = "featured";

    renderFunction();
  });
}

if (document.getElementById("clear-filters")) resetFilters(shopSettings, renderShopProducts, "clear-filters");
if (document.getElementById("clear-new-filters")) resetFilters(newSettings, renderNewProducts, "clear-new-filters");


// =====================================
// CART AND WISHLIST
// =====================================

let appliedPromo = "";
let promoDiscount = 0;
const GST_RATE = 0.18;

function addToCart(productOrName, price) {
  const item = typeof productOrName === "string"
    ? {
        id: "custom-" + Date.now(),
        name: productOrName,
        brand: "Nexora",
        price: Number(price) || 0,
        image: "",
        quantity: 1,
        variant: "Custom configuration"
      }
    : {
        id: productOrName.name + "-" + Date.now(),
        name: productOrName.name,
        brand: productOrName.brand,
        price: Number(productOrName.price),
        image: productOrName.image || "",
        quantity: 1,
        variant: productOrName.variant || "Standard"
      };

  const ex = typeof productOrName === "string" ? null : cartItems.find(c => c.name === item.name);
  if (ex) ex.quantity++; else cartItems.push(item);
  cartCount = cartItems.reduce((sum, cartItem) => sum + cartItem.quantity, 0);

  saveCart();
  updateCartPage();
}

function updateCartPage() {
  saveCart();
  const panel = document.getElementById("cart-items-panel");
  if (!panel) return;

  cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cart-heading-count").textContent =
    `(${cartCount} ${cartCount === 1 ? "item" : "items"})`;

  panel.innerHTML = "";

  if (cartItems.length === 0) {
    panel.innerHTML = `
      <div class="empty-cart">
        <i class="fa-solid fa-bag-shopping"></i>
        <h2>Your cart is empty</h2>
        <p>Discover something you’ll love.</p>
        <button type="button" class="primary-btn" id="empty-cart-shop">
          Continue shopping
        </button>
      </div>`;

    safeEl("empty-cart-shop").addEventListener("click", () => {
      showPage("shop");
    });

  } else {
    cartItems.forEach((item, index) => {
      const row = document.createElement("article");
      row.className = "cart-item";

      row.innerHTML = `
        <div class="cart-item-image">
          ${item.image
            ? `<img src="${item.image}" alt="${item.name}">`
            : '<i class="fa-solid fa-computer"></i>'}
        </div>

        <div class="cart-item-details">
          <small>${item.brand || "NEXORA"}</small>
          <h3>${item.name}</h3>
          <p>${item.variant || "Standard"}</p>

          <div class="quantity-control">
            <button type="button" class="quantity-minus" aria-label="Decrease quantity">−</button>
            <strong>${item.quantity}</strong>
            <button type="button" class="quantity-plus" aria-label="Increase quantity">+</button>
            <button type="button" class="remove-cart-item">Remove</button>
          </div>
        </div>

        <div class="cart-item-price">
          <strong>${money(item.price * item.quantity)}</strong>
          <small class="quick-checkout">Quick checkout · 05:00</small>
        </div>
      `;

      row.querySelector(".quantity-minus").addEventListener("click", () => {
        if (item.quantity > 1) {
          item.quantity--;
        } else {
          cartItems.splice(index, 1);
        }

        updateCartPage();
      });

      row.querySelector(".quantity-plus").addEventListener("click", () => {
        item.quantity++;
        updateCartPage();
      });

      row.querySelector(".remove-cart-item").addEventListener("click", () => {
        cartItems.splice(index, 1);
        updateCartPage();
      });

      panel.appendChild(row);
    });

    startQuickCheckoutTimers();
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const taxable = Math.max(0, subtotal - promoDiscount);
  const tax = Math.round(taxable * GST_RATE);

  document.getElementById("cart-subtotal").textContent = money(taxable);
  document.getElementById("cart-tax").textContent = money(tax);
  document.getElementById("cart-total").textContent = money(taxable + tax);
}


// =====================================
// FIVE-MINUTE QUICK CHECKOUT TIMER
// =====================================

function startQuickCheckoutTimers() {
  document.querySelectorAll(".quick-checkout").forEach(label => {
    if (label.dataset.timerStarted) return;

    label.dataset.timerStarted = "true";

    let seconds = 300;

    function tick() {
      label.textContent =
        `Quick checkout · ${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

      if (seconds > 0) {
        seconds--;
        window.setTimeout(tick, 1000);
      } else {
        label.textContent = "Ready when you are";
      }
    }

    tick();
  });
}


// =====================================
// OPEN CART PAGE
// =====================================




// =====================================
// OPEN WISHLIST PAGE
// =====================================



safeEl("wishlist-signin").addEventListener("click", () => { location.href = "signin.html"; });


// =====================================
// PROMO CODES
// =====================================

safeEl("apply-promo").addEventListener("click", () => {
  const code = document.getElementById("promo-input").value.trim().toUpperCase();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const feedback = document.getElementById("promo-feedback");

  if (code === "NEXORA10" && subtotal >= 5000) {
    appliedPromo = code;
    promoDiscount = Math.round(subtotal * 0.10);

    feedback.textContent = "10% discount applied.";
    feedback.style.color = "#29965b";

  } else if (code === "FLAT2000" && subtotal >= 50000) {
    appliedPromo = code;
    promoDiscount = 2000;

    feedback.textContent = "₹2,000 discount applied.";
    feedback.style.color = "#29965b";

  } else {
    appliedPromo = "";
    promoDiscount = 0;

    feedback.textContent = code
      ? "Invalid code or minimum order not reached."
      : "Enter a promo code first.";

    feedback.style.color = "#c34b4b";
  }

  updateCartPage();
});


// =====================================
// CHECKOUT
// =====================================

safeEl("checkout-button").addEventListener("click", () => {
  if (!cartItems.length) {
    alert("Your cart is empty.");
    return;
  }

  alert(
    "Checkout is a preview. A secure payment gateway must be connected before accepting payments."
  );
});


// =====================================
// HEADER SEARCH
// =====================================




// =====================================
// SIGN IN
// =====================================




// =====================================
// OFFERS: COPY COUPON
// =====================================

document.querySelectorAll(".copy-code-btn").forEach(button => {
  button.addEventListener("click", async () => {
    const code = button.dataset.code;

    try {
      await navigator.clipboard.writeText(code);
      button.textContent = "Copied!";

      window.setTimeout(() => {
        button.textContent = "Copy code";
      }, 1300);

    } catch (error) {
      alert("Your coupon code is: " + code);
    }
  });
});


// =====================================
// NEWSLETTER
// =====================================

safeEl("newsletter-form").addEventListener("submit", event => {
  event.preventDefault();

  const email = document.getElementById("email-input").value;

  alert("Thank you for subscribing, " + email + "!");

  event.target.reset();
});


// =====================================
// PC BUILDER COMPONENT DATA
// =====================================

const componentData = {
  "Processor": [
    {
      name: "Vertex V5 8600",
      specs: "6 cores · Socket B7 · 65W",
      price: 80900,
      watts: 65,
      tag: "DEFAULT SELECTED"
    },
    {
      name: "Vertex V9 9900X",
      specs: "12 cores · Socket B7 · 140W · Unlocked",
      price: 109900,
      watts: 140
    },
    {
      name: "Core X Z5 14900",
      specs: "14 cores · Socket C17 · 180W",
      price: 21900,
      watts: 180
    },
    {
      name: "Core X C9 14900K",
      specs: "12 cores · Socket C17 · 180W · Unlocked",
      price: 89900,
      watts: 180
    }
  ],

  "Motherboard": [
    {
      name: "Vertex B60 Micro",
      specs: "Socket B7 · DDR5 · Micro ATX",
      price: 30900,
      watts: 35
    },
    {
      name: "Vertex B650 Mini",
      specs: "Socket B7 · DDR5 · Mini ITX",
      price: 19900,
      watts: 35
    },
    {
      name: "Auron X870 Pro",
      specs: "Socket B7 · DDR5 · ATX",
      price: 32900,
      watts: 40
    },
    {
      name: "Vertex B760",
      specs: "Socket C17 · DDR4 · Micro ATX",
      price: 12900,
      watts: 30
    },
    {
      name: "Auron Z790 Max",
      specs: "Socket C17 · DDR5 · ATX",
      price: 26900,
      watts: 40
    }
  ],

  "Memory": [
    {
      name: "Pulse 16 GB",
      specs: "DDR4 · 3200 MHz",
      price: 4900,
      watts: 5
    },
    {
      name: "Pulse 32 GB 408",
      specs: "DDR4 · 3600 MHz",
      price: 7900,
      watts: 7
    },
    {
      name: "Pulse 32 GB 216",
      specs: "DDR5 · 6000 MHz",
      price: 9900,
      watts: 7
    },
    {
      name: "Pulse 64 GB 416",
      specs: "DDR5 · 6400 MHz",
      price: 18900,
      watts: 10
    }
  ],

  "Graphics Card": [
    {
      name: "Nova 4060",
      specs: "8 GB · 155W · 248 mm",
      price: 32900,
      watts: 155
    },
    {
      name: "Nova 4070 Super",
      specs: "12 GB · 224W · 285 mm",
      price: 64900,
      watts: 224
    },
    {
      name: "Vertex RX 7800",
      specs: "16 GB · 260W · 276 mm",
      price: 58900,
      watts: 260
    },
    {
      name: "Nova 4080 Super",
      specs: "16 GB · 320W · 336 mm",
      price: 109900,
      watts: 320
    }
  ],

  "Cooler": [
    {
      name: "Breeze 120L",
      specs: "Air cooler · 155 mm tall",
      price: 2490,
      watts: 5
    },
    {
      name: "Vista Dual Air",
      specs: "Dual-tower air cooler · 165 mm tall",
      price: 3990,
      watts: 6
    },
    {
      name: "Tide 240",
      specs: "Liquid cooling · 240 mm radiator",
      price: 6990,
      watts: 8
    },
    {
      name: "Tide 360",
      specs: "Liquid cooling · 360 mm radiator",
      price: 9990,
      watts: 10
    }
  ],

  "Power Supply": [
    {
      name: "Volt 450",
      specs: "450W power supply",
      price: 3990,
      watts: 0
    },
    {
      name: "Volt 650",
      specs: "650W power supply",
      price: 5990,
      watts: 0
    },
    {
      name: "Volt 850",
      specs: "850W power supply",
      price: 8990,
      watts: 0
    },
    {
      name: "Volt 1000",
      specs: "1000W power supply",
      price: 12990,
      watts: 0
    }
  ],

  "Case": [
    {
      name: "Frame Mini",
      specs: "Mini ITX · Compact",
      price: 4990,
      watts: 0
    },
    {
      name: "Frame Mid",
      specs: "Micro ATX · Glass side",
      price: 6490,
      watts: 0
    },
    {
      name: "Frame Tower",
      specs: "ATX · High airflow",
      price: 8990,
      watts: 0
    }
  ],

  "Storage": [
    {
      name: "Flash 1 TB",
      specs: "Gen 4 · 1 TB SSD",
      price: 4990,
      watts: 4
    },
    {
      name: "Flash 2 TB",
      specs: "Gen 4 · 2 TB SSD",
      price: 8990,
      watts: 5
    },
    {
      name: "Flash Pro 2 TB",
      specs: "Gen 5 · 2 TB SSD",
      price: 14900,
      watts: 6
    }
  ]
};


// =====================================
// PC BUILDER SELECTION
// =====================================

const selectedParts = {
  "Processor": componentData["Processor"][0]
};

let currentComponent = "Processor";
let previewZoom = 100;

const componentGrid = document.getElementById("component-card-grid");

function renderComponentCards() {
  const options = componentData[currentComponent];

  document.getElementById("component-heading").textContent = currentComponent;

  document.getElementById("selected-part-note").textContent =
    selectedParts[currentComponent] ? "1 selected" : "Choose one";

  componentGrid.innerHTML = "";

  options.forEach(part => {
    const isSelected = selectedParts[currentComponent]?.name === part.name;

    const card = document.createElement("button");
    card.className = "component-card" + (isSelected ? " selected" : "");
    card.type = "button";

    card.innerHTML = `
      ${isSelected ? '<i class="fa-solid fa-circle-check part-check"></i>' : ""}
      <span class="part-tag">${isSelected ? "SELECTED" : currentComponent.toUpperCase()}</span>
      <h3>${part.name}</h3>
      <p>${part.specs}</p>
      <strong class="part-price">${money(part.price)}</strong>
    `;

    card.addEventListener("click", () => {
      selectedParts[currentComponent] = part;
      renderComponentCards();
      updateBuildSummary();
      updateComponentStatuses();
    });

    componentGrid.appendChild(card);
  });
}

document.querySelectorAll(".component-tab").forEach(button => {
  button.addEventListener("click", () => {
    currentComponent = button.dataset.component;

    document.querySelectorAll(".component-tab").forEach(tab => {
      tab.classList.remove("active");
    });

    button.classList.add("active");

    renderComponentCards();
  });
});

function updateComponentStatuses() {
  Object.keys(componentData).forEach(component => {
    const status = document.getElementById("status-" + component);

    if (status) {
      status.textContent = selectedParts[component] ? "✓" : "";
    }
  });
}


// =====================================
// PC BUILDER TOTAL AND POWER
// =====================================

function updateBuildSummary() {
  const selected = Object.values(selectedParts);

  const total = selected.reduce((sum, part) => sum + part.price, 0);
  const watts = selected.reduce((sum, part) => sum + (part.watts || 0), 0);

  const selectedCount = selected.length;
  const allSelected = selectedCount === Object.keys(componentData).length;

  document.getElementById("parts-selected").textContent =
    selectedCount + " / 8";

  document.getElementById("power-use").textContent = watts + " W";
  document.getElementById("build-total").textContent = money(total);

  const hint = document.getElementById("build-hint");
  const addButton = document.getElementById("add-pc-cart");

  if (allSelected) {
    hint.textContent = "Your PC build is complete and ready.";
    addButton.disabled = false;
  } else {
    hint.textContent = "Choose a part for every slot to complete your build.";
    addButton.disabled = true;
  }
}


// =====================================
// PC PREVIEW ZOOM CONTROLS
// =====================================

const pcCase = document.getElementById("pc-case");
const previewSlider = document.getElementById("preview-slider");

function setPreviewZoom(value) {
  previewZoom = Math.min(120, Math.max(75, value));

  pcCase.style.transform = `scale(${previewZoom / 100})`;
  previewSlider.value = previewZoom;
}

safeEl("zoom-in").addEventListener("click", () => {
  setPreviewZoom(previewZoom + 5);
});

safeEl("zoom-out").addEventListener("click", () => {
  setPreviewZoom(previewZoom - 5);
});

safeEl("zoom-reset").addEventListener("click", () => {
  setPreviewZoom(100);
});

safeEl("preview-slider").addEventListener("input", () => {
  setPreviewZoom(Number(previewSlider.value));
});


// =====================================
// ADD COMPLETE PC BUILD TO CART
// =====================================

safeEl("add-pc-cart").addEventListener("click", () => {
  const requiredComponents = Object.keys(componentData);

  const allSelected = requiredComponents.every(
    component => selectedParts[component]
  );

  if (!allSelected) {
    alert("Please select every component first.");
    return;
  }

  const total = Object.values(selectedParts)
    .reduce((sum, part) => sum + part.price, 0);

  addToCart("Custom PC Build", total);

  alert(
    "Your PC build has been added to your cart!\n\n" +
    "Total: " + money(total)
  );
});


// =====================================
// INITIAL PAGE SETUP
// =====================================

if (document.getElementById("component-card-grid")) {
  renderComponentCards();
  updateBuildSummary();
  updateComponentStatuses();
  setPreviewZoom(100);
}

// =====================================
// PAGE INIT (URL params, wishlist page, cart)
// =====================================
(function () {
  const p = new URLSearchParams(location.search);
  const page = document.body.dataset.page;
  const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : s;
  const pre = (prefix, render) => {
    const cat = p.get("category"), brand = p.get("brand"), q = p.get("q");
    if (cat) { const el = document.querySelector(`input[name="${prefix}-category"][value="${cat}"]`); if (el) el.checked = true; }
    if (brand) { const el = [...document.querySelectorAll(`input[name="${prefix}-brand"]`)].find(i => i.value.toLowerCase() === brand.toLowerCase()); if (el) el.checked = true; }
    if (q !== null) { const s = document.getElementById(prefix + "-search"); if (s) { s.value = q; if (p.has("q")) setTimeout(() => s.focus(), 150); } }
    if (cat || brand) { const r = document.querySelector(`input[name="${prefix}-rating"][value="2"]`); if (r) r.checked = true; }
    render();
  };
  if (page === "shop") pre("shop", renderShopProducts);
  if (page === "new-in") pre("new", renderNewProducts);
  if (page === "wishlist") renderWishlist();
  if (page === "cart") updateCartPage();
  setBadge();
})();

function renderWishlist() {
  const box = document.querySelector(".wishlist-page");
  if (!box) return;
  if (!wishlistItems.length) {
    box.innerHTML = '<i class="fa-regular fa-heart wishlist-large-icon"></i><h1>Your wishlist is empty</h1><p>Tap the heart on any device to save it here. Sign in to access your wishlist anywhere.</p><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a class="wishlist-signin" href="shop.html" style="display:inline-block">Browse devices</a><a class="wishlist-signin" href="signin.html" style="display:inline-block">Sign In</a></div>';
    return;
  }
  box.innerHTML = '<h1>Your Wishlist <span style="color:var(--purple)">(' + wishlistItems.length + ')</span></h1><div class="product-grid" id="wish-grid" style="margin-top:32px;text-align:left"></div>';
  const grid = document.getElementById("wish-grid");
  wishlistItems.forEach(pr => grid.appendChild(createProductCard(pr)));
}
