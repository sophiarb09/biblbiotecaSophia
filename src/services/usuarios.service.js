const pool = require('../database/connection');

        const listarTodosUsuarios = async () => {
            try {
            const result = await pool.query('SELECT * FROM usuarios ORDER BY id');
            return result.rows;

        } catch (error) {
            console.error('Erro ao listar os usuarios:', error);
            throw error;
        }
    };
        
        const buscarUsuarioPorId = async (id) => {
                const resul = await pool.query('SELECT * FROM usuarios WHERE id = $1', [Number(id)]);
                return resul.rows[0];
            }
        

            const criarUsuario = async ({ nome, email}) => {
                if (!nome || !email) {
                    throw new Error ('Nome e E-mail são obrigatórios');
                }
                const novoUsuario = {
                    id: usuarios.length + 1,
                    nome,
                    email,
                };
                usuarios.push(novoUsuario);
                return novoUsuario;
            };

            module.exports = { listarTodosUsuarios, buscarUsuarioPorId, criarUsuario};
