import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Navbar from './components/NavBar'
import Home from './components/Home'
import Pastes from './components/Pastes'
import Viewpaste from './components/Viewpaste'


const router = createBrowserRouter([
  {
    path: '/',
    element: <div>
     <Navbar />
     <Home />
    </div>,
  },
   {
    path: '/pastes',
     element: <div>
     <Navbar />
     <Pastes />
    </div>,
  },
   {
    path: '/pastes/:id',
    element: <div>
      <Navbar />
      <Viewpaste />
    </div>,
  },
])

function App() {
  return (
  <>
    <RouterProvider router={router} />
  </>
  )
}

export default App
