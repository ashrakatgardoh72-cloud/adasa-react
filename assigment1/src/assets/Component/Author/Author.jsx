import React from 'react'

import { Link } from 'react-router';
export default function Author({author}) {

  return (
    <>
      <div className='group bg-[#161616] rounded-2xl p-6 text-center border border-[#262626] hover:border-orange-500/30 transition-all duration-300'>
                <div className='relative inline-block mb-4'>
                  <img src={author.avatar} alt={author.name} className='w-24 h-24 rounded-full object-cover ring-4 ring-[#262626] group-hover:ring-orange-500/30 transition-all' />
                  <div className='absolute -bottom-1 -right-1 w-6 h-6 bg-orange-500 rounded-full border-2 border-[#161616] flex items-center justify-center'>
                    <i className="fa-solid fa-check text-2xs text-white"></i>
                  </div>
                </div>
                <h3 className='font-bold text-white text-lg'> {author.name}</h3>
                <p className='text-orange-500 text-sm font-medium mb-4'>{author.role} </p>
                    <div className='flex justify-center gap-4'>
                      <Link to={'#'} className='w-10 h-10 bg-[#262626] rounded-xl flex items-center justify-center text-neutral-500 hover:bg-orange-500 hover:text-white transition-colors'>
                    <i className="fa-brands fa-x-twitter text-xl"></i>
                  </Link>
               
                  <Link to={'#'} className='w-10 h-10 bg-[#262626] rounded-xl flex items-center justify-center text-neutral-500 hover:bg-orange-500 hover:text-white transition-colors'>
                    <i className="fa-brands fa-github text-xl"></i>
                  </Link>

                     <Link to={'#'} className='w-10 h-10 bg-[#262626] rounded-xl flex items-center justify-center text-neutral-500 hover:bg-orange-500 hover:text-white transition-colors'>
                    <i className="fa-brands fa-linkedin text-xl"></i>
                  </Link>
              
                </div>
              </div>
    
    </>
  )
}
