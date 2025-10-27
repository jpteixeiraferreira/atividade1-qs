const api = '/api/todos';
const listEl = document.getElementById('list');
const form = document.getElementById('addForm');
const titleInput = document.getElementById('title');

async function fetchTodos() {
  const res = await fetch(api);
  const todos = await res.json();
  render(todos);
}

function createTodoElement(todo) {
  const li = document.createElement('li');
  const chk = document.createElement('input');
  chk.type = 'checkbox';
  chk.checked = todo.done;
  chk.addEventListener('change', async () => {
    await fetch(api + '/' + todo.id, {
      method: 'PUT',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ done: chk.checked })
    });
    fetchTodos();
  });

  const span = document.createElement('span');
  span.textContent = todo.title;
  span.className = 'title' + (todo.done ? ' done' : '');

  const del = document.createElement('button');
  del.textContent = 'Excluir';
  del.addEventListener('click', async () => {
    if (!confirm('Excluir essa tarefa?')) return;
    await fetch(api + '/' + todo.id, { method: 'DELETE' });
    fetchTodos();
  });

  li.appendChild(chk);
  li.appendChild(span);
  li.appendChild(del);
  return li;
}

function render(todos) {
  listEl.innerHTML = '';
  todos.forEach(t => listEl.appendChild(createTodoElement(t)));
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;
  await fetch(api, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ title })
  });
  titleInput.value = '';
  fetchTodos();
});

// initial load
fetchTodos();
