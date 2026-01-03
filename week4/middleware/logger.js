const logger = (req, res, next) =>{
    const method = req.method;
    const url = req.url;
    const time = new Date().toTimeString();
    console.log(`${time} ${method} request to ${url}`)

    next();

};

module.exports = logger;