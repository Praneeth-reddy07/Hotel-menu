const menu = {
  "Starters": {
    "Veg Soup": 80,
    "Chicken Soup": 120,
    "Paneer Tikka": 150,
    "Chicken Tikka": 180
  },
  "Main Course": {
    "Veg Biryani": 180,
    "Chicken Biryani": 250,
    "Paneer Butter Masala": 200,
    "Butter Chicken": 280,
    "Roti (per piece)": 20,
    "Naan (per piece)": 25
  },
  "Chinese": {
    "Veg Fried Rice": 150,
    "Egg Fried Rice": 170,
    "Chicken Fried Rice": 200,
    "Veg Noodles": 160,
    "Chicken Noodles": 210
  },
  "Desserts": {
    "Gulab Jamun (2 pcs)": 60,
    "Ice Cream (per scoop)": 50,
    "Brownie with Ice Cream": 120
  },
  "Beverages": {
    "Tea": 25,
    "Coffee": 40,
    "Soft Drink": 50,
    "Fresh Lime Soda": 60,
    "Mineral Water": 20
  }
};

let total = 0;
const menuContainer = document.getElementById("menu");
const orderList = document.getElementById("order-list");
const totalSpan = document.getElementById("total");
const gstSpan = document.getElementById("gst");
const grandTotalSpan = document.getElementById("grand-total");

// Display Menu
for (let category in menu) {
  const categoryDiv = document.createElement("div");
  categoryDiv.classList.add("category");
  categoryDiv.innerHTML = `<h2>${category}</h2>`;

  for (let item in menu[category]) {
    const div = document.createElement("div");
    div.classList.add("item");
    div.innerHTML = `
      <span>${item} - ₹${menu[category][item]}</span>
      <button onclick="addItem('${item}', ${menu[category][item]})">Add</button>
    `;
    categoryDiv.appendChild(div);
  }

  menuContainer.appendChild(categoryDiv);
}

let cart = [];

function addItem(name, price) {
  cart.push({ name, price });
  renderCart();
}

function renderCart() {
  orderList.innerHTML = "";
  total = 0;

  cart.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    orderList.appendChild(li);
    total += item.price;
  });

  const gst = total * 0.05;
  const grandTotal = total + gst;

  totalSpan.textContent = total.toFixed(2);
  gstSpan.textContent = gst.toFixed(2);
  grandTotalSpan.textContent = grandTotal.toFixed(2);
}

document.getElementById("clear").addEventListener("click", () => {
  cart = [];
  renderCart();
});