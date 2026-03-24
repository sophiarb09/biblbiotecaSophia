    const livrosServices = require("../services/livros.services");

//GET livros
    const listarLivros = async (req, res) => {
        try {
            const livros = await livrosServices.listarTodosLivros();
            res.status(200).json({ total: livros.length, livros})
        } catch (error) {
            res.status(500).json({ erro: "Erro interno ao buscar os livros"})
        }
    };

    const buscarlivrosPorId = async (req, res) => {
            //Extrai o parâmetro da URL - essa é a responsabilidade de Controle
            try {
                const {id} = req.params;
                const livro = await livrosServices.buscarLivroPorId(id);
    
                if(!livro){
                    return res.status(404).json(( [erro] `livro ${id} não encontrado.`));
                }
                res.status(200).json({livro});
    
            } catch (erro) {
                res.status(500).json({ erro: "Erro interno ao buscar os livros"});
            }
        };

    module.exports = {listarLivros, buscarlivrosPorId};
