const tableBody = document.getElementById('books-table-body');

export function renderTable(booksArray, onEdit, onDelete) {
    if (!tableBody) return;
    const rowsHtml = booksArray.map(book => {
        return `
            <tr>
                <td>${book.id}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.isbn || 'N/A'}</td>
                <td>${book.publicationYear || 'N/A'}</td>
                <td>$${book.price ? Number(book.price).toFixed(2) : '0.00'}</td>
                <td>
                    <button class="edit-btn" data-id="${book.id}">✏️</button>
                    <button class="delete-btn" data-id="${book.id}">🗑️</button>
                </td>
            </tr>
        `;
    }).join('');

    tableBody.innerHTML = rowsHtml;
    tableBody.onclick = (event) => {
        const target = event.target; 
        const bookId = target.getAttribute('data-id');
        if (target.classList.contains('edit-btn')) {
            onEdit(bookId); 
        }
        if (target.classList.contains('delete-btn')) {
            onDelete(bookId);
        }
    };
}