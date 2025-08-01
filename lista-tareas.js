document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');
    const sortTasksBtn = document.getElementById('sort-tasks-btn');
    const searchInput = document.getElementById('search-input');

    // Cargar tareas guardadas en localStorage
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    const renderTasks = (filteredTasks = tasks) => {
        taskList.innerHTML = '';
        filteredTasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = 'task-item';
            if (task.completed) {
                li.classList.add('completed');
            }

            const taskTextSpan = document.createElement('span');
            taskTextSpan.textContent = task.text;

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Eliminar';
            deleteBtn.className = 'delete-btn';

            li.appendChild(taskTextSpan);
            li.appendChild(deleteBtn);
            taskList.appendChild(li);

            li.addEventListener('click', () => {
                tasks[index].completed = !tasks[index].completed;
                saveTasks();
                renderTasks();
            });

            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                tasks.splice(index, 1);
                saveTasks();
                renderTasks();
            });

            // Doble clic para editar
            taskTextSpan.addEventListener('dblclick', () => {
                const newText = prompt('Edita la tarea:', task.text);
                if (newText !== null && newText.trim() !== '') {
                    tasks[index].text = newText;
                    saveTasks();
                    renderTasks();
                }
            });
        });
    };

    const addTask = () => {
        const taskText = taskInput.value.trim();
        if (taskText !== '') {
            tasks.push({ text: taskText, completed: false });
            saveTasks();
            renderTasks();
            taskInput.value = '';
        }
    };

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    sortTasksBtn.addEventListener('click', () => {
        tasks.sort((a, b) => a.text.localeCompare(b.text));
        saveTasks();
        renderTasks();
    });

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredTasks = tasks.filter(task =>
            task.text.toLowerCase().includes(searchTerm)
        );
        renderTasks(filteredTasks);
    });

    renderTasks();
});