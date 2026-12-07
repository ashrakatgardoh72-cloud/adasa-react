
import React, { useState } from 'react'
import logo from "../../img/logo.png";
import { Link } from 'react-router-dom';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const [open, setopen] = useState(false)

  return (
    <>

      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-[#161616]/95 backdrop-blur-xl border-b border-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex justify-between items-center h-20">

            <Link to="/" className="flex items-center gap-3 group">
              <div className='flex gap-3 justify-between items-center '>
                <div className='relative w-12 h-12 rounded-xl overflow-hidden group-hover:scale-105 transition-all duration-300'>
                  <img src={logo} className="w-full h-full" alt="شعار عدسة" />
                </div>
                <div className='flex flex-col '>
                  <span className="text-xl font-bold bg-linear-to-r from-white to-neutral-300 bg-clip-text text-transparent">عدسة</span>
                  <span className="text-xs text-orange-400/80 hidden sm:block tracking-wide">عالم التصوير الفوتوغرافي</span>
                </div>
              </div>
            </Link>


            <div className="hidden md:flex items-center">
              <div className='flex items-center bg-[#161616] rounded-full p-1.5 border border-[#262626]'>

                <NavLink to="/"  end className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-neutral-400 hover:text-white">الرئيسيه</NavLink>

                <NavLink to="blog" className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-neutral-400 hover:text-white">المدونه</NavLink>

                <NavLink to="about" className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-neutral-400 hover:text-white">من نحن</NavLink>

              </div>
            </div>


            <div className="hidden md:flex items-center gap-3">
              <button
                type="button"
                aria-label="بحث"
                className="p-3 text-neutral-500 hover:text-orange-500 hover:bg-[#161616] rounded-xl transition-all duration-300 border border-transparent hover:border-[#262626]"
              >
                <i className="fa-solid fa-magnifying-glass text-lg"></i>
              </button>

              <Link to="/blog" className="btn-primary text-sm">
                ابدأ القراءة
              </Link>
            </div>


        
            <button
              type="button"
              aria-label="القائمة"
              onClick={() => setopen(!open)}
              className="md:hidden p-3 text-neutral-400 hover:text-white rounded-xl transition-all duration-300"
            >
              <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'} text-lg`}></i>
            </button>

          </div>
     
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ${
              open ? 'max-h-80 pb-6' : 'max-h-0'
            }`}
          >
            <div className="bg-[#161616] backdrop-blur-xl rounded-2xl p-4 border border-[#262626]">
              <div className="flex flex-col space-y-1">

                <Link
                  to="/"
                  onClick={() => setopen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 bg-orange-500/10 text-orange-500 border border-orange-500/30"
                >
                  الرئيسيه
                </Link>

                <Link
                  to="/blog"
                  onClick={() => setopen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 text-neutral-400 hover:bg-[#1a1a1a] hover:text-white"
                >
                  المدونه
                </Link>

                <Link
                  to="about"
                  onClick={() => setopen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 text-neutral-400 hover:bg-[#1a1a1a] hover:text-white"
                >
                  من نحن
                </Link>

                <Link
                  to="blog"
                  onClick={() => setopen(false)}
                  className="btn-primary text-sm text-center mt-2"
                >
                  ابدأ القراءة
                </Link>

              </div>
            </div>
          </div>

        </div>
      </nav>

    </>
  )
}