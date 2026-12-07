const library = new Library({ books, users, loans });
library.currentUser = users[0];

const state = {
    query: '',
    genre: '',
    sortKey: '',
    sortDir: 1,
};

const form = document.querySelector('#search-form');
const qInput = form.querySelector('[name="q"]');
const genreSelect = form.querySelector('[name="genre"]');
const headerSort = document.querySelectorAll('th[data-sort]');
const tbody = document.querySelector('#books tbody');
const myList = document.querySelector('#my-list');

function createRow(book) {
    const tr = document.createElement('tr');
    const cells = [book.title, book.author, book.year, book.genre, book.rating].map(text => {
        const td = document.createElement('td');
        td.textContent = text;
        return td;
    });

    const actionTd = document.createElement('td');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = book.available ? 'Взять' : 'Выдана';
    btn.disabled = !book.available;
    btn.addEventListener('click', () => take(book.id));
    actionTd.append(btn);

    tr.append(...cells, actionTd);
    return tr;
}

function renderCatalog(list) {
    tbody.replaceChildren(...list.map(createRow));
}

function renderMyBooks() {
    const activeLoans = library.getActiveLoans(library.currentUser.id);
    myList.replaceChildren(...activeLoans.map(loan => {
        const book = library.books.find(b => b.id === loan.bookId);
        const li = document.createElement('li');
        li.textContent = `${book.title} — взята ${loan.takenAt})`;
        return li;
    }));
}

function take(bookId) {
    try {
        library.takeBook(bookId);
        refresh();
    } catch (e) {
        alert(e.message);
    }
}

function refresh() {
    renderCatalog(library.find(state));
    renderMyBooks();
}

form.addEventListener('submit', e => {
    e.preventDefault();
});

qInput.addEventListener('input', e => {
    state.query = e.target.value;
    refresh();
});

genreSelect.addEventListener('change', e => {
    state.genre = e.target.value;
    refresh();
});

headerSort.forEach(th => {
    th.addEventListener('click', () => {
        const key = th.dataset.sort;

        if (state.sortKey === key) {
            state.sortDir *= -1;
        } else {
            state.sortKey = key;
            state.sortDir = 1;
        }

        refresh();
    });
});

refresh();