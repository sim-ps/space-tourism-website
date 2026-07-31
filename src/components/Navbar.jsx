import hamIcon from '../assets/shared/icon-hamburger.svg'
import logo from '../assets/shared/logo.svg'
import closeIcon from '../assets/shared/icon-close.svg'
import { NavLink } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import clsx from 'clsx'

const NavBar = () => {
  const [isNavOpen, setisNavOpen] = useState(false) //mobile navigation

  const navLinks = [
    { to: '/', label: 'Home', number: '00', end: true, hideNumber: true }, //index
    { to: '/destination', label: 'Destination', number: '01' }, //destination
    { to: '/crew', label: 'Crew', number: '02' }, //crew
    { to: '/technology', label: 'Technology', number: '03' }, //technology
  ]

  return (
    <header className="p-6 md:p-0 md:ps-10 lg:py-10 lg:ps-16 flex items-center justify-between gap-10 lg:gap-16">
      <NavLink to="/">
        <img className="w-10 h-10 md:w-12 md:h-12" src={logo} alt="logo" />
      </NavLink>
      <button
        type="button"
        aria-expanded={isNavOpen}
        aria-controls="primary-navigation"
        aria-label={
          isNavOpen ? 'Close navigation menu' : 'Open navigation menu'
        }
        onClick={() => setisNavOpen(true)}
        id="hamBtn"
      >
        <img
          className="w-6 h-5 md:hidden"
          src={hamIcon}
          alt="mobile-nav-icon"
        />
      </button>
      <hr className="hidden xl:block absolute inset-0 top-22 left-50 w-[32%] z-50 text-white/50" />

      <nav
        id="primary-navigation"
        className={clsx(
          'transition-transform duration-300 md:translate-x-0 inset-y-0 right-0 absolute md:static flex flex-col items-stretch md:flex-row md:justify-end w-[254px] md:w-full lg:w-[60%] backdrop-blur-md bg-white/5 md:items-center gap-10 p-10 pe-0 md:p-10 text-preset-8 tracking-[2px] uppercase font-condensed',
          isNavOpen ? 'translate-0' : 'translate-x-full',
        )}
      >
        <button
          aria-label="Close navigation menu"
          onClick={() => setisNavOpen(false)}
          id="closeBtn"
          className="md:hidden ms-auto pe-10"
        >
          <img className="w-5 h-5" src={closeIcon} alt="close-btn-icon" />
        </button>

        {navLinks.map(({ to, label, number, end, hideNumber }) => (
          <NavLink
            key={label}
            to={to}
            end={end}
            className={({ isActive }) =>
              clsx('nav-link', isActive && 'nav-link-active')
            }
          >
            <span
              aria-hidden="true"
              className={clsx(hideNumber && 'md:hidden')}
            >
              {number}
            </span>{' '}
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default NavBar
