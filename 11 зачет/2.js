const PRODUCT_ID = 1; 
const priceEl = document.getElementById("price");
const inputEl = document.getElementById("newPrice");
const btnEl = document.getElementById("save");
const msgEl = document.getElementById("msg");

async function updatePrice(price) {
  msgEl.textContent = "Сохранение...";
  btnEl.disabled = true; 

  try {
    const response = await fetch("https://dummyjson.com/products/" + PRODUCT_ID, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price }),
    });

    if (!response.ok) {
      throw new Error("Ошибка: " + response.status);
    }

    const product = await response.json();

    priceEl.textContent = product.price;
    msgEl.textContent = "Цена обновлена!";
  } catch (err) {
    msgEl.textContent = err.message;
  } finally {
    btnEl.disabled = false; 
  }
}

btnEl.addEventListener("click", function () {
  const val = Number(inputEl.value);
  if (!val || val < 0) {
    msgEl.textContent = "Введите корректную цену.";
    return;
  }
  updatePrice(val);
});