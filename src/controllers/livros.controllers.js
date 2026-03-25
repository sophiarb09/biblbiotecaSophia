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

        const criarLivro = async (req, res) => {
        //Extrai os dados do corpo a requisição
            try {
                const {titulo, autor} = req.body;
                const novoLivro = await livrosServices.criarLivro({titulo, autor});

        //201-Created - status correto para criação bem sucedida
                res.status(201).json({
                    mensagem: 'Livro cadastrado com sucesso!',
                    livro: novoLivro,
            });

        } catch (erro) {
        //Se o service lançou um erro de validação, retornamos 400
            res.status(400).json({ erro: erro.message });
        }
    };

    module.exports = {listarLivros, buscarlivrosPorId, criarLivro};
