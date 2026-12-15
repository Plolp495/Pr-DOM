// 2.1
{
//1)
    const h1 = document.querySelector('h1');
    h1.textContent = 'Библиотека колледжа';

//2)
    const year = document.getElementById('year');
    year.textContent = new Date().getFullYear();

//3)
    const hello = document.querySelector('#auth');
    hello.textContent = 'Здравствуйте, Анна!';
    hello.insertAdjacentHTML("beforeend", '<a href="#">Выйти</a>');

//4)
// 1.
    hello.textContent = 'Здравствуйте, <b>Анна</b>!';
    hello.insertAdjacentHTML('beforeend', '<a href="#">Выйти</a>');

// 2.
    hello.innerHTML = 'Здравствуйте, <b>Анна</b>!';
    hello.insertAdjacentHTML('beforeend', '<a href="#">Выйти</a>');
    // textContent не разбирает тег <b> и выводит его текстом, а innerHTML воспринимает строку как HTML-код
}


// 2.2
{
//1)
    const select = document.querySelectorAll('th[data-sort]');
    const values = [...select].map(header => header.dataset.sort);
    console.log(values);

//2)
    const btns = document.querySelectorAll('.take');
    btns.forEach(btn => {
        const value = btn.disabled ? 'Книга выдана' : 'Взять книгу';
        btn.setAttribute('title', value);
    });

//3)
    const sixthBook = document.querySelector('tr[data-id="6"]');
    sixthBook.dataset.available = true;
    const sixthBookBtn = sixthBook.querySelector('button');
    sixthBookBtn.disabled = false;
    sixthBookBtn.textContent = 'Взять';
}


// 2.3
{
//1)
    const rating = document.querySelectorAll('.rating');
    for (const cell of rating) {
        const cellToNum = Number(cell.textContent);
        if (cellToNum >= 4.5) {
            cell.closest('tr').classList.add('highlight');
        }
    }

//2)
    const form = document.querySelector('#login');
    form.classList.remove('hidden'); //показать
    form.classList.add('hidden'); //скрыть

//3)
    const firstRow = document.querySelector('#books tbody tr');
    console.log('Есть ли highlight:', firstRow.classList.contains('highlight'));
    console.log('Весь className:', firstRow.className);

//4)
    const unBooks = document.querySelectorAll('tr[data-available="false"]');
    unBooks.forEach(row => row.style.opacity = "0.5");
    unBooks.forEach(row => row.style.removeProperty("opacity"));
}


// 2.4
{
//1)
    const BookList = document.querySelector('#my-list');
    const GliItem = document.createElement('li');
    GliItem.textContent = 'Гиперион';
    BookList.append(GliItem);

//2)
    const WliItem = document.createElement('li');
    WliItem.textContent = 'Война и мир';
    BookList.prepend(WliItem);

//3)
    const DliItem = document.createElement('li');
    DliItem.textContent = 'Собачье сердце';
    BookList.firstElementChild.after(DliItem);

//4)
    BookList.lastElementChild.remove();

//5)
    const SliItem = document.createElement('li');
    SliItem.textContent = 'Солярис';
    DliItem.replaceWith(SliItem);

//6)
    const tbody = document.querySelector('tbody');
    const firstRow = tbody.querySelector('tr');
    const cloneRow = firstRow.cloneNode(true);

    cloneRow.dataset.id = "7";
    cloneRow.querySelector('td:first-child').textContent = 'Копия';
    tbody.append(cloneRow);

}


// 2.5

function createRow(book) {
    const row = document.createElement('tr');
    row.className = 'book';
    row.dataset.id = book.id;
    row.dataset.genre = book.genre;
    row.dataset.available = book.available;

    const titleCell = document.createElement('td');
    titleCell.className = 'title';
    titleCell.textContent = book.title;

    const authorCell = document.createElement('td');
    authorCell.className = 'author';
    authorCell.textContent = book.author;

    const yearCell = document.createElement('td');
    yearCell.className = 'year';
    yearCell.textContent = book.year;

    const genreCell = document.createElement('td');
    genreCell.className = 'genre';
    genreCell.textContent = book.genre;

    const ratingCell = document.createElement('td');
    ratingCell.className = 'rating';
    ratingCell.textContent = book.rating ?? '—';

    const buttonCell = document.createElement('td');
    const btn = document.createElement('button');
    btn.className = 'take';
    btn.type = 'button';
    btn.disabled = !book.available;
    btn.textContent = book.available ? 'Взять' : 'Выдана';
    buttonCell.append(btn);

    row.append(titleCell, authorCell, yearCell, genreCell, ratingCell, buttonCell);
    return row;
}

function renderCatalog(list) {
    const tbody = document.querySelector('#books tbody');
    tbody.innerHTML = '';
    const rows = list.map(book => createRow(book));
    tbody.append(...rows);
}

// 1. Весь каталог
renderCatalog(books);

// 2. Только доступные
renderCatalog(books.filter(b =>b.available));

// 3. Только жанр "Роман"
renderCatalog(books.filter(b =>b.genre === "Роман"));

// 4. сортировка по году по убыванию (копия массива!)
renderCatalog([...books].sort((a, b) => b.year - a.year));

// 5. Пустой массив
renderCatalog([])

// 6. книга с названием <i>Тест</i>
renderCatalog([{ title: "<i>Тест</i>", author: "Автор", year: 2026, genre: "Жанр", available: true }]);


// 2.6
function renderMyBooks(userId) {
    const myBooks = document.querySelector('#my-list');
    myBooks.innerHTML = '';
    const activeLoans = loans.filter(loan => loan.userId === userId && loan.returnedAt === null);

    activeLoans.forEach(loan => {
        const book = books.find(b => b.id === loan.bookId);
        const row = document.createElement('li');
        row.textContent = `${book.title} — взята ${loan.takenAt}`;
        myBooks.append(row);
    });
}

renderMyBooks(1) // userId(1)
renderMyBooks(2) // userId(2)
renderMyBooks(99) // userId(99)