//Array de livros
    const acervo = [
        {
            id: 1,
            titulo: "Anne de Green Gables",
            autor: "Lucy Maud Montgomery",
            disponivel: true,
        },

        {
            id: 2,
            titulo: "A culpa é das estrelas",
            autor: "John Green",
            disponivel: true,
        },
    ];


//Lista todos os livros
    const listarTodosLivros = async () => {
        return acervo;
    };


//buscar livro pelo id
    const buscarLivroPorId = async (id) => {
        const livro = acervo.find((item) => item.id === Number(id));
        return livro || null ;
    }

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