import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header>
        <nav className='nav nav-pills container-fluid p-3 bg-dark-subtle'>
            <Link className='nav-link active' to={"/"}>Home</Link>
        </nav> 
    </header>
  )
}

export default Header