let checkout = document.getElementById("checkout");
let form = document.getElementById("form");
let nameInput = document.getElementById("name");
let phoneInput = document.getElementById("phone");
let emailInput = document.getElementById("email");
let message = document.getElementById("message");

checkout.onclick = function () {
  document.getElementById("sale").scrollIntoView();
};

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
    message.textContent = "Thanks, " + name + "! Your 5% discount is on its way.";
    form.reset();
  }
};