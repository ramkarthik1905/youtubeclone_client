/*import React from 'react'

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
        <Route path='/home' element={<Home />}/>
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

import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import Header from './Components/Header';
import Footer from './Components/Footer';
import Contact from './Pages/Contact';
import About from './Pages/About';
import Home from './Pages/Home/Home';
import Login from './Pages/Login';
import Sidebar from './Components/Sidebar/Sidebar';
import AdminDashBoard from './Dashboard/AdminDashBoard';

const Layout = () => {
  const location = useLocation();
  const hide = ['/login', '/signup'];
  const hideLayout = hide.includes(location.pathname);

  return (
    <>
      {!hideLayout && <Header />}

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/home' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} />
        <Route path='/admindashboard' element={<AdminDashBoard />} />
        <Route path='/sidebar' element={<Sidebar />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <Router>
      <Layout />
    </Router>
  );
};

export default App;

import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import {Route, Routes} from 'react-router-dom'
import Home from './Pages/Home/Home'

const App=()=>{
  return(
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home sidebar={sidebar}/>}/>
        <Route path='/video/:categoryId/:videoId' element={<Video/>}/>
      </Routes>
    </div>
  )
}
export default App


import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './Components/Navbar/Navbar';
import Home from './Pages/Home/Home';
import Video from './Pages/Video/Video';

const App = () => {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/video/:categoryId/:videoId' element={<Video />} />
      </Routes>
    </Router>
  );
};

export default App;
*/

import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './Components/Navbar/Navbar';
import Home from './Pages/Home/Home';
import Video from './Pages/Video/Video';

const App = () => {
  return (
    
      <div>
        <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/video/:categoryId/:videoId' element={<Video />} />
        
      </Routes>
      </div>
      
    
  );
};

export default App;
