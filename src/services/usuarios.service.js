    const usuarios = [
        {
            id: 1,
            nome: "Ellie Williams",
            email: "ellie@gmail.com",
        },

        {
            id: 2,
            nome: "Joel Miller",
            email: "joel@gmail.com",
        },

        {
            id: 3,
            nome: "Sarah Miller",
            email: "sarah@gmail.com",
        },
    ]; 

        const listarTodosUsuarios = async () => {
            return usuarios;
        };
        
        const buscarUsuarioPorId = async (id) => {
                const usuario = usuarios.find((user) => user.id === Number(id));
                return usuario || null ;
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
