import { useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
// import './Navbar.css';
function Navbar() {
  const [activeLink, setActiveLink] = useState('#Home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = [
    { href: '#Home', label: 'Home' },
    { href: '#AboutUs', label: 'About Us' },
    { href: '#OurServices', label: 'Our Services' },
    { href: '#Testimonials', label: 'Testimonials' },
  ];
  return (
    <nav className='fixed-top-0 left-0 right-0 bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100 shadow-sm'>
      <div
        id='navbar'
        className='w-full flex items-center justify-between  mx-auto px-4 sm:px-6 lg:px-8 md:h-20 h-16'
      >
        {/* {log} */}
        {/* <img src={logo} alt='Logo' /> */}
        <div className='flex items-center gap-1 cursor-pointer'>
          <div className='w-4 h-4 bg-blue-600 rounded-full opacity-75 hover:opacity-100 transition-opacity'></div>
          <div className='w-4 h-4 bg-red-600 -ml-2 rounded-full opacity-75 hover:opacity-100 transition-opacity'></div>
        </div>

        {/* {mobile munu buttons} */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className='md:hidden'
        >
          {isMenuOpen ? (
            <HiX className='size-6' />
          ) : (
            <HiMenu className='size-6' />
          )}
        </button>

        {/* {desktop nav items} */}

        <div className='hidden md:flex items-center gap-10'>
          {navLinks.map((link, index) => (
            <a
              href={link.href}
              key={index}
              className={`text-sm font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-blue-600 after:transition-all ${
                activeLink === link.href
                  ? 'text-blue-600 after:w-full'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => setActiveLink(link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* {get in touch button} */}
        <button className='hidden md:inline-block bg-blue-600 text-white text-sm font-medium px-6 py-2.5 rounded hover:bg-blue-700 transition-all  hover:shadow-lg hover:shadow-blue-100'>
          <a href=''>Get in Touch</a>
        </button>
      </div>
      {/* {mobile menu} */}
      {isMenuOpen && (
        <div className='md:hidden bg-white border-t border-gray-100 py-4 shadow-sm'>
          <div className='contaner mx-auto px-4 space-y-3'>
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                className={`block text-sm font-medium py-2 ${
                  activeLink === link.href
                    ? 'text-blue-600 '
                    : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => {
                  setActiveLink(link.href);
                  setIsMenuOpen(false);
                }}
              >
                {link.label}
              </a>
            ))}
            <button className='bg-blue-600 text-white text-sm font-medium px-6 py-2.5 rounded hover:bg-blue-700 transition-all  hover:shadow-lg hover:shadow-blue-100'>
              <a href=''>Get in Touch</a>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
