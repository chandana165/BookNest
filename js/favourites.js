
// Favourites Functionality
const favouriteContainer = document.getElementById("favourite-container");
const emptyFavourites = document.getElementById("empty-favourites");
let favourites = JSON.parse(localStorage.getItem("favourites")) || [];
// Save favourites to localStorage
function saveFavourites() {
    localStorage.setItem("favourites", JSON.stringify(favourites));
}
// Display favourite books
function displayFavourites() {
    favouriteContainer.innerHTML = "";
    if (favourites.length === 0) {
        emptyFavourites.style.display = "block";
        return;
    }
    emptyFavourites.style.display = "none";
    favourites.forEach(book => {
        const card = document.createElement("article");
        card.className = "book-card";

        const title = document.createElement("h3");
        title.textContent = book.title;

        const image = document.createElement("img");
        image.src = book.image;
        image.alt = book.title + " Book Cover";

        const author = document.createElement("p");
        author.textContent = "Author: " + book.author;

        const category = document.createElement("p");
        category.textContent = "Category: " + book.category;

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove from Favourites";

        removeButton.addEventListener("click", function () {
            favourites = favourites.filter(item => item.title !== book.title);
            saveFavourites();
            displayFavourites();
        });

        card.append(title, image, author, category, removeButton);
        favouriteContainer.appendChild(card);
    });
}

// Add books to favourites
document.querySelectorAll(".book-card").forEach(card => {

    const buttons = card.querySelectorAll("button");
    const favouriteButton = buttons[1];

    favouriteButton.addEventListener("click", function () {

        const title = card.querySelector("h3").textContent;

        const alreadyAdded = favourites.some(book => book.title === title);

        if (alreadyAdded) {
            alert("This book is already in your favourites!");
            return;
        }

        const paragraphs = card.querySelectorAll("p");

        const book = {
            title: title,
            image: card.querySelector("img").getAttribute("src"),
            author: paragraphs[0].textContent.replace("Author:", "").trim(),
            category: card.dataset.category
        };

        favourites.push(book);

        saveFavourites();
        displayFavourites();

        alert("Book added to favourites!");
    });
});

// Load saved favourites
displayFavourites();
