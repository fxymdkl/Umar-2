let params = new URLSearchParams(location.search);
let id = Number(params.get("id"));
let product = findProduct(id);

let productImg = document.getElementById("product-img");
let productName = document.getElementById("product-name");
let productPrice = document.getElementById("product-price");
let productOld = document.getElementById("product-old");
let productBadge = document.getElementById("product-badge");
let description = document.getElementById("description");
let readMore = document.getElementById("read-more");
let countInput = document.getElementById("count");
let minus = document.getElementById("minus");
let plus = document.getElementById("plus");
let addBtn = document.getElementById("add-btn");
let count = 1;

if (product == null) {
  location.href = "404.html";
} else {
  document.title = product.name;
  productImg.src = product.image;
  productImg.alt = product.name;
  productName.textContent = product.name;
  productPrice.textContent = "$" + product.price;
  description.textContent = product.description;

  if (product.oldPrice) {
    productOld.textContent = "$" + product.oldPrice;
    productBadge.textContent = "-" + product.discount + "%";
  } else {
    productOld.style.display = "none";
    productBadge.style.display = "none";
  }
}

minus.onclick = function () {
  if (count > 1) {
    count = count - 1;
    countInput.value = count;
  }
};

plus.onclick = function () {
  count = count + 1;
  countInput.value = count;
};

addBtn.onclick = function () {
  addToCart(product.id, count);
  addBtn.textContent = "Added!";
  setTimeout(function () {
    addBtn.textContent = "Add to cart";
  }, 1000);
};

readMore.onclick = function () {
  if (description.classList.contains("short")) {
    description.classList.remove("short");
    readMore.textContent = "Show less";
  } else {
    description.classList.add("short");
    readMore.textContent = "Read more";
  }
};