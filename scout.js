// 1.6

// массив всех строк tr.book
function getBookRows() {
  return Array.from(document.querySelectorAll('#books tbody tr.book'));
}

// строка по data-id или null
function getRowByBookId(id) {
  const rows = getBookRows();
  return rows.find((row) => row.dataset.id === String(id)) ?? null;
}

// названия доступных книг
function getAvailableTitles() {
  return getBookRows()
    .filter((row) => row.dataset.available === 'true')
    .map((row) => row.querySelector('.title')?.textContent.trim() ?? '');
}

// названия книг, чей автор содержит text (без учёта регистра) 
function findByAuthor(text) {
  const needle = String(text).toLowerCase().trim();
  if (!needle) return [];

  return getBookRows()
    .filter((row) => {
      const author = row.querySelector('.author')?.textContent.trim().toLowerCase() ?? '';
      return author.includes(needle);
    })
    .map((row) => row.querySelector('.title')?.textContent.trim() ?? '');
}

// строка, в которой лежит кнопка (через closest) 
function getRowFromButton(btn) {
  return btn?.closest('tr.book') ?? null;
}


// массив объектов как в задаче 6 разбора 
function readBooks() {
  return getBookRows().map((row) => {
    const text = (sel) => row.querySelector(sel)?.textContent.trim() ?? '';

    return {
      id: Number(row.dataset.id),
      title: text('.title'),
      author: text('.author'),
      year: Number(text('.year')),
      genre: text('.genre'),
      rating: Number(text('.rating')),
      available: row.dataset.available === 'true',
    };
  });
}
