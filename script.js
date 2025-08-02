let total = 0;

function addToCart(productName, price) {
  const cartItems = document.getElementById("cart-items");

  const listItem = document.createElement("li");
  listItem.textContent = `${productName} - ₹${price}`;

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.onclick = function () {
    cartItems.removeChild(listItem);
    total -= price;
    document.getElementById("total-price").textContent = total;
  };

  listItem.appendChild(removeBtn);
  cartItems.appendChild(listItem);

  total += price;
  document.getElementById("total-price").textContent = total;
}

