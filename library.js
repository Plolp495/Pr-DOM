// 3.3
class Library {
    constructor({ books, users, loans }) {
        this.books = books;
        this.users = users;
        this.loans = loans;
        this.currentUser = null;
    }

    find({ query = '', genre = '', sortKey = '', sortDir = 1 } = {}) {
        const q = query.toLowerCase()
        const filtered = this.books.filter(book => {
            const byGenre = !genre || book.genre === genre;
            const byQery = !q || book.title.toLowerCase().includes(q) || book.author.toLowerCase().includes(q);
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

    // 3.5
    takeBook(bookId) {
        if (!this.currentUser) throw new Error('Войдите, чтобы взять книгу');

        const book = this.books.find(b => b.id === bookId);
        if (!book) throw new Error('Книга не найдена');
        if (!book.available) throw new Error('Книга уже выдана');

        const maxId = this.loans.reduce((max, l) => Math.max(max, l.id), 0);
        const newLoan = {
            id: maxId + 1,
            bookId: book.id,
            userId: this.currentUser.id,
            takenAt: new Date().toISOString().slice(0, 10),
            returnedAt: null,
            rating: null
        };

        this.loans.push(newLoan);
        book.available = false;
        return newLoan;
    }

    getActiveLoans(userId) {
        return this.loans.filter(l => l.userId === userId && l.returnedAt === null);
    }
}



// console.log(library.find().length);
// console.log(library.find({ query: 'БУЛ' }).map(b => b.title));
// console.log(library.find({ genre: 'Повесть' }).length);
// console.log(library.find({ query: 'гипер', genre: 'Роман' }).length);
// console.log(library.find({ sortKey: 'title' }).map(b => b.title));
// console.log(library.find({ sortKey: 'year', sortDir: -1 })[0].title);
// console.log(library.books[0].title);
