const express = require("express");
const router = express.Router();
const db = require('../database/db');
const crypto = require('crypto');

router.get("/", function(req,res){
    if (req.korisnik.tip !== 'admin') {
        return res.json({message: "Nemate dozvolu!"});
    }
    let stranica = parseInt(req.query.stranica) || 1;
    let limit = 5;
    let offset = (stranica - 1) * limit;
    db.query("SELECT COUNT(*) as ukupno FROM korisnik", function(err, count){
        if (err){ console.log("Greska: " + err); return; }
        db.query("SELECT * FROM korisnik LIMIT ? OFFSET ?", [limit, offset], function(err, result){
            if (err){ console.log("Greska: " + err); }
            else{ res.json({korisnici: result, ukupno: count[0].ukupno, stranica, limit}); }
        });
    });
});

router.get("/:id", function(req, res){
    if (req.korisnik.tip !== 'admin') {
        return res.json({message: "Nemate dozvolu!"});
    }
    let id = req.params.id;
    db.query("SELECT * FROM korisnik WHERE id = ?", [id], function(err, result){
        if (err){ console.log("Greska: " + err); }
        else{ res.json(result[0]); }
    });
});

router.post("/", function(req,res){
    if (req.korisnik.tip !== 'admin') {
        return res.json({message: "Nemate dozvolu!"});
    }
    let ime = req.body.ime;
    let prezime = req.body.prezime;
    let email = req.body.email;
    let lozinka1 = req.body.lozinka;
    let tip = req.body.tip;

    if (!ime || !prezime || !email || !lozinka1) {
        return res.json({message: "Sva polja su obavezna!"});
    }

    db.query("SELECT * FROM korisnik WHERE email = ?", [email], function(err, result){
        if (err){ console.log("Greska: " + err); return; }
        if (result.length > 0){
            return res.json({message: "Korisnik sa tim emailom vec postoji!"});
        }
        let lozinka = crypto.createHash("sha256").update(lozinka1).digest("hex");
        db.query("INSERT INTO korisnik (ime, prezime, email, lozinka, tip) VALUES (?, ?, ?, ?, ?)", 
        [ime, prezime, email, lozinka, tip], function(err, result){
            if (err){ console.log("Greska: " + err); }
            else{ res.json(result); }
        })
    });
});

router.put("/:id", function(req,res){
    if (req.korisnik.tip !== 'admin') {
        return res.json({message: "Nemate dozvolu!"});
    }
    let id = req.params.id;
    let ime = req.body.ime;
    let prezime = req.body.prezime;
    let email = req.body.email;
    let tip = req.body.tip;

    if (!ime || !prezime || !email) {
        return res.json({message: "Sva polja su obavezna!"});
    }

    db.query("SELECT * FROM korisnik WHERE email = ? AND id != ?", [email, id], function(err, result){
        if (err){ console.log("Greska: " + err); return; }
        if (result.length > 0){
            return res.json({message: "Korisnik sa tim emailom vec postoji!"});
        }
        db.query("UPDATE korisnik SET ime = ?, prezime = ?, email = ?, tip = ? WHERE id = ?", 
        [ime, prezime, email, tip, id], function(err, result){
            if (err){ console.log("Greska: " + err); }
            else{ res.json(result); }
        });
    });
});

router.put("/:id/status", function(req,res){
    if (req.korisnik.tip !== 'admin') {
        return res.json({message: "Nemate dozvolu!"});
    }
    let id = req.params.id;
    db.query("UPDATE korisnik SET status = CASE WHEN status = 'aktivan' THEN 'neaktivan' ELSE 'aktivan' END WHERE id = ?", 
    [id], function(err, result){
        if (err){ console.log("Greska: " + err); }
        else{ res.json(result); }
    })
});

module.exports = router;