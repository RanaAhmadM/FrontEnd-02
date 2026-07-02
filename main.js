import { fetchBooks, addBookToAPI, deleteBookFromAPI, UpdateBookFromAPI } from './api.js';
import { renderTable } from './render.js';

let allBooks = []; 

function handleEdit(bookId) {
    const book = allBooks.find(b => b.id == bookId);
    if (book) {
        document.getElementById('book-id').value = book.id;
        document.getElementById('book-title').value = book.title;
        document.getElementById('book-author').value = book.author;
        document.getElementById('book-isbn').value = book.isbn || '';
        document.getElementById('book-year').value = book.publicationYear || ''; 
        document.getElementById('book-price').value = book.price;
        document.getElementById('submit-btn').innerText = "Update Book";
    }
}

async function handleDelete(bookId) {
    if (confirm("Do you want to Delete this Book")) {
        const success = await deleteBookFromAPI(bookId);
        if (success) {
            alert("Book Deleted Successfully!!");
            refreshApp(); 
        } else {
            alert("Book Cannot Delete");
        }
    }
}

document.getElementById('book-form').addEventListener('submit', async (e) => {
    e.preventDefault(); 

    const existingId = document.getElementById('book-id').value;

    const bookData = {
        title: document.getElementById('book-title').value,
        author: document.getElementById('book-author').value,
        isbn: document.getElementById('book-isbn').value || null,
        publicationYear: parseInt(document.getElementById('book-year').value) || null,
        price: parseFloat(document.getElementById('book-price').value)
    };

    let result;

    if (existingId) {
        result = await UpdateBookFromAPI(existingId, bookData);
        if (result) {
            alert("Book Updated Successfully!");
        }
    } else {
        result = await addBookToAPI(bookData);
        if (result) {
            alert("Book Added Successfully!");
        }
    }
    
    if (result) {
        document.getElementById('book-form').reset();
        document.getElementById('book-id').value = "";
        document.getElementById('submit-btn').innerText = "Add Book";
        refreshApp();
    }
});

async function refreshApp() {
    allBooks = await fetchBooks(); 
    renderTable(allBooks, handleEdit, handleDelete); 
}

refreshApp();