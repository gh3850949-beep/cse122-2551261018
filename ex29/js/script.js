const items = [...document.querySelectorAll('.page-item')];
const pages = items.slice(1, -1);
const prev = items[0];
const next = items.at(-1);
