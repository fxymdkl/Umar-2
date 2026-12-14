let cartList = document.getElementById("cart-list");
let cartBox = document.getElementById("cart-box");
let emptyBox = document.getElementById("empty-box");
let itemsText = document.getElementById("items");
let totalText = document.getElementById("total");
let form = document.getElementById("form");
let nameInput = document.getElementById("name");
let phoneInput = document.getElementById("phone");
let emailInput = document.getElementById("email");
let message = document.getElementById("message");
let orderBtn = document.getElementById("order-btn");
let popup = document.getElementById("popup");
let closeBtn = document.getElementById("close-btn");

function showCart() {
  let cart = getCart();

  if (cart.length == 0) {
    cartBox.style.display = "none";
    emptyBox.style.display = "block";
    return;
  }

  cartBox.style.display = "grid";
  emptyBox.style.display = "none";
  cartList.innerHTML = "";

  let total = 0;
  let items = 0;

  for (let i = 0; i < cart.length; i++) {
    let product = findProduct(cart[i].id);
    let count = cart[i].count;
    let old = "";

    total = total + product.price * count;
    items = items + count;

    if (product.oldPrice) {
      old = "<del>$" + product.oldPrice + "</del>";
    }

    cartList.innerHTML += `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}" />
        <div class="cart-name">
          <p>${product.name}</p>
          <div class="counter">
            <button onclick="changeCount(${product.id}, -1)">-</button>
            <input value="${count}" readonly />
            <button onclick="changeCount(${product.id}, 1)">+</button>
          </div>
        </div>
        <div class="cart-price">
          <h3>$${product.price}</h3>
          ${old}
        </div>
        <button class="remove" onclick="removeItem(${product.id})">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    `;
  }

  itemsText.textContent = items + " items";
  totalText.textContent = "$" + total.toFixed(2).replace(".", ",");
}

function changeCount(id, change) {
  let cart = getCart();

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].count = cart[i].count + change;
      if (cart[i].count < 1) {
        cart[i].count = 1;
      }
    }
  }

  saveCart(cart);
  showCart();
}

function removeItem(id) {
  let cart = getCart();
  let newCart = [];

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id != id) {
      newCart.push(cart[i]);
    }
  }

  saveCart(newCart);
  showCart();
}

form.onsubmit = function (event) {
  event.preventDefault();

  nameInput.classList.remove("error");
  phoneInput.classList.remove("error");
  emailInput.classList.remove("error");

  let name = nameInput.value.trim();
  let phone = phoneInput.value.trim();
  let email = emailInput.value.trim();

  if (name.length < 2) {
    nameInput.classList.add("error");
    message.textContent = "Please enter your name";
  } else if (phone.length < 9) {
    phoneInput.classList.add("error");
    message.textContent = "Please enter a valid phone number";
  } else if (!email.includes("@") || !email.includes(".")) {
    emailInput.classList.add("error");
    message.textContent = "Please enter a valid email";
  } else {
    message.textContent = "";
    saveCart([]);
    form.reset();
    orderBtn.textContent = "The Order is Placed";
    orderBtn.disabled = true;
    popup.classList.add("open");
  }
};

closeBtn.onclick = function () {
  popup.classList.remove("open");
  showCart();
};

showCart();