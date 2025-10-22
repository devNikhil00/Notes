import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex flex-row space-x-4 justify-center p-2 text-blue-600'>
     <NavLink to="/">Home</NavLink>
     <NavLink to="/pastes">Pastes</NavLink>
    </div>
  )
}

export default Navbar
