import {createContext} from 'react'

const SearchMoviesContext = createContext({
  searchInput: '',
  searchResponse: {results: [], totalPages: 0},
  apiStatus: 'INITIAL',
  onChangeSearchInput: () => {},
  onTriggerSearchingQuery: () => {},
})

export default SearchMoviesContext