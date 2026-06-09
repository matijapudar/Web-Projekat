const express = require("express");
const router = express.Router();
const db = require('../database/db');

router.get("/", function(req,res){
    let stranica = parseInt(req.query.stranica) || 1;
    let limit = 5;
    let offset = (stranica - 1) * limit;
    db.query("SELECT COUNT(*) as ukupno FROM kategorija", function(err, count){
        if (err){ console.log("Greska: " + err); return; }
        db.query("SELECT * FROM kategorija LIMIT ? OFFSET ?", [limit, offset], function(err, result){
            if (err){ console.log("Greska: " + err); }
            else{ res.json({kategorije: result, ukupno: count[0].ukupno, stranica, limit}); }
        });
    });
});
router.get("/sve", function(req, res){
    db.query("SELECT * FROM kategorija", function(err, result){
        if (err){ console.log("Greska: " + err); }
        else{ res.json(result); }
    });
});
router.post("/", function(req,res){
    let ime = req.body.ime;
    let opis = req.body.opis;

    if (!ime || !opis) {
        return res.json({message: "Sva polja su obavezna!"});
    }

    db.query("SELECT * FROM kategorija WHERE ime = ?", [ime], function(err, result){
        if (err){ console.log("Greska: " + err); return; }
        if (result.length > 0){
            return res.json({message: "Kategorija sa tim imenom vec postoji!"});
        }
        db.query("INSERT INTO kategorija (ime, opis) VALUES (?,?)", [ime, opis], function(err,result){
            if (err){ console.log("Greska " + err); }
            else{ res.json(result); }
        })
    });
});

router.put("/:id", function(req, res){
    let id = req.params.id;
    let ime = req.body.ime;
    let opis = req.body.opis;

    if (!ime || !opis) {
        return res.json({message: "Sva polja su obavezna!"});
    }

    db.query("SELECT * FROM kategorija WHERE ime = ? AND id != ?", [ime, id], function(err, result){
        if (err){ console.log("Greska: " + err); return; }
        if (result.length > 0){
            return res.json({message: "Kategorija sa tim imenom vec postoji!"});
        }
        db.query("UPDATE kategorija SET ime = ?, opis = ? WHERE id = ?", [ime, opis, id], function(err,result){
            if (err){ console.log("Greska " + err); }
            else{ res.json(result); }
        });
    });
});

router.delete("/:id", function(req,res){
    let id = req.params.id;
    db.query("SELECT * FROM vest WHERE kategorija_id = ?", [id], function(err, result){
        if (err){ console.log("Greska: " + err); return; }
        if (result.length > 0){
            return res.json({message: "Ne mozete obrisati kategoriju koja ima vesti!"});
        }
        db.query("DELETE FROM kategorija WHERE id = ?", [id], function(err, result){
            if (err){ console.log("Greska: " + err); }
            else{ res.json(result); }
        })
    });
});

router.get("/:id", function(req, res){
    let id = req.params.id;
    db.query("SELECT * FROM kategorija WHERE id = ?", [id], function(err, result){
        if (err){ console.log("Greska: " + err); }
        else{ res.json(result[0]); }
    });
});

module.exports = router;