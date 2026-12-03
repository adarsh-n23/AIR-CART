const products = [
  {
    id: 36,
    name: "Apple iPhone 17 Pro (1 TB, Silver)",
    category: "Electronics",
    brand: "Apple",
    price: 1,
    oldPrice: null,
    rating: null,
    reviews: "0",
    badge: "₹1 PROMO",
    promoPrice: true,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/IPhone_17_Pro_%282025-12-28%29.jpg/500px-IPhone_17_Pro_%282025-12-28%29.jpg",
    imageCredit: "Olgierd Rudak · CC0",
    imageSource: "https://commons.wikimedia.org/wiki/File:IPhone_17_Pro_(2025-12-28).jpg",
    description: "Silver 1 TB iPhone 17 Pro with Apple's A19 Pro chip, a 6.3-inch Super Retina XDR display and a 48 MP Pro Fusion camera system. Confirm stock, warranty and delivery terms with the seller before payment.",
    offerNote: "₹1 promotional price set by the seller. Confirm stock, warranty and delivery terms before paying.",
    highlights: [
      "1 TB storage · Silver finish",
      "6.3-inch Super Retina XDR display with ProMotion up to 120 Hz",
      "Apple A19 Pro chip",
      "48 MP Pro Fusion rear camera system",
      "18 MP Center Stage front camera"
    ],
    specifications: [
      { label: "Brand", value: "Apple" },
      { label: "Model", value: "iPhone 17 Pro" },
      { label: "Storage", value: "1 TB" },
      { label: "Colour", value: "Silver" },
      { label: "Display", value: "6.3-inch Super Retina XDR with ProMotion" },
      { label: "Processor", value: "Apple A19 Pro" },
      { label: "Rear camera", value: "48 MP Pro Fusion camera system" },
      { label: "Front camera", value: "18 MP Center Stage" },
      { label: "Network", value: "5G" },
      { label: "Condition", value: "New" },
      { label: "Seller", value: "Allcart" },
      { label: "Warranty", value: "Confirm warranty terms with seller before payment" },
      { label: "Offer price", value: "₹1 promotional price" },
      { label: "Availability", value: "Confirm stock and delivery serviceability with seller" }
    ]
  },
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
  const ratingContainer = document.getElementById("detail-rating-container");
  ratingContainer.hidden = !product.rating;
  if (product.rating) {
    document.getElementById("detail-rating").textContent = product.rating;
    document.getElementById("detail-reviews").textContent = `(${product.reviews} reviews)`;
  }
  document.getElementById("detail-price").textContent = formatPrice(product.price);
  const hasReferencePrice = Number.isFinite(product.oldPrice) && product.oldPrice > product.price;
  const oldPriceLabel = document.getElementById("detail-old-price");
  const discountLabel = document.getElementById("detail-discount");
  oldPriceLabel.hidden = !hasReferencePrice;
  discountLabel.hidden = !hasReferencePrice;
  if (hasReferencePrice) {
    oldPriceLabel.textContent = formatPrice(product.oldPrice);
    discountLabel.textContent = `${Math.round((1 - product.price / product.oldPrice) * 100)}% off`;
  }
  document.getElementById("detail-description").textContent = product.description ||
    `Explore this ${product.category.toLowerCase()} pick from Allcart.`;
  const demoPriceNote = document.getElementById("detail-offer-note");
  if (product.offerNote) {
    demoPriceNote.textContent = product.offerNote;
    demoPriceNote.hidden = false;
  }
  if (product.promoPrice) {
    document.querySelector("#detail-delivery-note strong").textContent = "Delivery details";
    document.querySelector("#detail-delivery-note small").textContent =
      "The seller will confirm delivery serviceability and terms.";
  }
  if (product.demoOnly) {
    demoPriceNote.textContent = "Demo offer only — not for sale. The reference price and availability have not been verified.";
    demoPriceNote.hidden = false;
    document.querySelector("#detail-delivery-note strong").textContent = "Demo listing only";
    document.querySelector("#detail-delivery-note small").textContent = "Delivery is not available for this sample product.";
    document.querySelector(".detail-actions").classList.add("demo-only-actions");
  }

  const highlightsSection = document.getElementById("detail-highlights-section");
  const highlightsList = document.getElementById("detail-highlights");
  if (product.highlights) {
    highlightsList.replaceChildren();
    product.highlights.forEach((highlight) => {
      const item = document.createElement("li");
      item.textContent = highlight;
      highlightsList.append(item);
    });
    highlightsSection.hidden = false;
  }

  const specificationsSection = document.getElementById("detail-specifications-section");
  const specificationsList = document.getElementById("detail-specifications");
  if (product.specifications) {
    specificationsList.replaceChildren();
    product.specifications.forEach(({ label, value }) => {
      const term = document.createElement("dt");
      const description = document.createElement("dd");
      term.textContent = label;
      description.textContent = value;
      specificationsList.append(term, description);
    });
    specificationsSection.hidden = false;
  }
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
  if (product.demoOnly) {
    addButton.disabled = true;
    addButton.textContent = "Demo listing · not for sale";
    document.getElementById("quantity-decrease").parentElement.parentElement.hidden = true;
    document.getElementById("detail-buy-button").hidden = true;
  }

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
  if (!product.demoOnly) {
    addButton.addEventListener("click", addProductToCart);
    document.getElementById("detail-buy-button").addEventListener("click", () => {
      addProductToCart();
      window.location.href = "index.html?openCart=1";
    });
  }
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
const checkoutPaymentView = document.getElementById("checkout-payment-view");
const paymentForm = document.getElementById("payment-confirmation-form");
const orderConfirmation = document.getElementById("order-confirmation");
const accountModal = document.getElementById("account-modal");
const accountLoginForm = document.getElementById("account-login-form");
const accountCreateForm = document.getElementById("account-create-form");
const accountMessage = document.getElementById("account-message");
const accountsStorageKey = "allcart-demo-accounts";
const currentAccountStorageKey = "allcart-demo-current-phone";
const ordersStorageKey = "allcart-demo-orders";
const accounts = (() => {
  const savedAccounts = localStorage.getItem(accountsStorageKey);
  if (savedAccounts === null) return [];
  const parsedAccounts = JSON.parse(savedAccounts);
  if (!Array.isArray(parsedAccounts) || parsedAccounts.some((account) =>
    !account ||
    typeof account.fullName !== "string" ||
    !account.fullName.trim() ||
    typeof account.phone !== "string" ||
    !/^[6-9][0-9]{9}$/.test(account.phone)
  )) {
    throw new TypeError("Saved Allcart demo accounts are invalid.");
  }
  return parsedAccounts;
})();
const savedAccountPhone = localStorage.getItem(currentAccountStorageKey);
let currentAccount = accounts.find((account) => account.phone === savedAccountPhone) || null;
if (savedAccountPhone && !currentAccount) localStorage.removeItem(currentAccountStorageKey);
let pendingAccountAction = null;
let pendingOrder = null;

function loadDemoOrders() {
  const savedOrders = localStorage.getItem(ordersStorageKey);
  if (savedOrders === null) return [];
  const parsedOrders = JSON.parse(savedOrders);
  const invalidOrder = (order) => {
    if (
      !order ||
      typeof order.orderReference !== "string" ||
      typeof order.accountPhone !== "string" ||
      !/^[6-9][0-9]{9}$/.test(order.accountPhone) ||
      typeof order.createdAt !== "string" ||
      !Number.isFinite(Date.parse(order.createdAt)) ||
      !Number.isSafeInteger(order.total) ||
      order.total < 0 ||
      order.status !== "payment_pending" ||
      !Array.isArray(order.items) ||
      order.items.length === 0
    ) return true;
    return order.items.some((item) =>
      !item ||
      typeof item.name !== "string" ||
      !item.name ||
      !Number.isSafeInteger(item.quantity) ||
      item.quantity < 1 ||
      !Number.isSafeInteger(item.unitPrice) ||
      item.unitPrice < 0
    ) || order.total !== order.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  };
  if (!Array.isArray(parsedOrders) || parsedOrders.some(invalidOrder)) {
    throw new TypeError("Saved Allcart demo orders are invalid.");
  }
  return parsedOrders;
}

document.getElementById("search-input").value = searchTerm;
document.querySelectorAll(".category-link").forEach((item) => item.classList.toggle("active", item.dataset.category === activeCategory));

function money(amount) {
  return `₹${rupees.format(amount)}`;
}

function visibleProducts() {
  let items = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.brand || ""} ${product.category} ${product.badge}`.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });
  if (sortByPrice) items = [...items].sort((a, b) => a.price - b.price);
  return items;
}

function renderProducts() {
  const items = visibleProducts();
  grid.innerHTML = items.map((product) => `
    <article class="product-card ${product.promoPrice ? "promo-product-card" : product.demoOnly ? "demo-product-card" : ""}">
      <div class="product-image">
        <a class="product-image-link" href="product.html?id=${product.id}" aria-label="View ${product.name}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </a>
        <span class="product-badge ${product.oldPrice ? "sale" : product.promoPrice ? "promo" : ""}">${product.badge}</span>
        ${product.imageCredit ? `<a class="photo-credit" href="${product.imageSource}" target="_blank" rel="noreferrer" aria-label="Image credit: ${product.imageCredit}">Photo: ${product.imageCredit}</a>` : ""}
        <button class="wishlist-button ${wishlist.has(product.id) ? "liked" : ""}" data-wishlist="${product.id}" aria-label="${wishlist.has(product.id) ? "Remove from" : "Add to"} wishlist">${wishlist.has(product.id) ? "♥" : "♡"}</button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3 class="product-name"><a class="product-title-link" href="product.html?id=${product.id}">${product.name}</a></h3>
        <div class="rating">${product.rating ? `<span class="rating-star">★</span><strong>${product.rating}</strong><span class="rating-count">(${product.reviews} reviews)</span>` : "<span>Not yet rated</span>"}</div>
        <div class="product-bottom"><span class="price">${money(product.price)}${product.oldPrice ? `<span class="old-price">${money(product.oldPrice)}</span><span class="discount">${Math.round((1 - product.price / product.oldPrice) * 100)}% off</span>` : ""}</span></div>
        ${product.promoPrice ? '<span class="product-offer-note">Promotional price · confirm stock and delivery</span>' : product.demoOnly ? '<span class="product-demo-price-note">Demo offer · not for sale</span>' : ""}
        <button class="add-button ${cart.has(product.id) ? "added" : ""}" data-add="${product.id}" aria-label="${product.demoOnly ? "Demo listing, not for sale" : `Add ${product.name} to cart`}" ${product.demoOnly ? "disabled" : ""}>${product.demoOnly ? "Demo only" : cart.has(product.id) ? "✓ Added" : "Add to cart"}</button>
        ${product.demoOnly ? "" : '<span class="delivery-note">Free delivery</span>'}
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

function renderMyOrders() {
  const orders = loadDemoOrders()
    .filter((order) => order.accountPhone === currentAccount.phone)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  const list = document.getElementById("account-orders-list");
  const emptyState = document.getElementById("account-orders-empty");
  list.replaceChildren();
  emptyState.hidden = orders.length !== 0;

  orders.forEach((order) => {
    const card = document.createElement("article");
    const header = document.createElement("div");
    const reference = document.createElement("h3");
    const status = document.createElement("span");
    const date = document.createElement("p");
    const items = document.createElement("ul");
    const total = document.createElement("p");

    card.className = "account-order-card";
    header.className = "account-order-header";
    reference.textContent = order.orderReference;
    status.className = "account-order-status";
    status.textContent = "Payment verification pending";
    header.append(reference, status);
    date.className = "account-order-date";
    date.textContent = `Placed ${new Date(order.createdAt).toLocaleString("en-IN")}`;
    items.className = "account-order-items";
    order.items.forEach((item) => {
      const line = document.createElement("li");
      line.textContent = `${item.quantity} × ${item.name} · ${money(item.quantity * item.unitPrice)}`;
      items.append(line);
    });
    total.className = "account-order-total";
    total.textContent = `Total: ${money(order.total)}`;
    card.append(header, date, items, total);
    list.append(card);
  });
}

function updateAccountButton() {
  const accountButton = document.getElementById("account-button");
  const accountLabel = document.getElementById("account-label");
  accountLabel.textContent = currentAccount
    ? `Hi, ${currentAccount.fullName.split(/\s+/)[0]}`
    : "Account";
  accountButton.setAttribute(
    "aria-label",
    currentAccount ? `Your account, signed in as ${currentAccount.fullName}` : "Your account"
  );
}

function openAccountModal(action) {
  pendingAccountAction = action || null;
  accountMessage.textContent = "";
  const authView = document.getElementById("account-auth-view");
  const profileView = document.getElementById("account-profile-view");
  const ordersView = document.getElementById("account-orders-view");
  authView.hidden = Boolean(currentAccount);
  profileView.hidden = !currentAccount;
  ordersView.hidden = true;
  if (currentAccount) {
    document.getElementById("account-profile-name").textContent = currentAccount.fullName;
    document.getElementById("account-profile-phone").textContent = currentAccount.phone;
  } else {
    document.getElementById("account-login-form").elements.phone.value = "";
    setAccountMode("login");
  }
  accountModal.hidden = false;
  accountModal.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  if (!currentAccount) accountLoginForm.elements.phone.focus();
}

function showMyOrders() {
  if (!currentAccount) {
    openAccountModal();
    return;
  }
  renderMyOrders();
  document.getElementById("account-profile-view").hidden = true;
  document.getElementById("account-orders-view").hidden = false;
}

function closeAccountModal() {
  accountModal.hidden = true;
  accountModal.setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
  document.body.style.overflow = "";
  pendingAccountAction = null;
}

function setAccountMode(mode) {
  const creatingAccount = mode === "create";
  document.getElementById("account-login-tab").classList.toggle("active", !creatingAccount);
  document.getElementById("account-create-tab").classList.toggle("active", creatingAccount);
  document.getElementById("account-login-tab").setAttribute("aria-selected", String(!creatingAccount));
  document.getElementById("account-create-tab").setAttribute("aria-selected", String(creatingAccount));
  accountLoginForm.hidden = creatingAccount;
  accountCreateForm.hidden = !creatingAccount;
  accountMessage.textContent = "";
}

function finishAccountSignIn(message) {
  localStorage.setItem(currentAccountStorageKey, currentAccount.phone);
  updateAccountButton();
  const nextAction = pendingAccountAction;
  closeAccountModal();
  showToast(message);
  if (nextAction === "checkout") openCheckout();
}

function openCheckout() {
  if (cart.size === 0) {
    showToast("Add an item to your cart before checkout.");
    return;
  }
  if (!currentAccount) {
    closeCart();
    openAccountModal("checkout");
    return;
  }
  closeCart();
  if (!pendingOrder) {
    checkoutForm.elements.fullName.value = currentAccount.fullName;
    checkoutForm.elements.phone.value = currentAccount.phone;
    const items = [...cart.values()];
    renderCheckoutItems(document.getElementById("checkout-items"), items);
    document.getElementById("checkout-total").textContent = money(
      items.reduce((total, { product, quantity }) => total + product.price * quantity, 0)
    );
  }
  document.getElementById("checkout-title").textContent = pendingOrder ? "Online payment" : "Delivery details";
  checkoutFormView.hidden = Boolean(pendingOrder);
  checkoutPaymentView.hidden = !pendingOrder;
  orderConfirmation.hidden = true;
  checkoutModal.hidden = false;
  checkoutModal.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  if (pendingOrder) paymentForm.elements.paymentReference.focus();
  else checkoutForm.elements.fullName.focus();
}

function closeCheckout() {
  checkoutModal.hidden = true;
  checkoutModal.setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!currentAccount) {
    closeCheckout();
    openAccountModal("checkout");
    return;
  }
  if (cart.size === 0) {
    closeCheckout();
    showToast("Your cart is empty. Add an item to continue.");
    return;
  }

  const formData = new FormData(checkoutForm);
  const items = [...cart.values()].map(({ product, quantity }) => ({ product, quantity }));
  const total = items.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
  const landmark = String(formData.get("landmark")).trim();
  const addressLines = [
    String(formData.get("addressLine1")),
    String(formData.get("addressLine2")),
    landmark ? `Near ${landmark}` : "",
    `${formData.get("city")}, ${formData.get("district")}`,
    `${formData.get("state")} - ${formData.get("pincode")}`
  ].filter(Boolean);

  const orderReference = `AC-${Date.now().toString(36).toUpperCase()}`;
  pendingOrder = {
    orderReference,
    total,
    items,
    customer: {
      fullName: String(formData.get("fullName")),
      phone: String(formData.get("phone")),
      email: String(formData.get("email")),
      addressType: String(formData.get("addressType")),
      addressLine1: String(formData.get("addressLine1")),
      addressLine2: String(formData.get("addressLine2")),
      landmark,
      city: String(formData.get("city")),
      district: String(formData.get("district")),
      state: String(formData.get("state")),
      pincode: String(formData.get("pincode"))
    },
    addressLines
  };

  document.getElementById("payment-amount").textContent = money(total);
  const upiParameters = new URLSearchParams({
    pa: "8434509267-2@ybl",
    pn: "Indian Overseas Bank - 1843",
    am: total.toFixed(2),
    cu: "INR",
    tn: `Allcart ${orderReference}`
  });
  document.getElementById("upi-pay-link").href = `upi://pay?${upiParameters.toString()}`;
  document.getElementById("checkout-title").textContent = "Online payment";
  checkoutFormView.hidden = true;
  checkoutPaymentView.hidden = false;
  paymentForm.elements.paymentReference.focus();
});

paymentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!currentAccount) {
    closeCheckout();
    openAccountModal("checkout");
    return;
  }
  if (!pendingOrder) {
    checkoutPaymentView.hidden = true;
    checkoutFormView.hidden = false;
    showToast("Please enter your delivery details again.");
    return;
  }

  const paymentData = new FormData(paymentForm);
  const paymentReference = String(paymentData.get("paymentReference"));
  const { orderReference, total, items, customer, addressLines } = pendingOrder;
  document.getElementById("confirmation-order-number").textContent = orderReference;
  document.getElementById("confirmation-customer").textContent =
    `${customer.fullName} · ${customer.addressType} address`;
  document.getElementById("confirmation-address").textContent = addressLines.join(", ");
  document.getElementById("confirmation-contact").textContent =
    `${customer.phone} · ${customer.email}`;
  renderCheckoutItems(document.getElementById("confirmation-items"), items);
  document.getElementById("confirmation-total").textContent = money(total);
  document.getElementById("confirmation-payment-reference").textContent =
    `UPI reference provided: ${paymentReference}`;
  document.getElementById("tracking-destination").textContent = addressLines.join(", ");

  const whatsappMessage = [
    "Allcart order request",
    `Order reference: ${orderReference}`,
    "",
    "Customer details:",
    `Name: ${customer.fullName}`,
    `Mobile: ${customer.phone}`,
    `Email: ${customer.email}`,
    "",
    `Delivery address (${customer.addressType}):`,
    customer.addressLine1,
    customer.addressLine2,
    customer.landmark ? `Landmark: ${customer.landmark}` : "",
    `City: ${customer.city}`,
    `District: ${customer.district}`,
    `State: ${customer.state}`,
    `PIN code: ${customer.pincode}`,
    "",
    "Items:",
    ...items.map(({ product, quantity }) => `${quantity} × ${product.name} — ${money(product.price * quantity)}`),
    `Total: ${money(total)}`,
    "Payment: UPI payment reported by customer; verify before fulfilment.",
    `UPI transaction reference: ${paymentReference}`
  ].filter(Boolean).join("\n");
  const whatsappUrl = `https://wa.me/918434509267?text=${encodeURIComponent(whatsappMessage)}`;
  document.getElementById("whatsapp-order-link").href = whatsappUrl;

  const savedOrders = loadDemoOrders();
  if (!savedOrders.some((order) => order.orderReference === orderReference)) {
    savedOrders.unshift({
      orderReference,
      accountPhone: currentAccount.phone,
      createdAt: new Date().toISOString(),
      total,
      status: "payment_pending",
      items: items.map(({ product, quantity }) => ({
        name: product.name,
        quantity,
        unitPrice: product.price
      }))
    });
    localStorage.setItem(ordersStorageKey, JSON.stringify(savedOrders));
  }

  cart.clear();
  updateCart();
  checkoutForm.reset();
  paymentForm.reset();
  pendingOrder = null;
  document.getElementById("checkout-title").textContent = "Order tracking";
  checkoutPaymentView.hidden = true;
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
document.getElementById("account-button").addEventListener("click", () => openAccountModal());
document.getElementById("close-account").addEventListener("click", closeAccountModal);
document.getElementById("confirmation-my-orders").addEventListener("click", () => {
  closeCheckout();
  openAccountModal();
  showMyOrders();
});
document.getElementById("view-my-orders-button").addEventListener("click", showMyOrders);
document.getElementById("back-to-account-button").addEventListener("click", () => {
  document.getElementById("account-orders-view").hidden = true;
  document.getElementById("account-profile-view").hidden = false;
});
document.getElementById("account-login-tab").addEventListener("click", () => setAccountMode("login"));
document.getElementById("account-create-tab").addEventListener("click", () => setAccountMode("create"));
accountLoginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const phone = String(new FormData(accountLoginForm).get("phone"));
  const account = accounts.find((savedAccount) => savedAccount.phone === phone);
  if (!account) {
    accountMessage.textContent = "No account found for this number. Create an account first.";
    return;
  }
  currentAccount = account;
  accountLoginForm.reset();
  finishAccountSignIn("You're logged in.");
});
accountCreateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(accountCreateForm);
  const fullName = String(formData.get("fullName")).trim();
  const phone = String(formData.get("phone"));
  if (!fullName) {
    accountMessage.textContent = "Enter your full name to create an account.";
    return;
  }
  if (accounts.some((account) => account.phone === phone)) {
    setAccountMode("login");
    accountLoginForm.elements.phone.value = phone;
    accountMessage.textContent = "An account already uses this number. Log in instead.";
    return;
  }
  currentAccount = { fullName, phone };
  accounts.push(currentAccount);
  localStorage.setItem(accountsStorageKey, JSON.stringify(accounts));
  accountCreateForm.reset();
  finishAccountSignIn("Your account is ready.");
});
document.getElementById("account-logout-button").addEventListener("click", () => {
  localStorage.removeItem(currentAccountStorageKey);
  currentAccount = null;
  updateAccountButton();
  closeAccountModal();
  showToast("You have logged out.");
});
overlay.addEventListener("click", () => {
  if (!accountModal.hidden) closeAccountModal();
  else if (!checkoutModal.hidden) closeCheckout();
  else closeCart();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!accountModal.hidden) closeAccountModal();
    else if (!checkoutModal.hidden) closeCheckout();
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

document.getElementById("newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  showToast("You're on the list. Good things are coming! ✨");
  event.currentTarget.reset();
});

updateCart();
updateAccountButton();
if (new URLSearchParams(window.location.search).get("openCart") === "1") openCart();
}
