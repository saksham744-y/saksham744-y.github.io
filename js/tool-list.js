'use strict';

const catalogSearch = document.querySelector('#catalogSearch');
const catalogType = document.querySelector('#catalogType');
const catalogCount = document.querySelector('#catalogCount');
const catalogList = document.querySelector('#toolCatalog');
const catalogMore = document.querySelector('#catalogMore');
const catalogError = document.querySelector('#catalogError');
const PAGE_SIZE = 100;
const typeNames = { conversion: 'Conversion', converter: 'Converter', other: 'Other' };
let entries = [], matches = [], visibleCount = 0;

function appendCatalogRows() {
  const rows = matches.slice(visibleCount, visibleCount + PAGE_SIZE);
  const fragment = document.createDocumentFragment();
  for (const row of rows) {
    const item = document.createElement('li');
    const name = document.createElement('span');
    const kind = document.createElement('span');
    name.textContent = row.name;
    kind.className = 'catalog-kind';
    kind.textContent = typeNames[row.type] || 'Other';
    item.append(name, kind);
    fragment.append(item);
  }
  catalogList.append(fragment);
  visibleCount += rows.length;
  catalogCount.textContent = matches.length
    ? `Showing ${visibleCount.toLocaleString()} of ${matches.length.toLocaleString()} matches (${entries.length.toLocaleString()} total entries).`
    : 'No entries match your search.';
  catalogMore.hidden = visibleCount >= matches.length;
}

function filterCatalog() {
  const query = catalogSearch.value.trim().toLowerCase();
  const type = catalogType.value;
  matches = entries.filter(row => (type === 'all' || row.type === type) && row.name.toLowerCase().includes(query));
  visibleCount = 0;
  catalogList.replaceChildren();
  appendCatalogRows();
}

catalogSearch.addEventListener('input', filterCatalog);
catalogType.addEventListener('change', filterCatalog);
catalogMore.addEventListener('click', appendCatalogRows);

fetch('data/tool-catalog.json')
  .then(response => {
    if (!response.ok) throw new Error(`Could not load the catalog (${response.status}).`);
    return response.json();
  })
  .then(catalog => {
    if (!Array.isArray(catalog.items) || catalog.items.length !== catalog.count) throw new Error('The catalog data is incomplete.');
    entries = catalog.items;
    filterCatalog();
  })
  .catch(error => {
    console.error('Tool catalog failed to load:', error);
    catalogCount.hidden = true;
    catalogError.hidden = false;
    catalogError.textContent = 'The tool list could not be loaded. Refresh the page to try again.';
  });
