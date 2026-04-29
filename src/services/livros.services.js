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

//criar um novo livro
    const criarLivro = async ({ titulo, autor, isbn, anoPublicacao, categoria_id}) => {
        try {
            const query = `INSERT INTO livros (
            titulo, 
            autor, 
            isbn, 
            ano_publicacao, 
            categoria_id
            ) VALUES ($1, $2, $3, $4, $5) RETURNING *` ;
            const result = await pool.query(query, [
              titulo, 
              autor, 
              isbn, 
              anoPublicacao, 
              categoria_id,
            ]);
            return result.rows[0];
        } catch (error) {
           if (error.code === '23505') {
            const error = new Error('ISBN já cadastrado no sistema!');
            error.status = 400;
            throw error;
        }
    }
};

    module.exports = { listarTodosLivros, buscarLivroPorId, criarLivro };
