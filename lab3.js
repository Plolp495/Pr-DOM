// 3.1
{
//1)
    const tbody = document.querySelector('table tbody');
    const lastRow = tbody.lastElementChild;
    tbody.prepend(lastRow);

//2)
    const rows = [...tbody.querySelectorAll('tr')];
    rows.sort((rowA, rowB) => {
        const textA = rowA.querySelector('td.title').textContent;
        const textB = rowB.querySelector('td.title').textContent;
        return textA.localeCompare(textB, "ru");
    })
    tbody.append(...rows);

//3)
    const template = document.querySelector('template');
    const myList = document.querySelector('#my-list');

    const firstClone = template.content.cloneNode(true);
    firstClone.querySelector('li').textContent = '1';
    myList.append(firstClone);

    const secondClone = template.content.cloneNode(true);
    secondClone.querySelector('li').textContent = '2';
    myList.append(secondClone);
}


// 3.2
{
//1)
    const button = document.querySelector('button');
    const section = document.querySelector('#login');

    button.addEventListener('click', () => {
        const isHidden = section.classList.toggle('hidden');
        button.textContent = isHidden ? 'Войти' : 'Закрыть';
    });

//2)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            section.classList.add('hidden')
        }
    });

//3)
    const h1 = document.querySelector('h1');
    function firstClick() { console.log('первый клик') };
    function secondClick() { console.log('второй клик') };

    h1.addEventListener('click', firstClick );
    h1.addEventListener('click', () => {
        secondClick();
        h1.removeEventListener('click', firstClick);
    });

//4)
    document.addEventListener('click', (event) => {
        console.log(
            event.type,
            event.target.tagName,
            event.clientX,
            event.clientY
        )
    });
}