const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');

const API_URL = '/tasks';

// Message box shown under the form
const message = document.createElement('p');
message.id = 'message';
form.insertAdjacentElement('afterend', message);

let messageTimer;

function showMessage(text, type) {
    message.textContent = text;
    message.className = type;

    clearTimeout(messageTimer);
    messageTimer = setTimeout(() => {
        message.textContent = '';
        message.className = '';
    }, 2500);
}

// Safely get an error text from a failed response
async function getErrorMessage(res) {
    try {
        const data = await res.json();
        return data.error || `Request failed (status ${res.status})`;
    } catch {
        return `Request failed (status ${res.status})`;
    }
}

// READ
async function loadTasks() {
    const res = await fetch(API_URL);
    const tasks = await res.json();

    list.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = task.title;

        const actions = document.createElement('div');
        actions.className = 'actions';

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', () => editTask(task));

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete';
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        actions.append(editBtn, deleteBtn);
        li.append(span, actions);
        list.appendChild(li);
    });
}

// CREATE
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = input.value.trim();
    if (!title) return;

    const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
    });

    if (res.ok) {
        showMessage('Task added!', 'success');
        input.value = '';
        loadTasks();
    } else {
        showMessage(await getErrorMessage(res), 'error');
    }
});

// UPDATE
async function editTask(task) {
    const newTitle = prompt('Edit task:', task.title);
    if (newTitle === null || !newTitle.trim()) return;

    const res = await fetch(`${API_URL}/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle.trim() })
    });

    if (res.ok) {
        showMessage('Task updated!', 'success');
    } else {
        showMessage(await getErrorMessage(res), 'error');
    }
    loadTasks();
}

// DELETE
async function deleteTask(id) {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

    if (res.ok) {
        showMessage('Task deleted!', 'success');
    } else {
        showMessage(await getErrorMessage(res), 'error');
    }
    loadTasks();
}

// Run once when the page opens
loadTasks();