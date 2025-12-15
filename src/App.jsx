import React from 'react'

import { BrowserRouter as Router, Routes, Route ,useLocation} from 'react-router-dom'
  
import Header from './Components/Header'
import Footer from './Components/Footer'
import Contact from './Pages/Contact'
import About from './Pages/About'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Sidebar from './Components/Sidebar'
import AdminDashBoard from './Dashboard/AdminDashBoard'


const Layout=()=>{
  
  const location = useLocation();
  const hide=['/login','/signup']
  const  hideLayout=hide.includes(location.pathname)
  
  return(
    <>
    {!hideLayout && <Header />}
    <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
        <Route path='/login' element={<Login />}/>
        <Route path='/admindashboard' element={<AdminDashBoard/>}/>
        <Route path='/sidebar' element={<Sidebar/>}/>
    </Routes>
    {!hideLayout && <Footer />}
    <div>
      <TodoList/>
    </div>
    </>
  )
}


const App = () => {
  return (
    <div>
      <Router>
        <Layout />
      </Router>
    </div>
  )
}

export default App