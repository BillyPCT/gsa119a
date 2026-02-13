const db=require("./db_config");

const sql = `CREATE TABLE AKUNS(
ID int not null AUTO_INCREMENT,
username varchar (255),
password varchar (255),
PRIMARY KEY(id)
)`;

db.query(sql,function (err,result){
    if(err) throw err;
    console.log("selamat anda sudah bikin table");
});
