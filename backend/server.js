const express = require('express');
const cors = require('cors');
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Qazxsw1234%',
    port: 3306,
    database: "klienci"

});

db.connect((err,result) => {
    if(err){
        console.log("=== Błąd połączenia z bazą ===", err);
        process.exit(0);
    }

    if(result){
        console.log("=== Połączenie z bazą OK ===", result);
    }
})

app.get('/zbazy', (req,res) => {

    const sql = "SELECT * FROM kontakty";

    db.query(sql,(err, result) => {
        if(err){
            console.log("Błąd query", err)
            return res.status(500).json({error: err})
        }

        console.log("Query ok", result)
        //return res.status(200).json({message: result})
        return res.json(result);

    })
})


app.listen(3000, ()=>{
    console.log("Server started on port 3000");
})
