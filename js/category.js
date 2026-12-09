
(function () {
    const categoryFilter = document.getElementById("category-filter");
    const searchInput = document.getElementById("search-input");
    const searchForm = document.getElementById("search-form");
    const noResults = document.getElementById("no-results");
    const bookContainer = document.querySelector(
        "#browse-books .book-container"
    );

    if (
        !categoryFilter ||
        !searchInput ||
        !searchForm ||
        !noResults ||
        !bookContainer
    ) {
        return;
    }

    function filterBooks() {
        const selectedCategory = categoryFilter.value;
        const searchText = searchInput.value.toLowerCase().trim();

        const allBookCards = bookContainer.querySelectorAll(".book-card");

        let foundBooks = 0;

        allBookCards.forEach(function (card) {
            const bookCategory = card.dataset.category;
            const bookDetails = card.textContent.toLowerCase();

            const matchesCategory =
                selectedCategory === "all" ||
                bookCategory === selectedCategory;

            const matchesSearch = bookDetails.includes(searchText);

            if (matchesCategory && matchesSearch) {
                card.style.display = "";
                foundBooks++;
            } else {
                card.style.display = "none";
            }
        });

        noResults.hidden = foundBooks > 0;
    }

    categoryFilter.addEventListener("change", filterBooks);

    searchInput.addEventListener("input", filterBooks);

    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        filterBooks();
    });

    // Reapply filters whenever TypeScript updates the book list
    document.addEventListener("books-updated", filterBooks);

})();
