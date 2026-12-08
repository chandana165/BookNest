const categoryFilter = document.getElementById("category-filter");
// Get all book cards
const allBookCards = document.querySelectorAll(".book-card");
// Listen for category selection
categoryFilter.addEventListener("change", function() {
    const selectedCategory = categoryFilter.value;
    allBookCards.forEach(function(card) {
        const bookCategory = card.dataset.category;
        if (selectedCategory === "all" || bookCategory === selectedCategory) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });

});
