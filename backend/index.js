const express = require("express");
const cors = require("cors");
const db = require("./database/db");
const verifyToken = require('./middleware/auth');
const kategorijeRouter = require('./routes/kategorije');
const authRouter = require('./routes/auth');
const vestiRouter = require("./routes/vesti");
const komentariRouter = require('./routes/komentari');
const tagoviRouter = require('./routes/tagovi');
const korisniciRouter = require('./routes/korisnici');
const reakcijeRouter = require('./routes/reakcije');

const app = express();
const port = 8080;
app.use(cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'authorization']
}));
app.use(express.json());

app.use('/komentari', komentariRouter);
app.use('/kategorije', function(req, res, next){
    if(req.method === 'GET'){
        return next();
    }
    verifyToken(req, res, next);
}, kategorijeRouter);
app.use('/tagovi', tagoviRouter);
app.use('/korisnici', verifyToken, korisniciRouter);
app.use('/', authRouter);
app.use('/vesti', function(req, res, next){
    if(req.method === 'GET'){
        return next();
    }
    if(req.path.includes('/poseta')){
        return next();
    }
    verifyToken(req, res, next);
}, vestiRouter);
app.use('/reakcije', reakcijeRouter);

app.listen(8080, ()=>{
    console.log("Server radi na portu " + port);
});