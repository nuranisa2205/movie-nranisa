const express = require('express')
const { searchMovie, getPopularMovies } = require('../controllers/movie-controllers')
const router = express.Router()

router.get('/', searchMovie)
router.get('/popular', getPopularMovies)

module.exports = router