class Library {
    constructor({ books, users, loans }) {
        this.books = books,
        this.users = users,
        this.loans = loans,
        this.currentUser = null
    }

    find({ query = '', genre = '', sortKey = '', sortDir = 1 } = {}) {
        const q = query.toLowerCase();
        const filtered = this.books.filter(book => {
            const byGenre = !genre || book.genre === genre;
            const byQery = q || book.title.includes(q) || book.author.includes(q);
            return  byGenre && byQery;
        });

        if (!sortKey) return filtered;

        return [...filtered].sort((a, b) => {
            if (typeof a[sortKey] === 'string') {
                return a[sortKey].localeCompare(b[sortKey], "ru") * sortDir;
            };
            return (a[sortKey] - b[sortKey]) * sortDir;
        });
    }
}



console.log(library.find().length);
console.log(library.find({ query: 'БУЛ' }).map(b => b.title));
console.log(library.find({ genre: 'Повесть' }).length);
console.log(library.find({ query: 'гипер', genre: 'Роман' }).length);
console.log(library.find({ sortKey: 'title' }).map(b => b.title));
console.log(library.find({ sortKey: 'year', sortDir: -1 })[0].title);
console.log(library.books[0].title);