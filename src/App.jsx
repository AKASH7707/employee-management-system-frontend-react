import React ,{ useState } from 'react'
import './App.css'
import Header from './Header'
import Home from './Home'
import { Route, Routes } from 'react-router-dom'

function App() {


  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
      </Routes>
    </>
  )
}

export default App
