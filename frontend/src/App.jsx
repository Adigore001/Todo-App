import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Indexpage from './pages/Indexpage'
import Loginpage from './pages/Loginpage'
import Registerpage from './pages/Registerpage'
import Dashboard from './pages/Dashboard'
import AddTask from './pages/AddTask'
import EditTask from './pages/EditTask'


const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path='/' element={<Indexpage />} />
        <Route path='/login' element={<Loginpage />} />
        <Route path='/register' element={<Registerpage />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/add-task' element={<AddTask />} />
        <Route path='/edit-task/:id' element={<EditTask />} />


      </Routes>
    </BrowserRouter>
  )
}

export default App
