// 1.1
{
//1)
    console.log(location.pathname.split('/').pop())
    console.log(navigator.language)
    console.log(location.href)
    console.log(window.innerWidth, window.innerHeight)
    console.log(navigator.onLine)

//2)
    const name = prompt('введите имя')
    console.log(name === null ? 'Аноним' : name)

//3)
    setTimeout(() => {
        location.hash = '#my'
        setTimeout(() => {
            location.hash = '#catalog'
        }, 3000)
    }, 3000)
}


// 1.2
{
//1)
    const nav = document.querySelector('nav')
    console.log(nav.childNodes.length)
    console.log(nav.children.length)

//2)
    const  myList = document.querySelector('#my-list')
    const my = document.querySelector('#my')
    const main = document.querySelector('main')

    function childInfo(el) {
        console.log(el.id || el.tagName, ':', 'childNodes:', el.childNodes.length, 'children:', el.children.length)
    }

    childInfo(myList)
    childInfo(my)
    childInfo(main)
    // childNodes возвращает все дочерние узлы, а children - возвращает только дочерние HTML-элементы.

//3)
    console.log(document.querySelector('#my-list').firstChild.nodeType)
    console.log(document.querySelector('#my-list').lastChild.nodeType)
}


// 1.3
{
    const table = document.getElementById("books");
    const tbody = table.tBodies[0];

    const thead = table.tHead;
    const theadRows = thead.rows[0];

    const cells = theadRows.cells;
    const cellArray = [...cells];

    const headers = cellArray.map(cell => cell.textContent)

//1)
    console.log('Названия колонок:', headers)

//2)
    const thirdAuthor = tbody.rows[2].cells[1].textContent;
    console.log('Автор третьей книги:', thirdAuthor);

//3)
    for (const row of tbody.rows) {
        const title = row.cells[0].textContent;
        const year = row.cells[2].textContent;
        console.log(`${title} — ${year}`);
    }

//4)
    const lastTitle = tbody.lastElementChild.cells[0].textContent;
    console.log('Название последней книги:', lastTitle);

//5)
    let currentRow = tbody.firstElementChild;

    while (currentRow) {
    console.log(currentRow.dataset.id);
    currentRow = currentRow.nextElementSibling;
    }
}


// 1.4
{
    const rows = [...document.querySelectorAll('#books tbody tr')];

    const titles = rows.map(row => row.cells[0].textContent);
    console.log('1. Все названия книг:', titles);

    const availableCount = rows.filter(row => row.cells[5].textContent === 'Взять').length;
    console.log('2. Количество доступных книг:', availableCount);

    const issuedTitles = rows.filter(row => row.cells[5].textContent === 'Выдана').map(row => row.cells[0].textContent);
    console.log('3. Названия выданных книг:', issuedTitles);

    const sciFiBooks = document.querySelectorAll('#books tbody tr[data-genre="Фантастика"]');
    console.log('4. Все книги жанра «Фантастика»:', sciFiBooks);

    const bulgakovBooks = rows.filter(row => row.cells[1].textContent.toLowerCase().includes('булгаков'));
    console.log('5. Книги Булгакова:', bulgakovBooks);

    const lastRow = document.querySelector('#books tbody tr:last-child');
    console.log('6. Последняя строка таблицы одним селектором:', lastRow);

    const evenRows = document.querySelectorAll('#books tbody tr:nth-child(even)');
    console.log('7. Чётные строки tbody:', evenRows);

    const sortableHeaders = document.querySelectorAll('#books th[data-sort]');
    console.log('8. Заголовки th, по которым можно сортировать:', sortableHeaders);

    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    console.log('9. Ссылки, ведущие на якорь:', anchorLinks);

    const requiredFields = document.querySelectorAll('#add-form [required]');
    console.log('10. Обязательные поля формы добавления:', requiredFields);
}


// 1.5
{
//1)
    const tbody = document.querySelector('#books tbody');
    tbody.innerHTML = '';
    console.log(document.getElementsByClassName('book').length === 0);
    
//2)
    // const books = document.getElementsByClassName('book');
    // while (books.length > 0) {
    //     books[0].remove();
    // }
    // console.log(document.getElementsByClassName('book').length === 0);
}
