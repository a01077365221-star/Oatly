import React from 'react'
import logo from '../assets/images/logo.png';

function Header() {
  return (
    <>
        <header>
            <h1>
                <img src={logo} alt='THE ORIGINAL OATLY!' />
            </h1>
        </header>
    </>
  )
}

export default Header       