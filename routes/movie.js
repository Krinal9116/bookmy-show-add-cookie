const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

const movieCtl = require('../controller/movieController');
const { isAdmin, isUser } = require('../middlewares/auth');

/* Multer */
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'public/uploads'),
    filename: (req, file, cb) =>
        cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

/* ---------- USER ---------- */
router.get('/', isUser, movieCtl.indexPage);
router.get('/movieDetails/:id', isUser, movieCtl.getMovieDetails);

/* ---------- ADMIN ---------- */
router.get('/addMovie', isAdmin, movieCtl.createMovieForm);
router.post('/addNewMovie', isAdmin, upload.single('poster'), movieCtl.createMovie);

router.get('/viewAllMovie', isAdmin, movieCtl.getAllMovies);
router.get('/edit/:id', isAdmin, movieCtl.editMovieForm);
router.post('/update/:id', isAdmin, upload.single('poster'), movieCtl.updateMovie);
router.get('/delete/:id', isAdmin, movieCtl.deleteMovie);

module.exports = router;
