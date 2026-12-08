const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const bookCards = document.querySelectorAll(".book-card");
const noResults = document.getElementById("no-results");
searchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    // Get the search text
    const searchText = searchInput.value.toLowerCase().trim();
    let foundBooks = 0;
    bookCards.forEach(function(card) {
        const bookDetails = card.textContent.toLowerCase();
        if (bookDetails.includes(searchText)) {
            card.style.display = "";
            foundBooks++;
        } else {
            card.style.display = "none";
        }

    });
    if (foundBooks === 0) {
        noResults.hidden = false;
    } else {
        noResults.hidden = true;
    }

});
searchInput.addEventListener("input", function() {

    if (searchInput.value.trim() === "") {

        bookCards.forEach(function(card) {
            card.style.display = "";
        });

        noResults.hidden = true;
    }

});