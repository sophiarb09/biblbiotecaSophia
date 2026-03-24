const express = require('express');
const app = express();
const rotas = require("./src/routes/index.routes");

app.use(express.json());
app.use(rotas)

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
