const express = require('express');
const app = express();

app.use(express.json()); // lets Express read JSON sent in request bodies

// Fake database
let complaints = [
  { id: 1, title: 'Wi-Fi not working', status: 'pending' },
  { id: 2, title: 'Broken fan in lab', status: 'resolved' },
];
let nextId = 3;

// READ ALL (with optional filter: /api/complaints?status=pending)
app.get('/api/complaints', (req, res) => {
  const { status } = req.query;
  if (status) {
    return res.json(complaints.filter(c => c.status === status));
  }
  res.json(complaints);
});

// READ ONE
app.get('/api/complaints/:id', (req, res) => {
  const id = Number(req.params.id);
  const complaint = complaints.find(c => c.id === id);

  if (!complaint) {
    return res.status(404).json({ message: 'Complaint not found' });
  }
  res.json(complaint);
});

// CREATE
app.post('/api/complaints', (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  const newComplaint = { id: nextId++, title, status: 'pending' };
  complaints.push(newComplaint);
  res.status(201).json(newComplaint);
});

// REPLACE (PUT): needs the full object
app.put('/api/complaints/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = complaints.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Complaint not found' });
  }

  const { title, status } = req.body;
  if (!title || !status) {
    return res.status(400).json({ message: 'Title and status are required' });
  }

  complaints[index] = { id, title, status };
  res.json(complaints[index]);
});

// UPDATE PART (PATCH): only the fields sent
app.patch('/api/complaints/:id', (req, res) => {
  const id = Number(req.params.id);
  const complaint = complaints.find(c => c.id === id);

  if (!complaint) {
    return res.status(404).json({ message: 'Complaint not found' });
  }

  Object.assign(complaint, req.body); // merges only the sent fields
  res.json(complaint);
});

// DELETE
app.delete('/api/complaints/:id', (req, res) => {
  const id = Number(req.params.id);
  const exists = complaints.some(c => c.id === id);

  if (!exists) {
    return res.status(404).json({ message: 'Complaint not found' });
  }

  complaints = complaints.filter(c => c.id !== id);
  res.status(204).send();
});

app.listen(3000, () => {
  console.log('API running at http://localhost:3000');
});