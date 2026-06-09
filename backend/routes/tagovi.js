const express = require("express");
const db = require("../database/db");
const router = express.Router();

router.get("/vest/:naziv", function(req, res){
    let naziv = req.params.naziv;
    let stranica = parseInt(req.query.stranica) || 1;
    let limit = 5;
    let offset = (stranica - 1) * limit;

    db.query("SELECT COUNT(*) as ukupno FROM vest JOIN vest_tag ON vest.id = vest_tag.vest_id JOIN tag ON vest_tag.tag_id = tag.id WHERE tag.naziv = ?",
    [naziv], function(err, count){
        if (err){ console.log("Greska: " + err); return; }
        db.query("SELECT vest.* FROM vest JOIN vest_tag ON vest.id = vest_tag.vest_id JOIN tag ON vest_tag.tag_id = tag.id WHERE tag.naziv = ? LIMIT ? OFFSET ?", 
        [naziv, limit, offset], function(err, result){
            if (err){ console.log("Greska: " + err); }
            else{ res.json({vesti: result, ukupno: count[0].ukupno, stranica, limit}); }
        });
    });
});

router.get("/:vestId", function(req, res){
    let vestId = req.params.vestId;
    db.query("SELECT tag.naziv FROM tag JOIN vest_tag ON tag.id = vest_tag.tag_id WHERE vest_tag.vest_id = ?", 
    [vestId], function(err, result){
        if (err){ console.log("Greska: " + err); }
        else{ res.json(result); }
    })
});

router.post("/", function(req,res){
    let naziv = req.body.naziv;
    let vest_id = req.body.vest_id;
    
    db.query("SELECT * FROM tag WHERE naziv = ?", [naziv], function(err, result){
        if (err){ console.log("Greska: " + err); return; }
        
        if (result.length > 0) {
            db.query("INSERT INTO vest_tag (vest_id, tag_id) VALUES (?, ?)", 
            [vest_id, result[0].id], function(err, result2){
                if (err){ console.log("Greska: " + err); }
                else{ res.json(result2); }
            });
        } else {
            db.query("INSERT INTO tag (naziv) VALUES (?)", [naziv], function(err, result){
                if (err){ console.log("Greska: " + err); }
                else{
                    db.query("INSERT INTO vest_tag (vest_id, tag_id) VALUES (?, ?)", 
                    [vest_id, result.insertId], function(err, result2){
                        if (err){ console.log("Greska: " + err); }
                        else{ res.json(result2); }
                    });
                }
            });
        }
    });
});

router.delete("/:vestId", function(req, res){
    let vestId = req.params.vestId;
    db.query("DELETE FROM vest_tag WHERE vest_id = ?", [vestId], function(err, result){
        if (err){ console.log("Greska: " + err); }
        else{ res.json(result); }
    });
});

router.get("/procitaj-jos/:vestId", function(req, res){
    let vestId = req.params.vestId;
    db.query(
        "SELECT DISTINCT vest.* FROM vest " +
        "JOIN vest_tag ON vest.id = vest_tag.vest_id " +
        "JOIN tag ON vest_tag.tag_id = tag.id " +
        "WHERE tag.id IN (SELECT tag_id FROM vest_tag WHERE vest_id = ?) " +
        "AND vest.id != ? LIMIT 3",
        [vestId, vestId], function(err, result){
            if (err){ console.log("Greska: " + err); }
            else{ res.json(result); }
        }
    );
});

module.exports = router;