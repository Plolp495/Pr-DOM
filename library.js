class Library {
    constructor({ books = [], users = [], loans = [] } = {}) {
        this.books = books;
        this.users = users;
        this.loans = loans;
        this.currentUser = null;
    }

    async load() {
        const saved = localStorage.getItem('library');
        if (saved) {
            const data = JSON.parse(saved);
            this.books = data.books || [];
            this.users = data.users || [];
            this.loans = data.loans || [];
            this.currentUser = this.users.find(u => u.id === data.currentUserId) || null;
            return;
        }

        const res = await fetch('./seed.json');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        this.books = data.books || [];
        this.users = data.users || [];
        this.loans = data.loans || [];
        this.currentUser = null;
    }

    save() {
        localStorage.setItem('library', JSON.stringify({
            books: this.books,
            users: this.users,
            loans: this.loans,
            currentUserId: this.currentUser ? this.currentUser.id : null
        }));
    }

    find({ query = '', genre = '', sortKey = '', sortDir = 1 } = {}) {
        const q = query.toLowerCase();
        const filtered = this.books.filter(book => {
            const byGenre = !genre || book.genre === genre;
            const byQuery = !q || book.title.toLowerCase().includes(q) || book.author.toLowerCase().includes(q);
            return byGenre && byQuery;
        });

        if (!sortKey) return filtered;

        return [...filtered].sort((a, b) => {
            if (typeof a[sortKey] === 'string') {
                return a[sortKey].localeCompare(b[sortKey], "ru") * sortDir;
            }
            return (a[sortKey] - b[sortKey]) * sortDir;
        });
    }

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
        this.save();
        return newLoan;
    }

    getActiveLoans(userId) {
        return this.loans.filter(l => l.userId === userId && l.returnedAt === null);
    }

    login(login, password) {
        const user = this.users.find(u => u.login === login && u.password === password);
        if (!user) throw new Error('Неверный логин или пароль');
        this.currentUser = user;
        this.save();
        return user;
    }

    logout() {
        this.currentUser = null;
        this.save();
    }

    addBook(data) {
        const title = String(data.title || '').trim();
        const author = String(data.author || '').trim();
        const year = Number(data.year);
        const genre = String(data.genre || '');
        const genres = ['Роман', 'Фантастика', 'Повесть'];

        if (title.length < 2) throw new Error('Название должно быть не короче 2 символов');
        if (!author) throw new Error('Укажите автора');
        if (!Number.isInteger(year) || year < 1450 || year > 2026) throw new Error('Год должен быть целым числом от 1450 до 2026');
        if (!genres.includes(genre)) throw new Error('Выберите жанр из списка');

        const maxId = this.books.reduce((max, b) => Math.max(max, b.id), 0);
        const newBook = {
            id: maxId + 1,
            title,
            author,
            year,
            genre,
            rating: 0,
            available: Boolean(data.available)
        };

        this.books.push(newBook);
        this.save();
        return newBook;
    }

    getHistory(userId) {
        return this.loans.filter(l => l.userId === userId && l.returnedAt !== null);
    }

    returnBook(loanId) {
        if (!this.currentUser) throw new Error('Войдите, чтобы вернуть книгу');

        const loan = this.loans.find(l => l.id === loanId);
        if (!loan) throw new Error('Запись о выдаче не найдена');
        if (loan.userId !== this.currentUser.id) throw new Error('Это не ваша книга');
        if (loan.returnedAt !== null) throw new Error('Книга уже возвращена');

        loan.returnedAt = new Date().toISOString().slice(0, 10);
        const book = this.books.find(b => b.id === loan.bookId);
        if (book) book.available = true;

        this.save();
        return loan;
    }

    rateLoan(loanId, rating) {
        if (!this.currentUser) throw new Error('Войдите, чтобы оценить книгу');

        const loan = this.loans.find(l => l.id === loanId);
        if (!loan || loan.userId !== this.currentUser.id) throw new Error('Выдача не найдена');
        if (loan.returnedAt === null) throw new Error('Сначала верните книгу');

        const num = Number(rating);
        if (!Number.isInteger(num) || num < 1 || num > 5) throw new Error('Оценка должна быть от 1 до 5');

        loan.rating = num;
        this.save();
        return loan;
    }
}