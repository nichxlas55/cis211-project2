// Root & Bloom Plant Co. — Student-written JavaScript features
// Feature 1: Plant category filter (products.html)
// Feature 2: Sample bundle price estimator (products.html)

const categoryFilter = document.getElementById("category-filter");
const productCards = document.querySelectorAll(".product-card");
const filterStatus = document.getElementById("filter-status");

function filterProducts() {
  const selected = categoryFilter.value;
  let visibleCount = 0;

  productCards.forEach((card) => {
    const category = card.dataset.category;
    const isMatch = selected === "all" || category === selected;
    card.hidden = !isMatch;
    if (isMatch) {
      visibleCount += 1;
    }
  });

  if (visibleCount === 0) {
    filterStatus.textContent =
      "No offerings match that category right now. Choose another filter to view available plants and kits.";
  } else if (selected === "all") {
    filterStatus.textContent = `Showing all ${visibleCount} offerings.`;
  } else {
    filterStatus.textContent = `Showing ${visibleCount} matching offering${visibleCount === 1 ? "" : "s"}.`;
  }
}

if (categoryFilter && filterStatus) {
  categoryFilter.addEventListener("change", filterProducts);
}

const estimatorForm = document.getElementById("estimator-form");
const estimatorItem = document.getElementById("estimator-item");
const estimatorQty = document.getElementById("estimator-qty");
const estimatorResult = document.getElementById("estimator-result");

function calculateEstimate(event) {
  event.preventDefault();

  const unitPrice = Number(estimatorItem.value);
  const quantity = Number(estimatorQty.value);

  if (!estimatorItem.value || Number.isNaN(unitPrice) || unitPrice <= 0) {
    estimatorResult.textContent = "Please choose a plant or care kit before calculating.";
    return;
  }

  if (estimatorQty.value.trim() === "" || Number.isNaN(quantity) || quantity <= 0 || !Number.isInteger(quantity)) {
    estimatorResult.textContent = "Please enter a valid whole-number quantity of 1 or more.";
    return;
  }

  const total = (unitPrice * quantity).toFixed(2);
  const itemName = estimatorItem.options[estimatorItem.selectedIndex].text.split(" (")[0];

  estimatorResult.textContent = `Fictional sample estimate: ${quantity} × ${itemName} = $${total}. This is not a real quote or order.`;
}

if (estimatorForm && estimatorItem && estimatorQty && estimatorResult) {
  estimatorForm.addEventListener("submit", calculateEstimate);
}
