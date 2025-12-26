const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');

const connectDB = require('./config/db');
connectDB();

const app = express();
const port = 9000;

/* ---------- MIDDLEWARE ---------- */
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

/* ---------- VIEW ENGINE ---------- */
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

/* ---------- ROUTES ---------- */
app.use('/admin', require('./routes/admin'));
app.use('/user', require('./routes/user'));
app.use('/movies', require('./routes/movie'));

/* ---------- LOGIN DEMO (ROLE COOKIE) ---------- */
app.get('/login/admin', (req, res) => {
    res.cookie('role', 'admin', { httpOnly: true });
    res.send('Admin Logged In');
});

app.get('/login/user', (req, res) => {
    res.cookie('role', 'user', { httpOnly: true });
    res.send('User Logged In');
});

app.get('/logout', (req, res) => {
    res.clearCookie('role');
    res.send('Logged Out');
});

/* ---------- SIMPLE COOKIE DEMO ---------- */
app.get('/set-cookie', (req, res) => {
    res.cookie("username", "Jinkal", {
        maxAge: 1000 * 60 * 10,
        httpOnly: true
    });
    res.send("Cookie Has Been Set");
});

app.get('/get-cookie', (req, res) => {
    const user = req.cookies.username;
    res.send("User Name is: " + user);
});

app.get('/delete-cookie', (req, res) => {
    res.clearCookie("username");
    res.send("Cookie Deleted");
});

/* ---------- DEFAULT ---------- */
app.get('/', (req, res) => res.redirect('/movies'));

/* ---------- SERVER ---------- */
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
