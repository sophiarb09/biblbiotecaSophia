const pool = require('../database/connection');

//Lista todos os livros
    const listarTodosLivros = async () => {
        try {
            const result = await pool.query('SELECT * FROM livros ORDER BY id');
            return result.rows;

    } catch (error) {
        console.error('Erro ao listar os livros:', error);
        throw error;
    }
    };

//buscar livro pelo id
    const buscarLivroPorId = async (id) => {
        const resultado = await pool.query('SELECT * FROM livros WHERE id = $1', [Number(id)]);
        return resultado.rows[0];
    };

    const criarLivro = async ({ titulo, autor}) => {
                if (!titulo || !autor) {
                    throw new Error ('titulo e autor são obrigatórios');
                }
                const novoLivro = {
                    id: acervo.length + 1,
                    titulo,
                    autor,
                };
                acervo.push(novoLivro);
                return novoLivro;
            };

    module.exports = { listarTodosLivros, buscarLivroPorId, criarLivro };