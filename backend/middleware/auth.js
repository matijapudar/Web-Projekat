const jwt = require('jsonwebtoken');

function verifyToken(req, res, next) {
    let token = req.headers['authorization'];
    
    if (!token) {
        return res.json({ message: "Nema tokena" });
    }
    
    token = token.replace('Bearer ', '');
    
    try {
        let decoded = jwt.verify(token, "tajniKljuc");
        req.korisnik = decoded;
        next();
    } catch (err) {
        return res.json({ message: "Nevalidan token" });
    }
}

module.exports = verifyToken;