import React from 'react'
import "./SearchBox.css";

const SearchBox = () => {

  return (
    <form className='search-container' action="https://www.google.com/">
        <input 
            type="text"
            placeholder='Search...'
            autoComplete='off'
            autoFocus
        />
    </form>
  )
}

export default SearchBox;