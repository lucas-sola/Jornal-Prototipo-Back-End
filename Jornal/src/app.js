const express = require("express");
const path = require("path");

const app = express();

const routes = require('./routes');
''
app.use(express.json());

// Serve a pasta de uploads como arquivos estáticos
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Rota para o Dashboard Visual
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'view/index.html'));
});

app.use('/', routes);

module.exports = app;

