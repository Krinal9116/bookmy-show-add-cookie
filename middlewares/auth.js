// const isAdmin = (req, res, next) => {
//     if (req.cookies.role === 'admin') {
//         return next();
//     }
//     return res.send('Admin Access Only');
// };

// const isUser = (req, res, next) => {
//     if (req.cookies.role === 'user' || req.cookies.role === 'admin') {
//         return next();
//     }
//     return res.send('Login Required');
// };

// module.exports = { isAdmin, isUser };



exports.isAdmin = (req, res, next) => {
    if (req.cookies.role === 'admin') {
        next();
    } else {
        return res.status(403).send('Admin Access Only');
    }
};

exports.isUser = (req, res, next) => {
    if (req.cookies.role === 'user' || req.cookies.role === 'admin') {
        next();
    } else {
        return res.status(403).send('Login Required');
    }
};