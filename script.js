const PRODUCTS = [
  // Men's Collection (10 items)
  { id: "m1", category: "men", name: "Oversized Graphic Hoodie", price: 2400, image: "images/men1.jpg" },
  { id: "m2", category: "men", name: "Classic Cotton T-Shirt", price: 1100, image: "images/men2.jpg" },
  { id: "m3", category: "men", name: "Baggy Tracksuit / Tuta Set", price: 3500, image: "images/men3.jpg" },
  { id: "m4", category: "men", name: "Baggy Vintage Jeans", price: 2800, image: "images/men4.jpg" },
  { id: "m5", category: "men", name: "Old School Varsity Jacket", price: 3800, image: "images/men5.jpg" },
  { id: "m6", category: "men", name: "Multi-Pocket Cargo Pants", price: 2600, image: "images/men6.jpg" },
  { id: "m7", category: "men", name: "Slim Fit Polo Shirt", price: 1450, image: "images/men7.jpg" },
  { id: "m8", category: "men", name: "Retro Windbreaker Jacket", price: 3100, image: "images/men8.jpg" },
  { id: "m9", category: "men", name: "Classic Denim Jacket", price: 3200, image: "images/men9.jpg" },
  { id: "m10", category: "men", name: "Heavyweight Sweatshirt", price: 2100, image: "images/men10.jpg" },

  // Women's Collection (10 items)
  { id: "w1", category: "women", name: "Modern Modest Abaya", price: 3200, image: "images/women1.jpg" },
  { id: "w2", category: "women", name: "Flowy Maxi Dress", price: 2850, image: "images/women2.jpg" },
  { id: "w3", category: "women", name: "Crop Top & Skirt Set", price: 2400, image: "images/women3.jpg" },
  { id: "w4", category: "women", name: "Wide-Leg Palazzo Trousers", price: 2150, image: "images/women4.jpg" },
  { id: "w5", category: "women", name: "Classic Denim Jeans", price: 2500, image: "images/women5.jpg" },
  { id: "w6", category: "women", name: "Tailored Blazer & Trouser Set", price: 3900, image: "images/women6.jpg" },
  { id: "w7", category: "women", name: "Knit Cardigan", price: 1850, image: "images/women7.jpg" },
  { id: "w8", category: "women", name: "Satin / Silk Blouse", price: 1950, image: "images/women8.jpg" },
  { id: "w9", category: "women", name: "Casual Jumpsuit", price: 2750, image: "images/women9.jpg" },
  { id: "w10", category: "women", name: "Cozy Hoodie & Jogger Set", price: 3100, image: "images/women10.jpg" },

  // Kids' Collection (10 items)
  { id: "k1", category: "kids", name: "Kids Cozy Hoodie", price: 1650, image: "images/kids2.jpg" },
  { id: "k2", category: "kids", name: "Kids Graphic T-Shirt & Shorts", price: 1400, image: "images/kids2.jpg" },
  { id: "k3", category: "kids", name: "Kids Tracksuit / Tuta Set", price: 2100, image: "images/kids3.jpg" },
  { id: "k4", category: "kids", name: "Kids Stretch Denim Jeans", price: 1750, image: "images/kids4.jpg" },
  { id: "k5", category: "kids", name: "Kids Party / Occasion Outfit", price: 2350, image: "images/kids5.jpg" },
  { id: "k6", category: "kids", name: "Kids Knit Cardigan", price: 1550, image: "images/kids6.jpg" },
  { id: "k7", category: "kids", name: "Kids Casual Button Shirt", price: 1350, image: "images/kids7.jpg" },
  { id: "k8", category: "kids", name: "Kids Joggers & Tee Set", price: 1850, image: "images/kids8.jpg" },
  { id: "k9", category: "kids", name: "Kids Lightweight Jacket", price: 2200, image: "images/kids9.jpg" },
  { id: "k10", category: "kids", name: "Kids Comfy Lounge Set", price: 1500, image: "images/kids10.jpg" },

  // Shoes & Accessories (Starter items)
  { id: "s1", category: "shoes", name: "Nike Air Force Sneakers", price: 4200, image: "images/shoes1.jpg" },
  { id: "s2", category: "shoes", name: "Air Jordan High Sneakers", price: 4800, image: "images/shoes2.jpg" }
];

const CATEGORY_LABELS = {
  all: "All Fashion Collections",
  men: "Men's Collection",
  women: "Women's Collection",
  kids: "Kids' Collection",
  shoes: "Shoes & Accessories"
};

function filterCategory(cat) {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.cat === cat);
  });

  const titleEl = document.getElementById("collectionTitle");
  if (titleEl) {
    titleEl.textContent = CATEGORY_LABELS[cat] || "BEKA FASHION Collection";
  }

  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  const list = cat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);
  grid.innerHTML = list
    .map(
      (item) => `
      <div class="product-card">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='images/boutique.jpg'" />
        <div class="product-info">
          <span class="product-cat-tag">${item.category}</span>
          <h3 class="product-name">${item.name}</h3>
          <div class="product-price">${item.price.toLocaleString()} ETB</div>
        </div>
        <button class="select-order-btn" onclick="selectForOrder('${item.id}')">
          Order Now &rarr;
        </button>
      </div>
    `
    )
    .join("");
}

function selectForOrder(id) {
  const selected = PRODUCTS.find((p) => p.id === id);
  if (selected) {
    localStorage.setItem("bekaSelectedItem", JSON.stringify(selected));
    window.location.href = "order.html";
  }
}

const DELIVERY_FEE = 150;
let selectedItem = {
  id: "m1",
  name: "Oversized Graphic Hoodie",
  price: 2400,
  image: "images/men1.jpg"
};
let uploadedReceiptDataUrl = "";

function initOrderPage() {
  const qtyInput = document.getElementById("qtyInput");
  if (!qtyInput) return;

  const saved = localStorage.getItem("bekaSelectedItem");
  if (saved) {
    try {
      selectedItem = JSON.parse(saved);
    } catch (e) {}
  }

  document.getElementById("itemImg").src = selectedItem.image;
  document.getElementById("itemName").textContent = selectedItem.name;
  document.getElementById("itemUnitPrice").textContent =
    selectedItem.price.toLocaleString() + " ETB";

  recalculateTotal();
}

function recalculateTotal() {
  const qtyEl = document.getElementById("qtyInput");
  if (!qtyEl) return { qty: 1, subtotal: selectedItem.price, total: selectedItem.price + DELIVERY_FEE };

  const qty = Math.max(1, parseInt(qtyEl.value, 10) || 1);
  const subtotal = selectedItem.price * qty;
  const total = subtotal + DELIVERY_FEE;

  document.getElementById("subtotalText").textContent = subtotal.toLocaleString() + " ETB";
  document.getElementById("deliveryText").textContent = DELIVERY_FEE.toLocaleString() + " ETB";
  document.getElementById("totalText").textContent = total.toLocaleString() + " ETB";
  return { qty, subtotal, total };
}

function togglePaymentDetails() {
  const method = document.getElementById("paymentMethod").value;
  document.getElementById("bankDetailsBox").style.display = method === "bank" ? "block" : "none";
  document.getElementById("telebirrDetailsBox").style.display = method === "telebirr" ? "block" : "none";
}

function previewReceipt(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    uploadedReceiptDataUrl = e.target.result;
    const preview = document.getElementById("receiptPreview");
    preview.src = uploadedReceiptDataUrl;
    preview.style.display = "block";
  };
  reader.readAsDataURL(file);
}

function submitOrder(event) {
  event.preventDefault();
  if (!uploadedReceiptDataUrl) {
    alert("Please upload your payment receipt screenshot first.");
    return;
  }

  const { qty, total } = recalculateTotal();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("deliveryAddress").value.trim();
  const size = document.getElementById("sizeSelect").value;
  const method =
    document.getElementById("paymentMethod").value === "bank"
      ? "Bank Transfer"
      : "Telebirr";
  const orderId = "BF-" + Math.floor(100000 + Math.random() * 900000);

  document.getElementById("confirmationDetails").innerHTML = `
    <strong>Order ID:</strong> ${orderId}<br />
    <strong>Customer:</strong> ${name} (${phone})<br />
    <strong>Delivery Address:</strong> ${address}<br />
    <strong>Item:</strong> ${selectedItem.name} (Size: ${size}, Qty: ${qty})<br />
    <strong>Payment Method:</strong> ${method}<br />
    <strong>Total Paid:</strong> ${total.toLocaleString()} ETB
  `;

  document.getElementById("confirmedReceiptImg").src = uploadedReceiptDataUrl;
  const card = document.getElementById("confirmationCard");
  card.style.display = "block";
  card.scrollIntoView({ behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("productsGrid")) {
    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get("cat") || "all";
    filterCategory(initialCat);
  }
  initOrderPage();
});