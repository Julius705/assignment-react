import {BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from "./pages/home/Home"
import About from "./pages/about/About"
import Services from "./pages/services/Services"
const App = () => {
  return (
    <div>
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Home/>}/>
       <Route path='/About' element={<About/>}/>
        <Route path='/Services' element={<Services/>}/>
     </Routes>
     </BrowserRouter>
    </div>
  )
}

export default App