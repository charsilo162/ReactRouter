import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import {assets} from '../assets/assets';
export const Navbar = () => {
    return (
    
          <header className="sticky top-0 z-50 bg-[#E9E4DD] flex justify-between items-center px-8 py-6 shadow-sm">
        <h1 className="text-xl font-bold">#VANLIFE</h1>

        <nav className="space-x-6 text-sm">
          <NavLink className={({isActive}) => isActive ? "font-semibold underline" : null} to="/" >Host</NavLink>
          {/* <NavLink className={({isActive}) => isActive ? "font-semibold underline" : null} to="about">About</NavLink> */}
          <NavLink className={({isActive}) => isActive ? "font-semibold underline" : null} to="/vans">Vans</NavLink>
          <NavLink className={({isActive}) => isActive ? "font-semibold underline" : null} to="/host">Host</NavLink>
          <NavLink className={({isActive}) => isActive ? "font-semibold underline" : null} to="/host/income">Income</NavLink>
        </nav>
      </header>
    );
}