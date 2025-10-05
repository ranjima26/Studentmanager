
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Landingpage from './pages/Landingpage'
import Pagenotfound from './pages/Pagenotfound'
import { Routes,Route } from 'react-router-dom'
import Form from './pages/Form'



function App() {
  

  return (

    <>
    
      <Header/>

<Routes>
  <Route path='/' element={<Landingpage/>}/>
  <Route path='/form' element={<Form/>}/>
  <Route path='/*' element={<Pagenotfound/>}/>
  



</Routes>

      <Footer/>
    </>
  )
}

export default App
