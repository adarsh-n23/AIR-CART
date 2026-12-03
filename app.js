const products = [
  { id: 1, name: "Cloud-soft everyday sneakers", category: "Fashion", price: 2499, oldPrice: 3299, rating: "4.8", reviews: "248", badge: "A CROWD FAVOURITE", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85" },
  { id: 2, name: "The Sunday morning ceramic set", category: "Home", price: 899, oldPrice: 1199, rating: "4.9", reviews: "186", badge: "MADE FOR SLOW MORNINGS", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=85" },
  { id: 3, name: "Studio headphones, all day comfy", category: "Electronics", price: 3299, oldPrice: 4499, rating: "4.7", reviews: "312", badge: "A LITTLE ESCAPE", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85" },
  { id: 4, name: "Your new favourite everyday tote", category: "Fashion", price: 1299, oldPrice: 1699, rating: "4.8", reviews: "97", badge: "TAKES YOU PLACES", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=85" },
  { id: 5, name: "A little glow-up, bottled", category: "Beauty", price: 749, oldPrice: 999, rating: "4.6", reviews: "154", badge: "YOUR SKIN SAYS THANKS", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85" },
  { id: 6, name: "Good-vibes-only desk lamp", category: "Home", price: 1599, oldPrice: 2199, rating: "4.9", reviews: "83", badge: "MADE FOR YOUR CORNER", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85" },
  { id: 7, name: "The playlist sounds better speaker", category: "Electronics", price: 2199, oldPrice: 2999, rating: "4.7", reviews: "205", badge: "GOOD SOUND, GOOD MOOD", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85" },
  { id: 8, name: "Weekend plans? Comfy active set", category: "Sports", price: 1899, oldPrice: 2499, rating: "4.8", reviews: "142", badge: "READY WHEN YOU ARE", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=85" },
  { id: 10, name: "Pixel-perfect wireless earbuds", category: "Electronics", price: 199, oldPrice: 2999, rating: "4.4", reviews: "836", badge: "ALL-DAY PLAYTIME", image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=85" },
  { id: 11, name: "Everyday smartwatch with bright display", category: "Electronics", price: 2499, oldPrice: 3999, rating: "4.6", reviews: "692", badge: "YOUR DAY, AT A GLANCE", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85" },
  { id: 12, name: "Slim & light laptop for the everyday", category: "Electronics", price: 42999, oldPrice: 52999, rating: "4.5", reviews: "291", badge: "WORK · PLAY · REPEAT", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85" },
  { id: 13, name: "A backpack with room for everything", category: "Fashion", price: 1599, oldPrice: 2299, rating: "4.7", reviews: "374", badge: "READY FOR THE COMMUTE", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85" },
  { id: 14, name: "The everyday cotton crew tee", category: "Fashion", price: 599, oldPrice: 899, rating: "4.5", reviews: "516", badge: "SOFT COTTON COMFORT", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85" },
  { id: 15, name: "Classic timepiece, easy to wear", category: "Fashion", price: 1899, oldPrice: 2799, rating: "4.6", reviews: "219", badge: "A LITTLE TIMELESS", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=85" },
  { id: 16, name: "Sunnies for your sunny side", category: "Fashion", price: 999, oldPrice: 1499, rating: "4.3", reviews: "183", badge: "SUNNY-DAY ESSENTIAL", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85" },
  { id: 17, name: "Cloud nine cotton bedsheet set", category: "Home", price: 1399, oldPrice: 1999, rating: "4.7", reviews: "441", badge: "SLEEP A LITTLE BETTER", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=700&q=85" },
  { id: 18, name: "Dinner-for-two non-stick pan", category: "Home", price: 1099, oldPrice: 1599, rating: "4.5", reviews: "207", badge: "MADE FOR HOME COOKS", image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=85" },
  { id: 19, name: "Woven basket for little home wins", category: "Home", price: 649, oldPrice: 899, rating: "4.6", reviews: "128", badge: "TIDY LOOKS GOOD ON YOU", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=85" },
  { id: 20, name: "Cushion covers, four-piece set", category: "Home", price: 499, oldPrice: 799, rating: "4.4", reviews: "164", badge: "A FRESH LOOK FOR LESS", image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=85" },
  { id: 21, name: "Daily-done SPF 50 sunscreen", category: "Beauty", price: 499, oldPrice: 699, rating: "4.7", reviews: "908", badge: "SUNSHINE, SORTED", image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85" },
  { id: 22, name: "Soft-matte lipstick, everyday shade", category: "Beauty", price: 399, oldPrice: 599, rating: "4.5", reviews: "642", badge: "YOUR SHADE, YOUR WAY", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=85" },
  { id: 23, name: "A lovely little signature fragrance", category: "Beauty", price: 1199, oldPrice: 1699, rating: "4.6", reviews: "337", badge: "MAKE AN ENTRANCE", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=85" },
  { id: 24, name: "The happy-skin hydrating face cream", category: "Beauty", price: 649, oldPrice: 899, rating: "4.6", reviews: "405", badge: "A LITTLE DAILY GLOW", image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85" },
  { id: 25, name: "Single-origin coffee, morning sorted", category: "Grocery", price: 449, oldPrice: 599, rating: "4.7", reviews: "523", badge: "FRESHLY ROASTED", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=700&q=85" },
  { id: 26, name: "Crunchy roasted almond snack pack", category: "Grocery", price: 349, oldPrice: 449, rating: "4.4", reviews: "281", badge: "A GOOD LITTLE SNACK", image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=700&q=85" },
  { id: 27, name: "Green tea for a calmer cup", category: "Grocery", price: 249, oldPrice: 349, rating: "4.5", reviews: "196", badge: "SIP THE GOOD STUFF", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=85" },
  { id: 28, name: "The feel-good pantry granola", category: "Grocery", price: 299, oldPrice: 399, rating: "4.6", reviews: "243", badge: "BREAKFAST, MADE BETTER", image: "https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?auto=format&fit=crop&w=700&q=85" },
  { id: 29, name: "Grip-and-go yoga mat", category: "Sports", price: 899, oldPrice: 1299, rating: "4.7", reviews: "384", badge: "STRETCH INTO YOUR DAY", image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=700&q=85" },
  { id: 30, name: "A football made for weekend kickabouts", category: "Sports", price: 799, oldPrice: 1099, rating: "4.4", reviews: "178", badge: "GAME ON, ANY DAY", image: "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0f4e?auto=format&fit=crop&w=700&q=85" },
  { id: 31, name: "Move-more adjustable dumbbell set", category: "Sports", price: 2299, oldPrice: 2999, rating: "4.5", reviews: "156", badge: "YOUR HOME GYM STARTER", image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=85" },
  { id: 32, name: "The little book of big ideas", category: "Books", price: 399, oldPrice: 599, rating: "4.8", reviews: "721", badge: "A VERY GOOD READ", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85" },
  { id: 33, name: "A page-turner for the next long weekend", category: "Books", price: 349, oldPrice: 499, rating: "4.6", reviews: "348", badge: "ONE MORE CHAPTER", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85" },
  { id: 34, name: "Fresh ideas for your everyday kitchen", category: "Books", price: 549, oldPrice: 799, rating: "4.7", reviews: "214", badge: "COOK UP SOMETHING GOOD", image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=700&q=85" },
  { id: 35, name: "Wireless mouse for a smoother workday", category: "Electronics", price: 799, oldPrice: 1199, rating: "4.5", reviews: "467", badge: "SMALL CLICK, BIG DIFFERENCE", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=700&q=85" }
];

function loadCart() {
  const savedCart = localStorage.getItem("aircart-cart");
  if (savedCart === null) return new Map();

  const entries = JSON.parse(savedCart);
  if (!Array.isArray(entries)) throw new TypeError("Saved Allcart cart must be a list.");

  const restoredCart = new Map();
  entries.forEach((entry) => {
    if (!entry || !Number.isSafeInteger(entry.id) || !Number.isSafeInteger(entry.quantity) || entry.quantity < 1) {
      throw new TypeError("Saved Allcart cart contains an invalid item.");
    }
    const product = products.find((item) => item.id === entry.id);
    if (product) restoredCart.set(product.id, { product, quantity: entry.quantity });
  });
  return restoredCart;
}

function saveCart(cart) {
  const entries = [...cart.values()].map(({ product, quantity }) => ({ id: product.id, quantity }));
  localStorage.setItem("aircart-cart", JSON.stringify(entries));
}

function initializeProductPage() {
  const productId = Number(new URLSearchParams(window.location.search).get("id"));
  const product = products.find((item) => item.id === productId);
  const detail = document.getElementById("product-detail");
  const error = document.getElementById("product-page-error");

  if (!product) {
    detail.hidden = true;
    error.hidden = false;
    return;
  }

  const cart = loadCart();
  const quantityLabel = document.getElementById("detail-quantity");
  const addButton = document.getElementById("detail-add-button");
  const toast = document.getElementById("detail-toast");
  const priceFormatter = new Intl.NumberFormat("en-IN");
  let quantity = 1;
  let toastTimer;
  const formatPrice = (amount) => `₹${priceFormatter.format(amount)}`;

  document.title = `${product.name} — Allcart`;
  document.getElementById("detail-breadcrumb").textContent = product.name;
  document.getElementById("detail-category").textContent = product.brand
    ? `${product.brand} · ${product.category}`
    : product.category;
  document.getElementById("detail-name").textContent = product.name;
  document.getElementById("detail-rating").textContent = product.rating;
  document.getElementById("detail-reviews").textContent = `(${product.reviews} reviews)`;
  document.getElementById("detail-price").textContent = formatPrice(product.price);
  document.getElementById("detail-old-price").textContent = formatPrice(product.oldPrice);
  document.getElementById("detail-discount").textContent = `${Math.round((1 - product.price / product.oldPrice) * 100)}% off`;
  document.getElementById("detail-description").textContent = `Explore this ${product.category.toLowerCase()} pick from Allcart.`;
  document.getElementById("detail-badge").textContent = product.badge;
  const detailImage = document.getElementById("detail-image");
  detailImage.src = product.image;
  detailImage.alt = product.name;

  const imageCredit = document.getElementById("detail-image-credit");
  if (product.imageCredit) {
    imageCredit.href = product.imageSource;
    imageCredit.textContent = `Photo: ${product.imageCredit}`;
    imageCredit.hidden = false;
  }
  detail.hidden = false;

  function updateCartCount() {
    const count = [...cart.values()].reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("detail-cart-count").textContent = count;
  }

  function showDetailToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
  }

  function addProductToCart() {
    const existing = cart.get(product.id);
    cart.set(product.id, { product, quantity: (existing ? existing.quantity : 0) + quantity });
    saveCart(cart);
    updateCartCount();
    addButton.textContent = "Added to cart";
    showDetailToast(`${product.name} added to your cart`);
  }

  document.getElementById("quantity-decrease").addEventListener("click", () => {
    quantity = Math.max(1, quantity - 1);
    quantityLabel.textContent = quantity;
  });
  document.getElementById("quantity-increase").addEventListener("click", () => {
    quantity += 1;
    quantityLabel.textContent = quantity;
  });
  addButton.addEventListener("click", addProductToCart);
  document.getElementById("detail-buy-button").addEventListener("click", () => {
    addProductToCart();
    window.location.href = "index.html?openCart=1";
  });
  updateCartCount();
}

if (document.body.dataset.page === "product") {
  initializeProductPage();
} else {
const rupees = new Intl.NumberFormat("en-IN");
const cart = loadCart();
const wishlist = new Set();
const requestedCategory = new URLSearchParams(window.location.search).get("category");
let activeCategory = ["All", "Electronics", "Fashion", "Home", "Beauty", "Grocery", "Sports", "Books"].includes(requestedCategory)
  ? requestedCategory
  : "All";
let searchTerm = new URLSearchParams(window.location.search).get("q") || "";
let sortByPrice = false;
let toastTimer;

const grid = document.getElementById("product-grid");
const countLabel = document.getElementById("results-count");
const emptyState = document.getElementById("empty-state");
const overlay = document.getElementById("overlay");
const drawer = document.getElementById("cart-drawer");
const toast = document.getElementById("toast");
const checkoutModal = document.getElementById("checkout-modal");
const checkoutForm = document.getElementById("checkout-form");
const checkoutFormView = document.getElementById("checkout-form-view");
const orderConfirmation = document.getElementById("order-confirmation");
document.getElementById("search-input").value = searchTerm;
document.querySelectorAll(".category-link").forEach((item) => item.classList.toggle("active", item.dataset.category === activeCategory));

function money(amount) {
  return `₹${rupees.format(amount)}`;
}

function visibleProducts() {
  let items = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.category} ${product.badge}`.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });
  if (sortByPrice) items = [...items].sort((a, b) => a.price - b.price);
  return items;
}

function renderProducts() {
  const items = visibleProducts();
  grid.innerHTML = items.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <a class="product-image-link" href="product.html?id=${product.id}" aria-label="View ${product.name}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </a>
        <span class="product-badge ${product.oldPrice ? "sale" : ""}">${product.badge}</span>
        ${product.imageCredit ? `<a class="photo-credit" href="${product.imageSource}" target="_blank" rel="noreferrer" aria-label="Image credit: ${product.imageCredit}">Photo: ${product.imageCredit}</a>` : ""}
        <button class="wishlist-button ${wishlist.has(product.id) ? "liked" : ""}" data-wishlist="${product.id}" aria-label="${wishlist.has(product.id) ? "Remove from" : "Add to"} wishlist">${wishlist.has(product.id) ? "♥" : "♡"}</button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name"><a class="product-title-link" href="product.html?id=${product.id}">${product.name}</a></h3>
        <div class="rating"><span class="rating-star">★</span><strong>${product.rating}</strong><span class="rating-count">(${product.reviews} reviews)</span></div>
        <div class="product-bottom"><span class="price">${money(product.price)}<span class="old-price">${money(product.oldPrice)}</span><span class="discount">${Math.round((1 - product.price / product.oldPrice) * 100)}% off</span></span></div>
        <button class="add-button ${cart.has(product.id) ? "added" : ""}" data-add="${product.id}" aria-label="Add ${product.name} to cart">${cart.has(product.id) ? "✓ Added" : "Add to cart"}</button>
        <span class="delivery-note">Free delivery</span>
      </div>
    </article>
  `).join("");
  countLabel.textContent = searchTerm || activeCategory !== "All"
    ? `${items.length} ${items.length === 1 ? "product" : "products"}`
    : `Showing all ${items.length} products`;
  grid.hidden = items.length === 0;
  emptyState.hidden = items.length !== 0;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function updateCart() {
  saveCart(cart);
  const quantity = [...cart.values()].reduce((sum, item) => sum + item.quantity, 0);
  const total = [...cart.values()].reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  document.getElementById("cart-count").textContent = quantity;
  document.getElementById("drawer-count").textContent = `(${quantity})`;
  document.getElementById("cart-subtotal").textContent = money(total);
  document.getElementById("cart-empty").hidden = quantity > 0;
  document.getElementById("cart-footer").hidden = quantity === 0;
  document.getElementById("cart-items").innerHTML = [...cart.values()].map(({ product, quantity: count }) => `
    <div class="cart-row">
      <img src="${product.image}" alt="" />
      <div class="cart-row-main"><strong>${product.name}</strong><small>${product.category}</small><div class="quantity"><button data-quantity="${product.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${count}</span><button data-quantity="${product.id}" data-change="1" aria-label="Increase quantity">+</button></div></div>
      <div class="cart-row-price"><strong>${money(product.price * count)}</strong><button class="remove-item" data-remove="${product.id}">Remove</button></div>
    </div>
  `).join("");
  renderProducts();
}

function openCart() {
  overlay.classList.add("open");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  overlay.classList.remove("open");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function renderCheckoutItems(container, items) {
  container.replaceChildren();
  items.forEach(({ product, quantity }) => {
    const row = document.createElement("div");
    const name = document.createElement("span");
    const price = document.createElement("strong");
    row.className = "checkout-item";
    name.textContent = `${quantity} × ${product.name}`;
    price.textContent = money(product.price * quantity);
    row.append(name, price);
    container.append(row);
  });
}

function openCheckout() {
  if (cart.size === 0) {
    showToast("Add an item to your cart before checkout.");
    return;
  }
  closeCart();
  const items = [...cart.values()];
  renderCheckoutItems(document.getElementById("checkout-items"), items);
  document.getElementById("checkout-total").textContent = money(
    items.reduce((total, { product, quantity }) => total + product.price * quantity, 0)
  );
  checkoutFormView.hidden = false;
  orderConfirmation.hidden = true;
  checkoutModal.hidden = false;
  checkoutModal.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  checkoutForm.elements.fullName.focus();
}

function closeCheckout() {
  checkoutModal.hidden = true;
  checkoutModal.setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (cart.size === 0) {
    closeCheckout();
    showToast("Your cart is empty. Add an item to place an order.");
    return;
  }

  const formData = new FormData(checkoutForm);
  const items = [...cart.values()];
  const total = items.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
  const landmark = String(formData.get("landmark")).trim();
  const addressLines = [
    formData.get("addressLine1"),
    formData.get("addressLine2"),
    landmark ? `Near ${landmark}` : "",
    `${formData.get("city")}, ${formData.get("district")}`,
    `${formData.get("state")} - ${formData.get("pincode")}`
  ].filter(Boolean);

  const orderReference = `AC-${Date.now().toString(36).toUpperCase()}`;
  document.getElementById("confirmation-order-number").textContent = orderReference;
  document.getElementById("confirmation-customer").textContent =
    `${formData.get("fullName")} · ${formData.get("addressType")} address`;
  document.getElementById("confirmation-address").textContent = addressLines.join(", ");
  document.getElementById("confirmation-contact").textContent =
    `${formData.get("phone")} · ${formData.get("email")}`;
  renderCheckoutItems(document.getElementById("confirmation-items"), items);
  document.getElementById("confirmation-total").textContent = money(total);

  const whatsappMessage = [
    "Allcart order request",
    `Order reference: ${orderReference}`,
    "",
    "Customer details:",
    `Name: ${formData.get("fullName")}`,
    `Mobile: ${formData.get("phone")}`,
    `Email: ${formData.get("email")}`,
    "",
    `Delivery address (${formData.get("addressType")}):`,
    String(formData.get("addressLine1")),
    String(formData.get("addressLine2")),
    landmark ? `Landmark: ${landmark}` : "",
    `City: ${formData.get("city")}`,
    `District: ${formData.get("district")}`,
    `State: ${formData.get("state")}`,
    `PIN code: ${formData.get("pincode")}`,
    "",
    "Items:",
    ...items.map(({ product, quantity }) => `${quantity} × ${product.name} — ${money(product.price * quantity)}`),
    `Total: ${money(total)}`,
    "Payment: Cash on delivery"
  ].filter(Boolean).join("\n");
  const whatsappUrl = `https://wa.me/918434509267?text=${encodeURIComponent(whatsappMessage)}`;
  document.getElementById("whatsapp-order-link").href = whatsappUrl;

  cart.clear();
  updateCart();
  checkoutForm.reset();
  checkoutFormView.hidden = true;
  orderConfirmation.hidden = false;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

document.getElementById("search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  searchTerm = document.getElementById("search-input").value.trim().toLowerCase();
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("search-input").addEventListener("input", (event) => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});

document.querySelector(".category-nav").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".category-link").forEach((item) => item.classList.toggle("active", item === button));
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth", block: "start" });
});

grid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const wishlistButton = event.target.closest("[data-wishlist]");
  if (addButton) {
    const product = products.find((item) => item.id === Number(addButton.dataset.add));
    const item = cart.get(product.id);
    cart.set(product.id, { product, quantity: item ? item.quantity + 1 : 1 });
    updateCart();
    showToast(`${product.name} added to your cart`);
  }
  if (wishlistButton) {
    const id = Number(wishlistButton.dataset.wishlist);
    if (wishlist.has(id)) {
      wishlist.delete(id);
      showToast("Removed from your wishlist");
    } else {
      wishlist.add(id);
      showToast("Saved to your wishlist ♥");
    }
    renderProducts();
  }
});

document.getElementById("cart-items").addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) {
    const id = Number(quantityButton.dataset.quantity);
    const item = cart.get(id);
    const nextQuantity = item.quantity + Number(quantityButton.dataset.change);
    if (nextQuantity < 1) cart.delete(id);
    else cart.set(id, { ...item, quantity: nextQuantity });
    updateCart();
  }
  if (removeButton) {
    cart.delete(Number(removeButton.dataset.remove));
    updateCart();
  }
});

document.getElementById("cart-button").addEventListener("click", openCart);
document.getElementById("close-drawer").addEventListener("click", closeCart);
document.getElementById("keep-browsing").addEventListener("click", closeCart);
document.getElementById("checkout-button").addEventListener("click", openCheckout);
document.getElementById("close-checkout").addEventListener("click", closeCheckout);
document.getElementById("continue-shopping").addEventListener("click", closeCheckout);
overlay.addEventListener("click", () => {
  if (!checkoutModal.hidden) closeCheckout();
  else closeCart();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!checkoutModal.hidden) closeCheckout();
    else closeCart();
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.getElementById("search-input").focus();
  }
});

document.getElementById("clear-search").addEventListener("click", () => {
  searchTerm = "";
  activeCategory = "All";
  document.getElementById("search-input").value = "";
  document.querySelectorAll(".category-link").forEach((item) => item.classList.toggle("active", item.dataset.category === "All"));
  renderProducts();
});

document.getElementById("sort-button").addEventListener("click", (event) => {
  sortByPrice = !sortByPrice;
  event.currentTarget.innerHTML = sortByPrice ? "Price: low to high <span>⌃</span>" : "Picked for you <span>⌄</span>";
  renderProducts();
});

document.getElementById("account-button").addEventListener("click", () => showToast("Account sign-in is coming soon!"));
document.getElementById("newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  showToast("You're on the list. Good things are coming! ✨");
  event.currentTarget.reset();
});

updateCart();
if (new URLSearchParams(window.location.search).get("openCart") === "1") openCart();
}
