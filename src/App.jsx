
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Footer from './pages/Footer'
import Header from './pages/Header'

function App() {
 

  return (
    <>
  <Header/>
    <Routes>

      <Route path='/' element={<Home/>} />
    </Routes>

  <Footer/>
    
    </>
  )
}

export default App
