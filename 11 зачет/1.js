const input = document.getElementById("search");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");

function debounce(fn, delay = 500) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

async function searchUsers(query) {
  statusEl.textContent = "Поиск...";
  resultsEl.textContent = "";

  try {
    const response = await fetch(
      "https://api.github.com/search/users?q=" + encodeURIComponent(query)
    );

    if (response.status === 403) {
      statusEl.textContent = "Превышен лимит запросов к GitHub. Подождите и повторите.";
      return;
    }

    if (!response.ok) {
      throw new Error("Ошибка запроса: " + response.status);
    }

    const data = await response.json();
    const users = data.items || [];

    if (users.length === 0) {
      statusEl.textContent = "Ничего не найдено.";
      return;
    }

    statusEl.textContent = "Найдено: " + users.length;
    users.slice(0, 10).forEach((u) => {
      const div = document.createElement("div");
      div.textContent = u.login;
      resultsEl.appendChild(div);
    });
  } catch (err) {
    statusEl.textContent = err.message;
  }
}

const onInput = debounce(function () {
  const q = input.value.trim();
  if (!q) {
    statusEl.textContent = "";
    resultsEl.textContent = "";
    return;
  }
  searchUsers(q);
}, 500);

input.addEventListener("input", onInput);