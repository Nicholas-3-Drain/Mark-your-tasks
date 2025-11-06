window.addEventListener('load', () => {
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    const nameInput = document.querySelector('#name');
    const newTodoForm = document.querySelector('#new-todo-form');

    const username = localStorage.getItem('username') || '';
    nameInput.value = username;

    nameInput.addEventListener('change', (e) => {
        localStorage.setItem('username', e.target.value);
    });

    newTodoForm.addEventListener('submit', e => {
        e.preventDefault();

        const todo = {
            content: e.target.elements.content.value,
            category: e.target.elements.category.value,
            done: false,
            createdAt: new Date().getTime()
        };

        todos.push(todo);
        localStorage.setItem('todos', JSON.stringify(todos));

        e.target.reset();
        DisplayTodos();
    });

    DisplayTodos();

    function DisplayTodos() {
        const todoList = document.querySelector('#todo-list');
        todoList.innerHTML = "";

        todos.forEach((todo, index) => {
            const todoItem = document.createElement('div');
            todoItem.classList.add('todo-item');

            const label = document.createElement('label');
            const input = document.createElement('input');
            const span = document.createElement('span');
            const content = document.createElement('div');
            const actions = document.createElement('div');
            const edit = document.createElement('button');
            const deleteButton = document.createElement('button');

            input.type = 'checkbox';
            input.checked = todo.done;
            span.classList.add('bubble');
            if (todo.category === 'personal') {
                span.classList.add('personal');
            } else {
                span.classList.add('business');
            }

            content.classList.add('todo-content');
            content.innerHTML = `<input type="text" value="${todo.content}" readonly>`;
            actions.classList.add('actions');
            edit.classList.add('edit');
            edit.innerHTML = 'Edit';
            deleteButton.classList.add('delete');
            deleteButton.innerHTML = 'Delete';

            label.appendChild(input);
            label.appendChild(span);
            actions.appendChild(edit);
            actions.appendChild(deleteButton);
            todoItem.appendChild(label);
            todoItem.appendChild(content);
            todoItem.appendChild(actions);

            if (todo.done) {
                todoItem.classList.add('done');
            }

            todoList.appendChild(todoItem);

            input.addEventListener('change', (e) => {
                todos[index].done = e.target.checked;
                localStorage.setItem('todos', JSON.stringify(todos));
                DisplayTodos();
            });

            edit.addEventListener('click', () => {
                const inputField = content.querySelector('input');
                inputField.removeAttribute('readonly');
                inputField.focus();
                inputField.addEventListener('blur', (e) => {
                    inputField.setAttribute('readonly', true);
                    todos[index].content = e.target.value;
                    localStorage.setItem('todos', JSON.stringify(todos));
                    DisplayTodos();
                }, { once: true });
            });

            deleteButton.addEventListener('click', () => {
                todos.splice(index, 1);
                localStorage.setItem('todos', JSON.stringify(todos));
                DisplayTodos();
            });
        });
    }
});
