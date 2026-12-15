// 4.1
{
    library.currentUser = null;
// 1)
    document.body.addEventListener('click', () => console.log('BODY'))
    document.querySelector('table#books').addEventListener('click', () => console.log('books'))
    document.querySelector('tbody').addEventListener('click', () => console.log('TBODY'))

// 2)
    const catalog = document.querySelector('#catalog')
    catalog.addEventListener('click', () => console.log('catalog'))
    catalog.addEventListener('click', () => console.log('catalog capture'), true)

// 4)
    document.body.addEventListener('click', () => console.log('BODY'))
    document.querySelector('tbody').addEventListener('click', (event) => {
        event.stopPropagation();
    })
}
