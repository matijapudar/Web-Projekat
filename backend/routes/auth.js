const express = require("express");
const router = express.Router();
const db = require('../database/db');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

router.post("/login", function(req, res){
    let email = req.body.email;
    let lozinka = req.body.lozinka;
    let sifrovanaLozinka = crypto.createHash("sha256").update(lozinka).digest("hex");
    db.query("SELECT * FROM korisnik WHERE email = ? AND lozinka = ?", [email, sifrovanaLozinka], function(err, result){
        if (err){
            console.log("Pronadjena greska: " + err);
            return;
        }
        else if (result.length === 0){
            res.json({message: "Korisnik nije pronadjen"})
        }
        else if (result[0].status === 'neaktivan') {
            return res.json({message: "Nalog je deaktiviran"});
        }
        else{
            const token = jwt.sign({
                id: result[0].id, email: result[0].email, tip: result[0].tip}, "tajniKljuc"
            );
            res.json({token: token, tip: result[0].tip, id: result[0].id, ime: result[0].ime});
        }
    })
});

module.exports = router;