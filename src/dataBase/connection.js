require ('dotenv').config();

const { Pool } = require('pg');

    const pool = new Pool({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_SENHA,
    });

    (async () => {
        try {
            const client = await pool.connect();
            console.log('Conexão com o PostgreSQL realizada com sucesso!');
            client.release();
        } catch (err) {
            console.error('Erro ao conectar ao banco de dados:')
            process.exit(1);
        }
    })();

    module.exports = pool;
