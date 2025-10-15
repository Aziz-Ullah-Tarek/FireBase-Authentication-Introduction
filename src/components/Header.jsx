import React from 'react';
import { NavLink } from 'react-router-dom';


const Header = () => {
    return (
        <nav >
          <div className="gap-8 p-4 bg-blue-300 text-white font-bold flex">
            <NavLink  to="/">Home</NavLink>
          <NavLink  to="/login">Login</NavLink>
          </div>
        </nav>
    );
};

export default Header;