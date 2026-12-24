
const express = require('express');
const urlRoutes = require('./routes/url');
const { connectMongoDb } = require('./db');

const app = express();
const PORT = 8000;

app.use(express.json());

app.use('/url', urlRoutes);

connectMongoDb('mongodb://127.0.0.1:27017/short-url')
    .then(() => {
        console.log('MongoDB Connected');

        app.listen(PORT, () => {
            console.log(`Server Started at PORT:${PORT}`);
        });
    });
