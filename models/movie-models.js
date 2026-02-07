const createMovie = (movie) => {
    return {
        id: movie.id,
        title: movie.title,
        overview: movie.overview,
        background: movie.poster_path,
        rating: movie.vote_average
    }
}

module.exports = createMovie