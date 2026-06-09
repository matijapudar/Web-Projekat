const mysql = require("mysql2");

const connection = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"matija",
    database:"web_projekat"
});

connection.connect((err)=>{
    if (err){
        console.log("Greska pri povezivanju sa bazom: " + err);
        return;
    }
    console.log("Uspesno povezivanje sa bazom!");
})

module.exports = connection;