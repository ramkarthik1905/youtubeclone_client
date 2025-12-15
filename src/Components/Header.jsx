import React from 'react'
import {Link, useNavigate} from 'react-router-dom'

const Header = () => {
    const navigate = useNavigate()
    return (
        <div>
            <header className="font-mono flex justify-around border-b shadow-2xl bg-black text-amber-50">
                <div className="py-5">
                    <h1 className="transition duration-700 hover:scale-150 h-24">
                        Youtube
                    </h1>
                </div>
                <header>
  <label for="site-search">Search the site:</label>
  <input type="search" id="site-search" name="q" />
  <button>Search</button>
</header>
                <ul className="py-5 flex justify-center gap-x-10">
                    <li><Link to='/' className="transition duration-700 ease-in-out hover:text-amber-600">Home</Link></li>
                    <li><Link to='/about' className="transition duration-700 ease-in-out hover:text-amber-600">About</Link></li>
                    <li><Link to='/contact' className="transition duration-700 ease-in-out hover:text-amber-600">Contact</Link></li>
                </ul>
                
                <li className='list-none py-5 cursor-pointer' onClick={()=>{navigate("/login")}}>
                    Login
                </li>
            </header>
        </div>
    )
}

export default Header