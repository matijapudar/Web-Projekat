const express = require("express");
const db = require("../database/db");
const router = express.Router();

router.get("/", function(req,res){
    let stranica = parseInt(req.query.stranica) || 1;
    let limit = 10;
    let offset = (stranica - 1) * limit;
    db.query("SELECT COUNT(*) as ukupno FROM vest", function(err, count){
        if (err){ console.log("Greska: " + err); return; }
        db.query("SELECT * FROM vest ORDER BY vreme_objavljivanja DESC LIMIT ? OFFSET ?", 
        [limit, offset], function(err, result){
            if (err){ console.log("Greska: " + err); }
            else{ res.json({vesti: result, ukupno: count[0].ukupno, stranica, limit}); }
        });
    });
});

router.get("/sve", function(req,res){
    let stranica = parseInt(req.query.stranica) || 1;
    let limit = 5;
    let offset = (stranica - 1) * limit;
    db.query("SELECT COUNT(*) as ukupno FROM vest", function(err, count){
        if (err){ console.log("Greska: " + err); return; }
        db.query("SELECT vest.*, korisnik.ime, korisnik.prezime FROM vest JOIN korisnik ON vest.korisnik_id = korisnik.id ORDER BY vreme_objavljivanja DESC LIMIT ? OFFSET ?", 
        [limit, offset], function(err, result){
            if (err){ console.log("Greska: " + err); }
            else{ res.json({vesti: result, ukupno: count[0].ukupno, stranica, limit}); }
        })
    });
});

router.get("/pretraga", function(req, res){
    let tekst = req.query.tekst;
    let stranica = parseInt(req.query.stranica) || 1;
    let limit = 5;
    let offset = (stranica - 1) * limit;
    db.query("SELECT COUNT(*) as ukupno FROM vest WHERE naslov LIKE ? OR tekst LIKE ?",
    ['%' + tekst + '%', '%' + tekst + '%'], function(err, count){
        if (err){ console.log("Greska: " + err); return; }
        db.query("SELECT * FROM vest WHERE naslov LIKE ? OR tekst LIKE ? LIMIT ? OFFSET ?", 
        ['%' + tekst + '%', '%' + tekst + '%', limit, offset], function(err, result){
            if (err){ console.log("Greska: " + err); }
            else{ res.json({vesti: result, ukupno: count[0].ukupno, stranica, limit}); }
        });
    });
});

router.get("/najcitanije", function(req, res){
    db.query("SELECT * FROM vest WHERE vreme_objavljivanja >= DATE_SUB(NOW(), INTERVAL 30 DAY) ORDER BY broj_poseta DESC LIMIT 10", function(err, result){
        if (err){ console.log("Greska: " + err); }
        else{ res.json(result); }
    });
});

router.get("/kategorija/:kategorijaId", function(req,res){
    let kategorijaId = req.params.kategorijaId;
    let stranica = parseInt(req.query.stranica) || 1;
    let limit = 5;
    let offset = (stranica - 1) * limit;
    db.query("SELECT COUNT(*) as ukupno FROM vest WHERE kategorija_id = ?", [kategorijaId], function(err, count){
        if (err){ console.log("Greska: " + err); return; }
        db.query("SELECT * FROM vest WHERE kategorija_id = ? LIMIT ? OFFSET ?", 
        [kategorijaId, limit, offset], function(err, result){
            if (err){ console.log("Greska: " + err); }
            else{ res.json({vesti: result, ukupno: count[0].ukupno, stranica, limit}); }
        });
    });
});

router.get("/:id", function(req, res){
    let id = req.params.id;
    db.query("SELECT vest.*, korisnik.ime, korisnik.prezime FROM vest JOIN korisnik ON vest.korisnik_id = korisnik.id WHERE vest.id = ?", [id], function(err, result){
        if (err){ console.log("Greska: " + err); }
        else{ res.json(result[0]); }
    });
});

router.post("/", function(req,res){
    let naslov = req.body.naslov;
    let tekst = req.body.tekst;
    let korisnik_id = req.body.korisnik_id;
    let kategorija_id = req.body.kategorija_id;

    if (!naslov || !tekst || !korisnik_id || !kategorija_id) {
        return res.json({message: "Sva polja su obavezna!"});
    }

    db.query("INSERT INTO vest (naslov, tekst, korisnik_id, kategorija_id) VALUES (?, ?, ?, ?)", 
    [naslov, tekst, korisnik_id, kategorija_id], function(err, result){
        if (err){ console.log("Greska: " + err); }
        else{ res.json(result); }
    })
});

router.put("/:id/poseta", function(req, res){
    let id = req.params.id;
    db.query("UPDATE vest SET broj_poseta = broj_poseta + 1 WHERE id = ?", [id], function(err, result){
        if (err){ console.log("Greska: " + err); }
        else{ res.json(result); }
    });
});

router.put("/:id", function(req, res){
    let id = req.params.id;
    let naslov = req.body.naslov;
    let tekst = req.body.tekst;
    let kategorija_id = req.body.kategorija_id;
    let korisnik = req.korisnik;

    db.query("SELECT * FROM vest WHERE id = ?", [id], function(err, result){
        if (err){ console.log("Greska: " + err); return; }
        if (result.length === 0){ return res.json({message: "Vest nije pronadjena"}); }
        
        let vest = result[0];
        if (korisnik.tip !== 'admin' && korisnik.id !== vest.korisnik_id){
            return res.json({message: "Nemate dozvolu za izmenu ove vesti"});
        }

        db.query("UPDATE vest SET naslov = ?, tekst = ?, kategorija_id = ? WHERE id = ?", 
        [naslov, tekst, kategorija_id, id], function(err, result){
            if (err){ console.log("Greska: " + err); }
            else{ res.json(result); }
        })
    });
});

router.delete("/:id", function(req, res){
    let id = req.params.id;
    let korisnik = req.korisnik;

    db.query("SELECT * FROM vest WHERE id = ?", [id], function(err, result){
        if (err){ console.log("Greska: " + err); return; }
        if (result.length === 0){ return res.json({message: "Vest nije pronadjena"}); }

        let vest = result[0];
        if (korisnik.tip !== 'admin' && korisnik.id !== vest.korisnik_id){
            return res.json({message: "Nemate dozvolu za brisanje ove vesti"});
        }

        db.query("DELETE FROM komentar WHERE vest_id = ?", [id], function(err, result){
            if (err){ console.log("Greska: " + err); return; }
            db.query("DELETE FROM vest_tag WHERE vest_id = ?", [id], function(err, result){
                if (err){ console.log("Greska: " + err); return; }
                db.query("DELETE FROM vest WHERE id = ?", [id], function(err, result){
                    if (err){ console.log("Greska: " + err); }
                    else{ res.json(result); }
                });
            });
        });
    });
});

module.exports = router;