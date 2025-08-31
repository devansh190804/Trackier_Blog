import React, { useState } from 'react'
import {assets} from '../assets/assets.js'
import { Link, Outlet } from 'react-router-dom'
import logo from "../assets/Trackier_Logo-1.png"
import "../index.css"

const Navbar = () => {

  const[searchBoxVisibility, setSearchBoxVisibility] = useState(true)

  return (
    <>
     <nav className='navbar'>

        <Link to="/" className="flex-none">
       <img src={logo} alt="logo" className='w-60'/>    
        </Link>
        
        <div className={' md:show absolute bg-white w-full left-0 top-full mt-0.5 border-b border-gray-200 py-4 px-[5vw] md:border-0 md:block md:relative md:inset-0 md:p-0 ' + ( searchBoxVisibility ? "show" : "hide" ) }>
             <input 
                 type="text"
                 placeholder='Search'
                 className='w-full md:w-auto bg-gray-200 p-4 pl-6 pr-[12%] md:pr-6 rounded-full placeholder:text-dark-grey md:pl-12 '
             />

           <i className="fi fi-rr-search absolute right-[10%] md:pointer-events-none md:left-5 top-1/2 -translate-y-1/2 text-xl text-dark-gray-500"></i>
        </div>
        
        <div className='flex items-center gap-3 md:gap-6 ml-auto'>
             <button onClick={()=>setSearchBoxVisibility(currentVal => !currentVal)} className='md:hidden bg-gray-200 w-12 h-12 rounded-full flex items-center justify-center'>
                <i className="fi fi-rr-search text-xl"></i>
             </button>
     
         <Link to="/editor" className='hidden md:flex gap-2 link'>
             <i className="fi fi-rr-file-edit"></i>
             <p>Write</p>
         </Link>
     
         <Link to="/signin" className='btn-dark py-2'>
             Sign In
         </Link>

         <Link to="/signup" className='btn-light py-2 hidden md:block'>
             Sign Up
         </Link>
        </div>

        </nav>
  
       <Outlet />
    </>
  )
}

export default Navbar