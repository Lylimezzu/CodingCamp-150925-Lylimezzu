let todos = [];



function addTodo() {

    const todoInput = document.getElementById('todo-Input');
    const todoDate = document.getElementById('todo-Date');

    console.log(todoInput.value);
    console.log(todoDate.value);

    if(validateInput(todoInput.value, todoDate.value)){

        const formTodo = { task: todoInput.value, date: todoDate.value, completed: false };
        todos.push(formTodo);
        console.log(todos);
    }

}

function deleteTodo() {

    const todoList = document.getElementById('todo-List');
    todoList.innerHTML = '';

    todos.forEach((todo, _) => {
             todoList.innerHTML += `<li class="border-b border-gray-300 py-2">${todo.task} - <span class="text-sm text-gray-500">${todo.date}<span></li>`;
        }
    );
}

function displayTodos() {

    const todoList = document.getElementById('todo-List');
    todoList.innerHTML = '';

    todos.forEach((todo, _) => {
             todoList.innerHTML += `<li class="border-b border-gray-300 py-2">${todo.task} - <span class="text-sm text-gray-500">${todo.date}<span></li>`;
        }
    );   
}

function filterTodo() {}

function validateInput(todo, date) {

    if (todo === ''|| date === '') {
        alert('Please enter a task and date.');
        return false;
    }   
    return true;
}

