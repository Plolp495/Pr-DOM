// 3.1
const tbody = document.querySelector('table tbody');
const lastRow = tbody.lastElementChild;
tbody.prepend(lastRow);

const tBody = document.querySelector('table tbody tr');
const rows = [...tBody.querySelectorAll('tr')];
rows.sort((rowA, rowB) => {
    const textA = rowA.querySelector('td.title').textContent;
    const textB = rowB.querySelector('td.title').textContent;
    return textA.localeCompare(textB, "ru");
})
tBody.append(...rows);

const template = document.querySelector('template');
const temClone = template.content.cloneNode(true);

temClone.querySelector('.class-1').textContent = '1';
temClone.querySelector('.class-2').textContent = '2';

document.querySelector('table tbody').append(temClone);

// 3.2
const button = document.querySelector('button');
const section = document.querySelector('#login');

button.addEventListener('click', () => {
    section.classList.toggle('hidden')
});

document.addEventListener('keydown', () => {
    section.classList.add('hidden')
});

const h1 = document.querySelector('h1');
function firstClick() { console.log('первый клик.') };
function secondClick() { console.log('второй клик.') };

h1.addEventListener('click', firstClick );
h1.addEventListener('click', () => {
    secondClick();
    h1.removeEventListener('click', firstClick);
});

document.addEventListener('click', (event) => {
    console.log(
        event.type,
        event.target.tagName,
        event.clientX,
        event.clientY
    );
});