const BookService = {

    getBooks: () => {
        return $.ajax({
            url: API_URL + 'books',
            method: 'GET'
        });
    },

    deleteBook: (id) => {
        return $.ajax({
            url: API_URL + 'books/' + id,
            method: 'DELETE'
        });
    }
};