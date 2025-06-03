module.exports.saveRedirectUrl = (req, res, next) => {
    res.locals.redirectUrl = req.session.returnTo;
    next();
}; 