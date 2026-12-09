
import type { Book } from "./types";

export const books: Book[] = [
    {
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "fiction",
        price: 299,
        image: "images/alchemist.jpg",
        description: "A beautiful journey about dreams, hope and purpose."
    },
    {
        title: "Wings of Fire",
        author: "A.P.J. Abdul Kalam",
        category: "biography",
        price: 350,
        image: "images/wings-of-fire.jpg",
        description: "An inspiring autobiography about the life and achievements of Dr. A.P.J. Abdul Kalam."
    },
    {
        title: "Atomic Habits",
        author: "James Clear",
        category: "self-help",
        price: 399,
        image: "images/atomic-habits.jpg",
        description: "A practical book about building good habits."
    },
    {
        title: "The Psychology of Money",
        author: "Morgan Housel",
        category: "self-help",
        price: 399,
        image: "images/psychology-of-money.jpg",
        description: "A book about understanding money, wealth and financial behaviour."
    }
];

// Get sorting element
const sortSelect = document.querySelector(
    "#sort-books"
) as HTMLSelectElement;

// Get book container
const bookContainer = document.querySelector(
    "#browse-books .book-container"
) as HTMLElement | null;

// Display books
function displayBooks(bookList: Book[]) {
    if (!bookContainer) return;

    bookContainer.innerHTML = bookList.map((book) => `
        <article class="book-card" data-category="${book.category}">
            <h3>${book.title}</h3>

            <img
                src="${book.image}"
                alt="${book.title} Book Cover"
            >

            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Category:</strong> ${book.category}</p>
            <p><strong>Price:</strong> ₹${book.price}</p>
            <p>${book.description}</p>

            <button
                type="button"
                class="view-details"
                data-title="${book.title}"
            >
                View Details
            </button>

            <button
                type="button"
                class="add-favourite"
                data-title="${book.title}"
            >
                Add to Favourites
            </button>
        </article>
    `).join("");

    // Notify category.js to reapply active filters
    document.dispatchEvent(new Event("books-updated"));
}

// Sorting functionality
sortSelect?.addEventListener("change", () => {
    const selectedSort = sortSelect.value;

    let sortedBooks = [...books];

    if (selectedSort === "price-low") {
        sortedBooks.sort((a, b) => a.price - b.price);
    }
    else if (selectedSort === "price-high") {
        sortedBooks.sort((a, b) => b.price - a.price);
    }
    else if (selectedSort === "title-az") {
        sortedBooks.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    }

    displayBooks(sortedBooks);
});

// Initial display
displayBooks(books);
