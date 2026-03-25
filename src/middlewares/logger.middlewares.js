const logger = (req, res, next) => {
    const timestamp = new Date().tolSOString();
    const metodo = req.method;
    const url = req.url;

    console.log(`BIBLIOTECA: ${timestamp} ${metodo} ${url}`);

    next();
};

module.exports = logger;
