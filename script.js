let cartCount = 0;
let wishCount = 0;
const productGrid = document.getElementById("productGrid");

const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".slide-btn.next");
const prevBtn = document.querySelector(".slide-btn.prev");
let currentSlide = 0;

function showSlide(index) {
  if (!slides.length) return;
  slides.forEach((slide) => slide.classList.remove("active"));
  slides[index].classList.add("active");
}

function moveSlide(step) {
  currentSlide = (currentSlide + step + slides.length) % slides.length;
  showSlide(currentSlide);
}

if (nextBtn && prevBtn) {
  nextBtn.addEventListener("click", () => moveSlide(1));
  prevBtn.addEventListener("click", () => moveSlide(-1));
  setInterval(() => moveSlide(1), 4500);
}

if (productGrid) {
  const catalogCategories = ["Baby Clothes", "Boys Wear", "Girls Wear", "School Uniforms", "Shoes & Sandals", "Jackets & Sweaters", "Toys & Accessories"];
  const productMap = {
    "Baby Clothes": ["Baby Rompers", "Baby Frocks", "Baby Shirts", "Baby Trousers", "Baby Underwear", "Baby Socks", "Baby Jackets", "Baby Blankets", "Baby Shoes"],
    "Boys Wear": ["Boys Jeans", "Boys T-Shirts", "Boys Hoodies", "Boys Shorts", "Boys School Shoes", "Boys Underwear Sets"],
    "Girls Wear": ["Girls Dresses", "Girls Leggings", "Girls Skirts", "Girls Tops", "Girls Sweaters", "Girls Shoes", "Girls Hair Accessories"],
    "School Uniforms": ["White Shirts", "Navy Trousers", "School Skirts", "School Ties", "School Socks", "School Sweaters", "School Blazers", "School Shoes"],
    "Shoes & Sandals": ["Baby Sandals", "Kids Sneakers", "School Shoes", "Kids Flip-Flops"],
    "Jackets & Sweaters": ["Quilted Jacket", "Puffer Jacket", "Knitted Sweater", "Zip Hoodie", "Bomber Jacket", "Thermal Set", "Fleece Sweatshirt", "Cardigan", "Windcheater", "Sweater Vest"],
    "Toys & Accessories": ["Teddy Bears", "Dolls", "Toy Cars", "Blocks", "Soft Toys", "Baby Walkers", "School Bags", "Water Bottles"]
  };
  const descriptor = ["Classic", "Premium", "Comfy", "Adventure", "Playtime", "Color Splash", "Smart Fit", "Cute Star", "Festival", "Everyday"];
  const imagePool = [
    "https://images.unsplash.com/photo-1519238359922-989348752efb?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80"
  ];
  let cards = "";

  const toSlug = (value) => value.toLowerCase().replace(/&/g, "and").replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
  for (let i = 1; i <= 500; i += 1) {
    const category = catalogCategories[i % catalogCategories.length];
    const categorySlug = toSlug(category);
    const categoryItems = productMap[category];
    const type = categoryItems[i % categoryItems.length];
    const style = descriptor[i % descriptor.length];
    const name = `${style} ${type} ${i}`;
    const original = 699 + (i % 12) * 180;
    const discount = 15 + (i % 5) * 10;
    const discounted = Math.round(original * (1 - discount / 100));
    const ratingCount = 90 + i * 3;
    const image = imagePool[i % imagePool.length];
    const isNewArrival = i > 350 ? "yes" : "no";
    const isBestSeller = i % 4 === 0 ? "yes" : "no";
    const hasOffer = discount >= 35 ? "yes" : "no";
    cards += `<article class="card" data-name="${name.toLowerCase()}" data-category="${categorySlug}" data-new="${isNewArrival}" data-best="${isBestSeller}" data-offer="${hasOffer}">
      <button class="wish">♡</button>
      <img src="${image}" alt="${name}">
      <h3>${name}</h3>
      <p class="pricing"><span class="old">₹${original}</span> <span class="new">₹${discounted}</span> <span class="off">${discount}% Off</span></p>
      <p class="rating">★★★★☆ (${ratingCount})</p>
      <div class="card-actions">
        <button class="btn add-cart">Add to Cart</button>
        <a class="btn btn-buy" href="checkout.html">Buy Now</a>
      </div>
    </article>`;
  }
  productGrid.innerHTML = cards;
}

document.addEventListener("click", (event) => {
  const addToCartBtn = event.target.closest(".add-cart");
  if (addToCartBtn) {
    cartCount += 1;
    const cartCountEl = document.getElementById("cartCount");
    if (cartCountEl) cartCountEl.textContent = String(cartCount);
    addToCartBtn.textContent = "Added";
    setTimeout(() => {
      addToCartBtn.textContent = "Add to Cart";
    }, 900);
  }

  const wishBtn = event.target.closest(".wish");
  if (wishBtn) {
    const active = wishBtn.classList.toggle("active");
    wishBtn.textContent = active ? "❤" : "♡";
    wishCount = document.querySelectorAll(".wish.active").length;
    const wishCountEl = document.getElementById("wishlistCount");
    if (wishCountEl) wishCountEl.textContent = String(wishCount);
  }
});

const chatToggle = document.getElementById("chatToggle");
const chatBox = document.getElementById("chatBox");
if (chatToggle && chatBox) {
  chatToggle.addEventListener("click", () => {
    chatBox.classList.toggle("show");
  });
}

const thumbs = document.querySelectorAll(".thumb");
const mainImage = document.getElementById("mainImage");
if (thumbs.length && mainImage) {
  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      thumbs.forEach((item) => item.classList.remove("active"));
      thumb.classList.add("active");
      mainImage.src = thumb.src.replace("w=300", "w=900");
    });
  });
}

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
  });
});

document.querySelectorAll(".swatch").forEach((swatch) => {
  swatch.addEventListener("click", () => {
    document.querySelectorAll(".swatch").forEach((s) => s.classList.remove("active"));
    swatch.classList.add("active");
  });
});

const deliveryDate = document.getElementById("deliveryDate");
if (deliveryDate) {
  const date = new Date();
  date.setDate(date.getDate() + 4);
  deliveryDate.textContent = date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short"
  });
}

const searchInput = document.getElementById("searchInput") || document.querySelector(".search-wrap input");
const searchBtn = document.getElementById("searchBtn") || document.querySelector(".search-wrap button");
const productsTitle = document.getElementById("productsTitle");
const categoryLinks = document.querySelectorAll(".category-link");
let activeCategoryFilter = "all";

function matchesCategory(card, filterKey) {
  const normalizedFilterMap = {
    "baby-clothes": "baby-clothes",
    "boys-wear": "boys-wear",
    "girls-wear": "girls-wear",
    "school-uniforms": "school-uniforms",
    "shoes-sandals": "shoes-and-sandals",
    "jackets-sweaters": "jackets-and-sweaters",
    "toys-accessories": "toys-and-accessories"
  };
  if (filterKey === "all") return true;
  if (filterKey === "new-arrivals") return card.dataset.new === "yes";
  if (filterKey === "best-sellers") return card.dataset.best === "yes";
  if (filterKey === "discounts-offers") return card.dataset.offer === "yes";
  const normalized = normalizedFilterMap[filterKey] || filterKey;
  return card.dataset.category === normalized;
}

function getCategoryTitle(filterKey) {
  const titles = {
    all: "Best Sellers & New Arrivals",
    "baby-clothes": "Baby Clothes Collection",
    "boys-wear": "Boys Wear Collection",
    "girls-wear": "Girls Wear Collection",
    "school-uniforms": "School Uniforms",
    "shoes-sandals": "Shoes & Sandals",
    "jackets-sweaters": "Jackets & Sweaters",
    "toys-accessories": "Toys & Accessories",
    "new-arrivals": "New Arrivals",
    "best-sellers": "Best Sellers",
    "discounts-offers": "Discounts / Offers"
  };
  return titles[filterKey] || "Products";
}

function runSearch() {
  if (!searchInput) return;
  const query = searchInput.value.trim().toLowerCase();
  if (productGrid) {
    document.querySelectorAll("#productGrid .card").forEach((card) => {
      const name = card.dataset.name;
      const category = card.dataset.category || "";
      const showByCategory = matchesCategory(card, activeCategoryFilter);
      const showBySearch = !query || name.includes(query) || category.includes(query);
      card.style.display = showByCategory && showBySearch ? "block" : "none";
    });
  } else {
    const nextUrl = query ? `index.html?q=${encodeURIComponent(query)}#products` : "index.html#products";
    window.location.href = nextUrl;
  }
}

if (searchInput) {
  searchInput.addEventListener("input", runSearch);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      runSearch();
    }
  });
  if (searchBtn) {
    searchBtn.addEventListener("click", runSearch);
  }
}

if (productGrid && searchInput) {
  const urlQuery = new URLSearchParams(window.location.search).get("q");
  if (urlQuery) {
    searchInput.value = urlQuery;
    runSearch();
  }
}

if (categoryLinks.length && productGrid) {
  categoryLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const filter = link.dataset.filter || "all";
      activeCategoryFilter = filter;
      categoryLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
      if (productsTitle) {
        productsTitle.textContent = getCategoryTitle(filter);
      }
      runSearch();
      document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

const cartRows = document.querySelectorAll(".cart-item[data-price]");
const grandTotal = document.getElementById("cartGrandTotal");

function updateCartTotal() {
  if (!cartRows.length || !grandTotal) return;
  let total = 0;
  cartRows.forEach((row) => {
    const price = Number(row.dataset.price);
    const qtyEl = row.querySelector(".qty-value");
    const qty = Number(qtyEl ? qtyEl.textContent : "1");
    total += price * qty;
  });
  grandTotal.textContent = `₹${total}`;
}

if (cartRows.length) {
  cartRows.forEach((row) => {
    const qtyEl = row.querySelector(".qty-value");
    const minus = row.querySelector(".qty-btn.minus");
    const plus = row.querySelector(".qty-btn.plus");

    if (minus && qtyEl) {
      minus.addEventListener("click", () => {
        const next = Math.max(1, Number(qtyEl.textContent) - 1);
        qtyEl.textContent = String(next);
        updateCartTotal();
      });
    }

    if (plus && qtyEl) {
      plus.addEventListener("click", () => {
        const next = Number(qtyEl.textContent) + 1;
        qtyEl.textContent = String(next);
        updateCartTotal();
      });
    }
  });

  updateCartTotal();
}

const paymentForm = document.getElementById("paymentForm");
const paymentOptions = document.querySelectorAll('input[name="payment"]');
const cardDetails = document.getElementById("cardDetails");
const paymentMessage = document.getElementById("paymentMessage");
const successCelebration = document.getElementById("successCelebration");

function isCardMethod() {
  const selected = document.querySelector('input[name="payment"]:checked');
  if (!selected) return false;
  return selected.value === "Credit Card" || selected.value === "Debit Card";
}

function toggleCardFields() {
  if (!cardDetails) return;
  cardDetails.style.display = isCardMethod() ? "block" : "none";
}

if (paymentOptions.length) {
  paymentOptions.forEach((option) => {
    option.addEventListener("change", toggleCardFields);
  });
  toggleCardFields();
}

if (paymentForm) {
  paymentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (paymentMessage) {
      paymentMessage.className = "payment-message";
      paymentMessage.textContent = "";
    }
    if (successCelebration) {
      successCelebration.classList.remove("show");
    }

    if (isCardMethod()) {
      const cardNumber = document.getElementById("cardNumber");
      const cardName = document.getElementById("cardName");
      const cardExpiry = document.getElementById("cardExpiry");
      const cardCvv = document.getElementById("cardCvv");

      const cardNumberValue = cardNumber ? cardNumber.value.replace(/\s/g, "") : "";
      const cardNameValue = cardName ? cardName.value.trim() : "";
      const cardExpiryValue = cardExpiry ? cardExpiry.value.trim() : "";
      const cardCvvValue = cardCvv ? cardCvv.value.trim() : "";

      if (!/^\d{16}$/.test(cardNumberValue) || !cardNameValue || !/^\d{2}\/\d{2}$/.test(cardExpiryValue) || !/^\d{3}$/.test(cardCvvValue)) {
        if (paymentMessage) {
          paymentMessage.classList.add("error");
          paymentMessage.textContent = "Please enter valid card number, name, expiry (MM/YY), and CVV.";
        }
        return;
      }
    }

    if (paymentMessage) {
      const selected = document.querySelector('input[name="payment"]:checked');
      const method = selected ? selected.value : "selected method";
      paymentMessage.classList.add("success");
      paymentMessage.textContent = `Payment successful via ${method}. Your order has been placed.`;
    }
    if (successCelebration) {
      successCelebration.classList.add("show");
      successCelebration.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}

const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");
const submitLogin = document.getElementById("submitLogin");
const createAccountBtn = document.getElementById("createAccountBtn");
const openCreateTab = document.getElementById("openCreateTab");
const openLoginTab = document.getElementById("openLoginTab");
const createAccountBox = document.getElementById("createAccountBox");
const loginBox = document.getElementById("loginBox");
const createName = document.getElementById("createName");
const createPhone = document.getElementById("createPhone");
const createPassword = document.getElementById("createPassword");
const loginPhone = document.getElementById("loginPhone");
const loginPassword = document.getElementById("loginPassword");
const loginMessage = document.getElementById("loginMessage");

function showAuthTab(tab) {
  if (!openCreateTab || !openLoginTab || !createAccountBox || !loginBox) return;
  const createMode = tab === "create";
  openCreateTab.classList.toggle("active", createMode);
  openLoginTab.classList.toggle("active", !createMode);
  createAccountBox.classList.toggle("show", createMode);
  loginBox.classList.toggle("show", !createMode);
}

if (openCreateTab) {
  openCreateTab.addEventListener("click", () => showAuthTab("create"));
}

if (openLoginTab) {
  openLoginTab.addEventListener("click", () => showAuthTab("login"));
}

if (loginBtn && loginModal) {
  loginBtn.addEventListener("click", () => {
    loginModal.classList.add("show");
    showAuthTab("create");
    if (loginMessage) loginMessage.textContent = "Create account first to continue.";
  });
}

if (closeLogin && loginModal) {
  closeLogin.addEventListener("click", () => loginModal.classList.remove("show"));
}

if (submitLogin && loginModal) {
  submitLogin.addEventListener("click", () => {
    const savedAccount = localStorage.getItem("trendmartAccount");
    if (!savedAccount) {
      if (loginMessage) loginMessage.textContent = "Create account first, then login.";
      showAuthTab("create");
      return;
    }
    const phone = loginPhone ? loginPhone.value.trim() : "";
    const password = loginPassword ? loginPassword.value.trim() : "";
    if (!phone || !password) {
      if (loginMessage) loginMessage.textContent = "Please enter mobile number and password.";
      return;
    }
    const account = JSON.parse(savedAccount);
    if (phone !== account.phone || password !== account.password) {
      if (loginMessage) loginMessage.textContent = "Invalid login details. Use the account you created.";
      return;
    }
    if (loginMessage) loginMessage.textContent = "Login successful. Welcome back!";
    setTimeout(() => {
      loginModal.classList.remove("show");
      if (loginBtn) loginBtn.textContent = "My Account";
    }, 700);
  });
}

if (createAccountBtn) {
  createAccountBtn.addEventListener("click", () => {
    const name = createName ? createName.value.trim() : "";
    const phone = createPhone ? createPhone.value.trim() : "";
    const password = createPassword ? createPassword.value.trim() : "";

    if (!name || !phone || !password) {
      if (loginMessage) loginMessage.textContent = "Please fill all create account fields.";
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      if (loginMessage) loginMessage.textContent = "Enter a valid 10-digit mobile number.";
      return;
    }

    localStorage.setItem("trendmartAccount", JSON.stringify({ name, phone, password }));
    if (loginMessage) loginMessage.textContent = "Account created successfully. Please login now.";
    showAuthTab("login");
    if (loginPhone) loginPhone.value = phone;
  });
}
