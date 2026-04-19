import React from 'react'
import Loader from 'react-loader-spinner'
import MovieCard from '../MovieCard'
import NavBar from '../NavBar'
import Pagination from '../Pagination'
import './index.css'

class TopRated extends React.Component {
  state = {isLoading: true, topRatedMovieResponse: {results: [], totalPages: 0}}

  componentDidMount() {
    this.getTopRatedMoviesResponse()
  }

  getUpdatedData = responseData => ({
    totalPages: responseData.total_pages,
    totalResults: responseData.total_results,
    results: responseData.results.map(eachMovie => ({
      id: eachMovie.id,
      posterPath: `https://image.tmdb.org/t/p/w500${eachMovie.poster_path}`,
      voteAverage: eachMovie.vote_average,
      title: eachMovie.title,
    })),
  })

  getTopRatedMoviesResponse = async (page = 1) => {
    this.setState({isLoading: true})
    const API_KEY = 'f32b79895b21468afbdd6d5342cbf3da'
    const apiUrl = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`
    const response = await fetch(apiUrl)
    const data = await response.json()
    const newData = this.getUpdatedData(data)
    this.setState({isLoading: false, topRatedMovieResponse: newData})
  }

  render() {
    const {isLoading, topRatedMovieResponse} = this.state
    const {results, totalPages} = topRatedMovieResponse

    return (
      <>
        <NavBar />
        <div className="route-page-body">
          {isLoading ? (
            <div className="loader-container" data-testid="loader">
              <Loader type="TailSpin" color="#032541" />
            </div>
          ) : (
            <ul className="row p-0 ms-0 me-0 mt-3 list-unstyled">
              {results.map(movie => (
                <MovieCard key={movie.id} movieDetails={movie} />
              ))}
            </ul>
          )}
        </div>
        <Pagination totalPages={totalPages} apiCallback={this.getTopRatedMoviesResponse} />
      </>
    )
  }
}

export default TopRated