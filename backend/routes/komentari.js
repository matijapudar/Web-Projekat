const express = require("express");
const db = require("../database/db");
const router = express.Router();

router.get("/:vestId", function(req,res){
    let vestId = req.params.vestId;
    db.query("SELECT * FROM komentar WHERE vest_id = ? ORDER BY datum DESC", [vestId], function(err,result){
        if (err){
            console.log("Greska: " + err);
        }
        else{
            res.json(result);
        }
    })
})

router.post("/", function(req, res){
    let ime_autora = req.body.ime_autora;
    let tekst = req.body.tekst;
    let vest_id = req.body.vest_id;
    db.query("INSERT INTO komentar (ime_autora, tekst, vest_id) VALUES (?, ?, ?)", 
    [ime_autora, tekst, vest_id], function(err, result){
        if (err){
            console.log("Greska: " + err);
        }
        else{
            res.json(result);
        }
    })
});

module.exports = router;