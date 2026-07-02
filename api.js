
const API_URL = "http://localhost:8080/api/books";

export async function fetchBooks() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) 
        throw new Error("No internet Connection");
        const data = await response.json();
        return data; 
    } catch (error) {
        console.error("API is not working:", error);
        return []; 
    }
}
export async function addBookToAPI(bookData) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(bookData) 
        });

        if (!response.ok) throw new Error("Book add karne mein koi masla hua");

        const result = await response.json();
        return result;
    } catch (error) {
        console.error("POST request fail ho gayi:", error);
        return null;
    }
}
export async function deleteBookFromAPI(bookId) {
    try {
        const response = await fetch(`${API_URL}/${bookId}`, {
            method: 'DELETE' 
        });

        if (!response.ok) throw new Error("Error Occur to deleting");
        
        return true; 
    } catch (error) {
        console.error("Delete request fail:", error);
        return false;
    }
}
export async function UpdateBookFromAPI(bookId, bookData) {
    try {
        const response = await fetch(`${API_URL}/${bookId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookData) 
        });

        if (!response.ok) throw new Error("Error To Update Book");
        
        return true; 
    } catch (error) {
        console.error("Book not Updated", error);
        return false;
    }
}