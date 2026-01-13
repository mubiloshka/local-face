import React from 'react'
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import logo from './assets/logo.png';
import navicon from './assets/navicon.png';
import { Link, Outlet } from 'react-router-dom';
const App = () => {
  return (
    <div >
       {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-sm z-50 border-b border-amber-900/20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
         <img src={logo} alt=""  className='w-[192px] h-[31px]'/>
          
          <ul className="flex gap-8 text-sm list-none ">
          <Link to="/home">  <li  className="hover:text-amber-500  text-white transition">Home </li></Link>
            <li  className="hover:text-amber-500  text-white transition">Shop</li>
            <Link to="/about"><li  className="hover:text-amber-500  text-white transition">About us </li></Link>
            <Link to="/services"><li  className="hover:text-amber-500  text-white transition">Services</li></Link>
            <li  className="hover:text-amber-500  text-white transition">Blog</li>
          </ul>

          <div className="flex gap-4 text-sm">
           <img src={navicon} alt=""  className='h-[32px] w-[200px]'/>
          </div>
        </div>
      </nav>
      <Outlet/>
    </div>
  )
}

export default App
