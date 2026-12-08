// 5.3
class Library {
    constructor(books = [], users = []) {
        this.books = books;
        this.users = users;
        this.currentUserId = null;
    }

    save() {
        localStorage.setItem('library', JSON.stringify({
            books: this.books,
            users: this.users,
            currentUserId: this.currentUserId
        }));
    }
    // 5.4
    async load() {
        const saved = localStorage.getItem('library');
        
        if (saved) {
            const data = JSON.parse(saved);
            this.books = data.books;
            this.users = data.users;
            this.currentUserId = data.currentUserId;
        } else {
            const res = await fetch('./seed.json');
            const data = await res.json();
            this.books = data.books;
            this.users = data.users;
        }
    }

    login(userId) {
        this.currentUserId = userId;
        this.save();
    }

    logout() {
        this.currentUserId = null;
        this.save();
    } 

    addBook() {
        this.save();
    }

    takeBook() {
        this.save();
    }

    returnBook() {
        this.save();
    }

    rateLoan() {
        this.save();
    }
}