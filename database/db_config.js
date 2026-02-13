var mysql=require('mysql');

var db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"GSA119ABILLY"
});

db.connect(function(err){
    if(err) throw err;
    console.log("database anda sudah terhubung");
})

module.exports=db;