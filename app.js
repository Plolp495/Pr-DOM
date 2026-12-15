const library = new Library();

const state = {
    query: '',
    genre: '',
    sortKey: '',
    sortDir: 1,
};

const $historyList = $('#history-list');

const $addForm = $('#add-form');
const $addError = $('#add-error');

const $authEl = $('#auth');
const $loginSection = $('#login');
const $loginForm = $('#login-form');
const $loginError = $('#login-error');

const $form = $('#search-form');
const $qInput = $form.find('[name="q"]');
const $genreSelect = $form.find('[name="genre"]');
const $thead = $('#books thead');
const $tbody = $('#books tbody');
const $myList = $('#my-list');

function showMessage(text) {
    alert(text);
}

function act(fn) {
    try {
        fn();
        refresh();
    } catch (e) {
        showMessage(e.message);
    }
}

function renderAuth() {
    if (library.currentUser) {
        $authEl.html(`Здравствуйте, <b>${library.currentUser.name}</b>! <button id="logout-btn" type="button">Выйти</button>`);
    } else {
        $authEl.html(`Гость. <button id="login-btn" type="button">Войти</button>`);
    }
}

function createRow(book) {
    const $tr = $('<tr>', { 'data-id': book.id });

    const cells = [book.title, book.author, book.year, book.genre, book.rating].map(text =>
        $('<td>', { text: text })
    );

    const $btn = $('<button>', {
        type: 'button',
        text: book.available ? 'Взять' : 'Выдана'
    }).prop('disabled', !book.available);

    $tr.append(...cells, $('<td>').append($btn));
    return $tr;
}

function renderCatalog(list) {
    $tbody.empty().append(list.map(createRow));
}

function renderMyBooks() {
    if (!library.currentUser) {
        $myList.empty();
        $historyList.empty();
        return;
    }

    const activeLoans = library.getActiveLoans(library.currentUser.id);
    $myList.empty().append(activeLoans.map(loan => {
        const book = library.books.find(b => b.id === loan.bookId);
        const $li = $('<li>', {
            'data-loan-id': loan.id,
            text: `${book.title} — взята ${loan.takenAt} `
        });

        const $btn = $('<button>', {
            type: 'button',
            class: 'return-btn',
            text: 'Вернуть'
        });

        return $li.append($btn);
    }));

    const history = library.getHistory(library.currentUser.id);
    $historyList.empty().append(history.map(loan => {
        const book = library.books.find(b => b.id === loan.bookId);
        const $li = $('<li>', {
            'data-loan-id': loan.id,
            text: `${book.title} — возвращена ${loan.returnedAt} | Оценка: `
        });

        const $select = $('<select>', { class: 'rate-select' });
        $select.append($('<option>', { value: '', text: '—' }));

        [1, 2, 3, 4, 5].forEach(score => {
            const $opt = $('<option>', { value: score, text: score })
                .prop('selected', loan.rating === score);
            $select.append($opt);
        });

        return $li.append($select);
    }));
}

function refresh() {
    renderAuth();
    renderCatalog(library.find(state));
    renderMyBooks();
}

$authEl.on('click', '#login-btn', function () {
    $loginSection.toggleClass('hidden');
    $loginError.text('');
});

$authEl.on('click', '#logout-btn', function () {
    library.logout();
    refresh();
});

$loginForm.on('submit', function (e) {
    e.preventDefault();
    $loginError.text('');

    try {
        library.login(
            $loginForm.find('[name="login"]').val(),
            $loginForm.find('[name="password"]').val()
        );
        $loginForm[0].reset();
        $loginSection.addClass('hidden');
        refresh();
    } catch (e) {
        $loginError.text(e.message);
    }
});

$tbody.on('click', 'button', function () {
    const bookId = $(this).closest('tr').data('id');
    act(() => library.takeBook(bookId));
});

$thead.on('click', 'th[data-sort]', function () {
    const key = $(this).data('sort');
    if (state.sortKey === key) {
        state.sortDir *= -1;
    } else {
        state.sortKey = key;
        state.sortDir = 1;
    }

    refresh();
});

$form.on('submit', function (e) {
    e.preventDefault();
});

$qInput.on('input', function () {
    state.query = $(this).val();
    refresh();
});

$genreSelect.on('change', function () {
    state.genre = $(this).val();
    refresh();
});

$addForm.on('submit', function (e) {
    e.preventDefault();
    $addError.text('');

    try {
        library.addBook({
            title: $addForm.find('[name="title"]').val(),
            author: $addForm.find('[name="author"]').val(),
            year: $addForm.find('[name="year"]').val(),
            genre: $addForm.find('[name="genre"]').val(),
            available: $addForm.find('[name="available"]').prop('checked')
        });
        $addForm[0].reset();
        refresh();
    } catch (err) {
        $addError.text(err.message);
    }
});

$myList.on('click', '.return-btn', function () {
    const loanId = $(this).closest('li').data('loan-id');
    act(() => library.returnBook(loanId));
});

$historyList.on('change', '.rate-select', function () {
    const val = $(this).val();
    if (!val) return;

    const loanId = $(this).closest('li').data('loan-id');
    act(() => library.rateLoan(loanId, val));
});

$(window).on('resize', function () {
    console.log(window.innerWidth);
});

const prevTitle = document.title;
$(document).on('visibilitychange', function () {
    document.title = document.hidden ? 'Вернись' : prevTitle;
});

async function init() {
    try {
        await library.load();
        refresh();
    } catch (e) {
        showMessage(`Не удалось загрузить данные: ${e.message}`);
    }
}

init();