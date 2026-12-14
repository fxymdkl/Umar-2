let burger = document.getElementById("burger");
let menu = document.getElementById("menu");
let cartCount = document.getElementById("cart-count");

burger.onclick = function () {
  menu.classList.toggle("open");
  burger.firstElementChild.classList.toggle("fa-bars");
  burger.firstElementChild.classList.toggle("fa-xmark");
};

function getCart() {
  let cart = localStorage.getItem("cart");
  if (cart) {
    return JSON.parse(cart);
  } else {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  showCartCount();
}

function addToCart(id, count) {
  let cart = getCart();
  let found = false;

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].count = cart[i].count + count;
      found = true;
    }
  }

  if (found == false) {
    cart.push({ id: id, count: count });
  }

  saveCart(cart);
}

function showCartCount() {
  let cart = getCart();
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    total = total + cart[i].count;
  }

  cartCount.textContent = total;

  if (total > 0) {
    cartCount.style.display = "flex";
  } else {
    cartCount.style.display = "none";
  }
}

function findProduct(id) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id == id) {
      return products[i];
    }
  }
  return null;
}

showCartCount();