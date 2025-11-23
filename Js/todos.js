
const todos = [
  { id: 1, title: "Delectus aut autem", done: false },
  { id: 2, title: "Quis ut nam facilis et officia qui", done: false },
  { id: 3, title: "Fugiat veniam minus", done: false },
  { id: 4, title: "Et porro tempora", done: true },
  { id: 5, title: "Laboriosam mollitia et enim quasi adipisci quia provident illum", done: false },
  { id: 6, title: "Qui ullam ratione quibusdam voluptatem quia omnis", done: false },
  { id: 7, title: "Illo expedita consequatur quia in", done: false },
  { id: 8, title: "Quo adipisci enim quam ut ab", done: true },
  { id: 9, title: "Molestiae perspiciatis ipsa", done: false },
  { id: 10, title: "Illo est ratione doloremque quia maiores aut", done: true },
  { id: 11, title: "Vero rerum temporibus dolor", done: true }
];

const tasksList = document.getElementById('tasksList');
const completedCountEl = document.getElementById('completedCount');
const totalCountEl = document.getElementById('totalCount');
const progressInner = document.getElementById('progressInner');
const percentText = document.getElementById('percentText');

let currentFilter = 'all';


function refreshCounts() {
  const total = todos.length;
  const completed = todos.filter(t => t.done).length;
  const percent = Math.round((completed / total) * 100);

  completedCountEl.textContent = completed;
  totalCountEl.textContent = total;
  percentText.textContent = `${percent}% complete`;
  progressInner.style.width = `${percent}%`;
}

// render list based on filter
function renderList() {
  tasksList.innerHTML = '';
  let filtered = todos;
  if (currentFilter === 'pending') filtered = todos.filter(t => !t.done);
  if (currentFilter === 'completed') filtered = todos.filter(t => t.done);

  filtered.forEach(todo => {
    const item = document.createElement('div');
    item.className = 'py-4 flex items-center justify-between';

    const left = document.createElement('div');
    left.className = 'flex items-center gap-4';

    const circle = document.createElement('button');
    circle.className = 'circle';
    circle.setAttribute('aria-label', 'toggle');

    if (todo.done) {
      circle.style.borderColor = '#10b981';
      circle.innerHTML = '✔';
      circle.style.color = '#10b981';
      circle.style.fontSize = '11px';
      circle.style.display = 'inline-flex';
      circle.style.alignItems = 'center';
      circle.style.justifyContent = 'center';
    } else {
      circle.innerHTML = '';
    }

    circle.addEventListener('click', () => {
      todo.done = !todo.done;
      refreshCounts();
      renderList();
    });

    const title = document.createElement('div');
    title.className = 'text-sm';
    title.textContent = todo.title;
    if (todo.done) title.classList.add('done-text');

    left.appendChild(circle);
    left.appendChild(title);

 
    const right = document.createElement('div');
    right.className = 'flex items-center gap-3';

    const smallBadge = document.createElement('div');
    smallBadge.className = 'text-xs bg-gray-100 px-2 py-1 rounded-md text-slate-600';
    smallBadge.textContent = todo.done ? 'Done' : 'To Do';
    if (todo.done) {
      smallBadge.classList.remove('bg-gray-100');
      smallBadge.style.background = '#0f172a';
      smallBadge.style.color = '#fff';
    }

    right.appendChild(smallBadge);

    item.appendChild(left);
    item.appendChild(right);

    tasksList.appendChild(item);
  });


  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'py-6 text-center text-slate-400';
    empty.textContent = 'No tasks';
    tasksList.appendChild(empty);
  }
}


document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    currentFilter = btn.getAttribute('data-filter');
    document.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.remove('bg-slate-900','text-white');
      b.classList.add('bg-white','text-slate-700');
    });
    btn.classList.add('bg-slate-900','text-white');
    btn.classList.remove('bg-white','text-slate-700');
    renderList();
  });
});


refreshCounts();
renderList();
