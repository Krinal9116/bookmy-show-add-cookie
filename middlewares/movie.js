const { isAdmin, isUser } = require('../middlewares/auth');

// User Routes
router.get('/', isUser, movieCtl.indexPage);
router.get('/movieDetails/:id', isUser, movieCtl.getMovieDetails);

// Admin Routes
router.get('/addMovie', isAdmin, movieCtl.createMovieForm);
router.post('/addNewMovie', isAdmin, upload.single('poster'), movieCtl.createMovie);
router.get('/edit/:id', isAdmin, movieCtl.editMovieForm);
router.post('/update/:id', isAdmin, upload.single('poster'), movieCtl.updateMovie);
router.get('/delete/:id', isAdmin, movieCtl.deleteMovie);
router.get('/viewAllMovie', isAdmin, movieCtl.getAllMovies);
