
import './App.css'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import View from './components/View'
import Add from './components/Add'

function App() {
  

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/Add' element={<Add/>}/>
        <Route path='/Add/:id' element={<Add/>}/>
        <Route path='/View' element={<View/>}/>
        
      </Routes>

    </>
  )
}

export default App
