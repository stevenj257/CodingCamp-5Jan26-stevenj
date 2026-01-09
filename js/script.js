document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('todo-form');
    const taskInput = document.getElementById('task-input');
    const dateInput = document.getElementById('date-input');
    const todoList = document.getElementById('todo-list');
    const filterSelect = document.getElementById('filter-todo');
    const deleteAllBtn = document.getElementById('delete-all');
    const emptyMsg = document.getElementById('empty-msg');

    let todos = [];

    // Add Todo
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const newTodo = {
            id: Date.now(),
            task: taskInput.value,
            date: dateInput.value,
            completed: false
        };
        todos.push(newTodo);
        render();
        form.reset();
    });

    // Delete & Toggle Status
    todoList.addEventListener('click', (e) => {
        const id = e.target.parentElement.dataset.id;
        if (e.target.classList.contains('btn-danger')) {
            todos = todos.filter(t => t.id != id);
        } else if (e.target.type === 'checkbox') {
            const todo = todos.find(t => t.id == id);
            todo.completed = e.target.checked;
        }
        render();
    });

    // Filter
    filterSelect.addEventListener('change', render);

    function render() {
        const filter = filterSelect.value;
        const filteredTodos = todos.filter(t => {
            if (filter === 'completed') return t.completed;
            if (filter === 'pending') return !t.completed;
            return true;
        });

        todoList.innerHTML = '';
        filteredTodos.forEach(t => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${t.task}</td>
                <td>${t.date}</td>
                <td>${t.completed ? 'Completed' : 'Pending'}</td>
                <td data-id="${t.id}">
                    <input type="checkbox" ${t.completed ? 'checked' : ''}>
                    <button class="btn-danger">Delete</button>
                </td>
            `;
            todoList.appendChild(row);
        });

        emptyMsg.classList.toggle('hidden', filteredTodos.length > 0);
    }
});