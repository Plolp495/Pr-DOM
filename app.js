const library = new Library({ books, users, loans });

const state = {
    query: '',
    genre: '',
    sortKey: '',
    sortDir: 1,
};

const qInput = document.querySelector('#q');
const genreSelect = document.querySelector('#genre');
const headerSort = document.querySelector('th[data-sort]');
const form = document.querySelector('form');

function refresh() {
    const result = library.find(state);
    renderCatalog(result);
};

form.addEventListener('submit', e => {
    e.preventDefault();
});

qInput.addEventListener('input', e => {
    state.query = e.target.value;
    refresh();
});

genreSelect.addEventListener('change', e => {
    state.genre = e.target.value;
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