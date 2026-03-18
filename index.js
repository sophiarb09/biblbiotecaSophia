const express = require('express');

const livrosRoutes = require('./src/routes/livros.routes');

const app = express();

app.use(express.json());

//Registro das notas
app.use('/Livros', livrosRoutes);

app.get("/", (req, res) => {
    res.json({
        sistema: 'bibliotecaM4',
        status: 'online',
    })
});

const PORT = 3000;

app.listen(PORT, ()=> {
    console.log(`Api rodando em https://localhost:${PORT}/Livros`);
});
