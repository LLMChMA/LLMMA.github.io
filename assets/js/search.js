const field = document.querySelector('#bibsearch');
if (field) {
  const rows = [...document.querySelectorAll('[data-paper]')];
  const groups = [...document.querySelectorAll('[data-year]')];
  function filter() {
    const words = field.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const row of rows) {
      row.hidden = !words.every(word => row.dataset.search.includes(word));
      row.classList.toggle('unloaded',row.hidden);
      if (!row.hidden) count++;
    }
    groups.forEach(group => { group.hidden = !group.querySelector('[data-paper]:not([hidden])'); });
    document.querySelector('#no-results').hidden = count !== 0;
    document.querySelector('#search-status').textContent = `${count} publication${count===1?'':'s'} found`;
  }
  field.addEventListener('input',filter);
  filter();
}
