let page = document.body.id;
let title = document.getElementById("title");
let list = document.getElementById("list");
let priceFrom = document.getElementById("from");
let priceTo = document.getElementById("to");
let discountBox = document.getElementById("discount");
let sortSelect = document.getElementById("sort");

let params = new URLSearchParams(location.search);
let category = params.get("category");

if (page == "category") {
  if (categoryNames[category]) {
    title.textContent = categoryNames[category];
  } else {
    location.href = "404.html";
  }
}

function getProducts() {
  let result = [];
  let from = priceFrom.value;
  let to = priceTo.value;

  for (let i = 0; i < products.length; i++) {
    let product = products[i];

    if (page == "category" && product.category != category) {
      continue;
    }
    if (page == "sales" && !product.oldPrice) {
      continue;
    }
    if (discountBox && discountBox.checked && !product.oldPrice) {
      continue;
    }
    if (from != "" && product.price < Number(from)) {
      continue;
    }
    if (to != "" && product.price > Number(to)) {
      continue;
    }

    result.push(product);
  }

  if (sortSelect.value == "low") {
    result.sort(function (a, b) {
      return a.price - b.price;
    });
  }
  if (sortSelect.value == "high") {
    result.sort(function (a, b) {
      return b.price - a.price;
    });
  }

  return result;
}

function showProducts() {
  let items = getProducts();
  list.innerHTML = "";

  if (items.length == 0) {
    list.innerHTML = "<p class='empty'>No products found</p>";
    return;
  }

  for (let i = 0; i < items.length; i++) {
    let product = items[i];
    let badge = "";
    let old = "";

    if (product.oldPrice) {
      badge = "<span>-" + product.discount + "%</span>";
      old = "<del>$" + product.oldPrice + "</del>";
    }

    list.innerHTML += `
      <div class="card-1">
        <div class="card-img">
          <a href="product.html?id=${product.id}"><img src="${product.image}" alt="${product.name}" /></a>
          ${badge}
          <button class="green-btn add-btn" onclick="addToCart(${product.id}, 1)">Add to cart</button>
        </div>
        <div class="card-info">
          <a href="product.html?id=${product.id}"><p>${product.name}</p></a>
          <h2>$${product.price} ${old}</h2>
        </div>
      </div>
    `;
  }
}

priceFrom.oninput = showProducts;
priceTo.oninput = showProducts;
sortSelect.onchange = showProducts;

if (discountBox) {
  discountBox.onchange = showProducts;
}

showProducts();