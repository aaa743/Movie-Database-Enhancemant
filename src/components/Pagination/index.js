import React from 'react'
import './index.css'

class Pagination extends React.Component {
  state = {
    pageNo: 1,
  }

  onNextPage = () => {
    const {apiCallback, totalPages} = this.props
    const {pageNo} = this.state
    if (pageNo < totalPages) {
      this.setState(
        prevState => ({pageNo: prevState.pageNo + 1}),
        () => apiCallback(this.state.pageNo),
      )
    }
  }

  onPrevPage = () => {
    const {apiCallback} = this.props
    const {pageNo} = this.state
    if (pageNo > 1) {
      this.setState(
        prevState => ({pageNo: prevState.pageNo - 1}),
        () => apiCallback(this.state.pageNo),
      )
    }
  }

  render() {
    const {pageNo} = this.state
    const {totalPages = 1} = this.props

    return (
      <div className="mb-3 d-flex justify-content-center align-items-center">
        <button type="button" className="control-btn" onClick={this.onPrevPage}>
          Prev
        </button>
        <p className="page-no">{pageNo}</p>
        <button type="button" className="control-btn" onClick={this.onNextPage}>
          Next
        </button>
      </div>
    )
  }
}

export default Pagination