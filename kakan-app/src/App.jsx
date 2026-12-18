
import './App.css'
import Home from './Home'
import About from './About'
import Services from './Services'


function App() {
 if(window.location.pathname==='/'){
  return<Home/>
 }else if(window.location.pathname==='/About'){
  return<About/>
 }else if(window.location.pathname==='/Services'){
  return<Services/>
 }else{
    return<contect/> 
}
}

export default App
