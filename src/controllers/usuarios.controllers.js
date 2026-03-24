    const usuariosServices = require("../services/usuarios.service");

    const listarUsuarios = async (req, res) => {
        try {
            const usuarios = await usuariosServices.listarTodosusuarios();
            res.status(200).json({ total: usuarios.length, usuarios})
        } catch (error) {
            res.status(500).json({ erro: "Erro interno ao buscar os usuarios"})
        }
    };


    const buscarUsuariosPorId = async (req, res) => {
        //Extrai o parâmetro da URL - essa é a responsabilidade de Controle
        try {
            const {id} = req.params;
            const usuarios = await usuariosServices.buscarUsuariosPorId(id);

            if(!usuario){
                return res.status(404).json(( [erro] `Usuário ${id} não encontrado.`));
            }
            res.status(200).json({usuario});

        } catch (erro) {
            res.status(500).json({ erro: "Erro interno ao buscar os usuarios"});
        }
    };

       const criarUsuario = async (req, res) => {
        //Extrai os dados do corpo a requisição
            try {
                const {nome, email} = req.body;
                const novoUsuario = await usuariosServices.criarUsuario({nome, email});

        //201-Created - status correto para criação bem sucedida
                res.status(201).json({
                    mensagem: 'Usuário cadastrado com sucesso!',
                    usuario: novoUsuario,
            });

        } catch (erro) {
        //Se o service lançou um erro de validação, retornamos 400
            res.status(400).json({ erro: erro.message });
        }
    };
    

    module.exports = {listarUsuarios, buscarUsuariosPorId, criarUsuario}