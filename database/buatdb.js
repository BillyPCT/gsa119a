var db= require("./db_config");

const sql= "CREATE DATABASE GSA119ABILLY";

db.query(sql,function (err,result){
    if(err) throw err;
    console.log("selamat anda sudah bikin database");
});