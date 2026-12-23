function middleware(req, res, next) {
    console.log("Hello from Middleware");
    next();
}

module.exports = { middleware };