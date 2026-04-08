import React from 'react';
import { NavLink } from 'react-router';
import './Nav.css';
import { Link } from 'react-router';

const Navbar = () => {
  const navLink = (
    <nav>
      <ul className="flex gap-5 items-center">
        <li>
          <NavLink
            className="btn btn-outline btn-success hover:text-base-100 duration-300"
            to="/"
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            className="btn btn-outline btn-success hover:text-base-100 duration-300"
            to="/books"
          >
            Listed Books
          </NavLink>
        </li>
        <li>
          <NavLink
            className="btn btn-outline btn-success hover:text-base-100 duration-300"
            to="/page-to-read"
          >
            Pages to Read
          </NavLink>
        </li>
      </ul>
    </nav>
  );

  return (
    <div className="nav-sction shadow-sm sticky top-0 z-9999 bg-base-100">
      <div className="my-container flex justify-between w-full items-center py-4">
        <div>
          <Link to="/">
            <span className="text-2xl font-bold uppercase">Book vibe</span>
          </Link>
        </div>
        {navLink}
        <div className="flex gap-2.5 items-center justify-between">
          <button className="btn btn-success text-base-100">Sing in</button>
          <button className="btn btn-accent text-base-100">Sing up</button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
