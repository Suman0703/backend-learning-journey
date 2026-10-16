const express = require('express');
const app = express();
const PORT = 8000;

app.use(express.json());
app.use(express.static('public'));

let tasks = [
    { id: 1, title: 'Learn Express' },
    { id: 2, title: 'Build CRUD app' }
];
let nextId = 3

app.get('/tasks', (req, res) => {
    res.json(tasks);
})

app.post('/tasks', (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ error: 'Title is required' });
    }

    const newTask = { id: nextId++, title };
    tasks.push(newTask);

    res.status(201).json(newTask);
});

app.put('tasks/:id',(req,res)=>{
    const id = Number(req.params.id);
    const {title} = req.body;

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }

    if (!title) {
        return res.status(400).json({ error: 'Title is required' });
    }

    task.title = title;

    res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }

    tasks.splice(index, 1);

    res.json({ message: 'Task deleted' });
});

app.listen(PORT, () => {
    console.log(`Sever is running at http://localhost:${PORT}`);

});

