document.addEventListener("DOMContentLoaded", function () {
  const categorySelect = document.getElementById("categorySelect");
  const cardsContainer = document.getElementById("catalogCards");
  const sortLinks = document.querySelectorAll("[data-sort]");
  const feedbackForm = document.getElementById("feedbackForm");
  const formStatus = document.getElementById("formStatus");

  if (!cardsContainer) return;

  const initialCards = Array.from(cardsContainer.children);

  function applyFilter() {
    if (!categorySelect) return;
    const selected = categorySelect.value;

    Array.from(cardsContainer.children).forEach(function (card) {
      const matches = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("d-none", !matches);
    });
  }

  function applySort(mode) {
    const cards = Array.from(cardsContainer.children);

    if (mode === "default") {
      initialCards.forEach(function (card) {
        cardsContainer.appendChild(card);
      });
      applyFilter();
      return;
    }

    cards.sort(function (a, b) {
      const priceA = Number(a.dataset.price || 0);
      const priceB = Number(b.dataset.price || 0);
      return mode === "price-asc" ? priceA - priceB : priceB - priceA;
    });

    cards.forEach(function (card) {
      cardsContainer.appendChild(card);
    });
    applyFilter();
  }

  if (categorySelect) {
    categorySelect.addEventListener("change", applyFilter);
  }

  sortLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      applySort(this.dataset.sort);
    });
  });

  if (feedbackForm && formStatus) {
    feedbackForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const nameInput = document.getElementById("clientName");
      const name = nameInput ? nameInput.value.trim() : "";

      formStatus.textContent = "Дякуємо" + (name ? ", " + name : "") + "! Запит прийнято.";
      formStatus.classList.remove("d-none");
      feedbackForm.reset();
    });
  }
});