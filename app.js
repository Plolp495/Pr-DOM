// 5.1

//2)
window.addEventListener('resize', () => console.log(window.innerWidth));

//3)
const DocumentTitle = document.querySelector('title').textContent;
document.addEventListener('visibilitychange', () => 
    document.title = document.hidden ? 'Вернись' : DocumentTitle
);

// 5.2


async function JsonRead() {
//1)
    const res = await fetch('./seed.json');
    const data = await res.json();

    console.log(res.status);
    console.log(res.ok);
    console.log('количество книг:', data.books.length);
    console.log(data.users.map(user => user.login));

//2)
    const not = await fetch('./nothing.json')
    console.log(not.status);
    console.log(not.ok);

//3)
    try {
        const link = await fetch('http://localhost:9/x.json');
        console.log(link.status);
    } catch(e) {
        console.log(e.name);
    }
}

JsonRead();

// 5.3
const library = new Library();

async function init() {
    try {
        await library.load();
        refresh()
    } catch(e) {
        console.log(`Не удалось загрузить данные: ${e.message}`)
    }
}

init();