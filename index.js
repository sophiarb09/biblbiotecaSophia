const express = require('express');
const app = express();
const rotas = require("./src/routes/index.routes");
const { logger, errorHandler } = require('./src/middlewares/main.middlewares');


app.use(express.json());

app.use((req, res, next) => { 
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

rotas.use(logger)

app.use(rotas)

app.use(errorHandler);

//Registro das notas

app.get("/", (req, res) => {
    res.json({
        sistema: 'bibliotecaM4',
        status: 'online',
    })
});

const PORT = 3000;

app.listen(PORT, ()=> {
    console.log(`Api rodando em http://localhost:${PORT}`);
});
