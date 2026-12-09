
// Book Details Functionality

const bookDetails = document.getElementById("book-details");
const bookListing = document.getElementById("browse-books");

const detailImage = document.getElementById("detail-img");
const detailTitle = document.getElementById("detail-title");
const detailAuthor = document.getElementById("detail-author");
const detailCategory = document.getElementById("detail-category");
const detailPrice = document.getElementById("detail-price");
const detailDescription = document.getElementById("detail-description");

const backButton = document.getElementById("back-to-books");

const detailBookCards = document.querySelectorAll(".book-card");
// Display selected book details
detailBookCards.forEach(card => {

    const viewButton = card.querySelector("button");

    viewButton.addEventListener("click", function () {

        const image = card.querySelector("img");
        const title = card.querySelector("h3");
        const paragraphs = card.querySelectorAll("p");

        detailImage.src = image.src;
        detailImage.alt = image.alt;

        detailTitle.textContent = title.textContent;

        detailAuthor.textContent =
            paragraphs[0].textContent;

        detailCategory.textContent =
            paragraphs[1].textContent;

        detailDescription.textContent =
            paragraphs[2].textContent;

        detailPrice.textContent = "Price: Not available";

        bookListing.style.display = "none";
        bookDetails.style.display = "block";

        window.scrollTo(0, 0);
    });

});

// Back to Books
backButton.addEventListener("click", function () {

    bookDetails.style.display = "none";
    bookListing.style.display = "block";

    window.scrollTo(0, 0);

});
