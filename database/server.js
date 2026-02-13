var express = require('express');
var bodyParser = require('body-parser');
var bcrypt = require('bcrypt');
var db = require('./db');

var app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));


// ================= PAGE ROUTES =================
app.get('/login', (req, res) => {
    res.sendFile(__dirname + '/public/login.html');
});

app.get('/register', (req, res) => {
    res.sendFile(__dirname + '/public/register.html');
});
app.get('/game', (req, res) => {
    res.sendFile(__dirname + '/public/game.html');
});


// ================= REGISTER =================
app.post('/registerproses', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.send("Data tidak lengkap");
    }

    try {
        const hashPassword = await bcrypt.hash(password, 10);

        const sql = "INSERT INTO akuns (username, password) VALUES ?";
        const values = [[username, hashPassword]];

        db.query(sql, [values], function (err, result) {
            if (err) {
                return res.send("Error saat registrasi: " + err.message);
            }

            // 👉 redirect ke login + notifikasi
            res.redirect('/login?success=register');
        });
    } catch (err) {
        res.send("Terjadi kesalahan server");
    }
});


// ================= LOGIN =================
app.post('/loginproses', (req, res) => {
    var { password } = req.body;

    var sql = "SELECT * FROM akuns WHERE username = ?";
    db.query(sql, [username], async (err, result) => {
        if(err) throw err;

        if(result.length === 0){
            return res.send("Email tidak ditemukan");
        }

        var akuns = result[0];
        var isMatch = await bcrypt.compare(password, akuns.password);

        if(isMatch){
            res.send(`Login berhasil. Selamat datang ${akuns.username}`);
        } else {
            res.send("Password salah");
        }
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
