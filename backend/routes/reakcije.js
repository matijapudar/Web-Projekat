const express = require("express");
const db = require("../database/db");
const router = express.Router();

router.get("/vest/:id", function(req, res){
    let id = req.params.id;
    db.query("SELECT tip, COUNT(*) as broj FROM vest_reakcija WHERE vest_id = ? GROUP BY tip", 
    [id], function(err, result){
        if (err){ console.log("Greska: " + err); }
        else{ res.json(result); }
    });
});

router.get("/komentar/:id", function(req, res){
    let id = req.params.id;
    db.query("SELECT tip, COUNT(*) as broj FROM komentar_reakcija WHERE komentar_id = ? GROUP BY tip", 
    [id], function(err, result){
        if (err){ console.log("Greska: " + err); }
        else{ res.json(result); }
    });
});

router.post("/vest/:id", function(req, res){
    let vest_id = req.params.id;
    let sesija_id = req.body.sesija_id;
    let tip = req.body.tip;

    db.query("SELECT * FROM vest_reakcija WHERE vest_id = ? AND sesija_id = ?", 
    [vest_id, sesija_id], function(err, result){
        if (err){ console.log("Greska: " + err); return; }
        
        if (result.length > 0) {
            if (result[0].tip === tip) {
                
                db.query("DELETE FROM vest_reakcija WHERE vest_id = ? AND sesija_id = ?",
                [vest_id, sesija_id], function(err, result){
                    if (err){ console.log("Greska: " + err); }
                    else{ res.json({message: "Reakcija uklonjena"}); }
                });
            } else {
                
                db.query("UPDATE vest_reakcija SET tip = ? WHERE vest_id = ? AND sesija_id = ?",
                [tip, vest_id, sesija_id], function(err, result){
                    if (err){ console.log("Greska: " + err); }
                    else{ res.json({message: "Reakcija promenjena"}); }
                });
            }
        } else {
            
            db.query("INSERT INTO vest_reakcija (vest_id, sesija_id, tip) VALUES (?, ?, ?)",
            [vest_id, sesija_id, tip], function(err, result){
                if (err){ console.log("Greska: " + err); }
                else{ res.json({message: "Reakcija dodata"}); }
            });
        }
    });
});

router.post("/komentar/:id", function(req, res){
    let komentar_id = req.params.id;
    let sesija_id = req.body.sesija_id;
    let tip = req.body.tip;

    db.query("SELECT * FROM komentar_reakcija WHERE komentar_id = ? AND sesija_id = ?", 
    [komentar_id, sesija_id], function(err, result){
        if (err){ console.log("Greska: " + err); return; }
        
        if (result.length > 0) {
            if (result[0].tip === tip) {
                db.query("DELETE FROM komentar_reakcija WHERE komentar_id = ? AND sesija_id = ?",
                [komentar_id, sesija_id], function(err, result){
                    if (err){ console.log("Greska: " + err); }
                    else{ res.json({message: "Reakcija uklonjena"}); }
                });
            } else {
                db.query("UPDATE komentar_reakcija SET tip = ? WHERE komentar_id = ? AND sesija_id = ?",
                [tip, komentar_id, sesija_id], function(err, result){
                    if (err){ console.log("Greska: " + err); }
                    else{ res.json({message: "Reakcija promenjena"}); }
                });
            }
        } else {
            db.query("INSERT INTO komentar_reakcija (komentar_id, sesija_id, tip) VALUES (?, ?, ?)",
            [komentar_id, sesija_id, tip], function(err, result){
                if (err){ console.log("Greska: " + err); }
                else{ res.json({message: "Reakcija dodata"}); }
            });
        }
    });
});

router.get("/top", function(req, res){
    db.query(
        "SELECT vest.id, vest.naslov, COUNT(*) as ukupno FROM vest_reakcija " +
        "JOIN vest ON vest_reakcija.vest_id = vest.id " +
        "GROUP BY vest.id, vest.naslov " +
        "ORDER BY ukupno DESC LIMIT 3",
        function(err, result){
            if (err){ console.log("Greska: " + err); }
            else{ res.json(result); }
        }
    );
});
module.exports = router;