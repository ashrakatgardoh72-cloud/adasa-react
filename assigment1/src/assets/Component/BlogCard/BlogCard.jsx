import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function BlogCard({ blog, viewMode }) {
    const date = new Date(blog.date).toLocaleDateString("ar-EG", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    const isList = viewMode === 'list'

    if (isList) {
        return (
            <Link to={`/blog/${blog.slug}`} className='group flex flex-col md:flex-row bg-[#161616] rounded-2xl border border-[#262626] hover:border-orange-500/30 transition-all duration-500 overflow-hidden'>
                <div className='relative w-full md:w-72 lg:w-80 h-52 md:h-auto shrink-0 overflow-hidden'>
                    <img src={blog.image} alt={blog.title} className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' />
                    <div className='absolute inset-0 bg-linear-to-l from-[#161616]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                </div>
                <div className='flex-1 p-6 flex flex-col justify-center'>
                    <div className='flex flex-wrap items-center gap-3 mb-3'>
                        <span className='px-3 py-1 bg-orange-500/10 text-orange-500 text-xs font-semibold rounded-full border border-orange-500/20'>{blog.category}</span>
                        <span className='flex items-center gap-1 text-sm text-neutral-500'>
                            <i className="fa-regular fa-clock"></i>
                            {blog.readTime}
                        </span>
                        <span className='flex items-center gap-1 text-sm text-neutral-500'>
                            <i className="fa-regular fa-calendar-minus"></i>
                            {date}
                        </span>
                    </div>
                    <h3 className='text-xl lg:text-2xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2'>{blog.title}</h3>
                    <p className='text-neutral-400 mb-5 line-clamp-2 text-sm leading-relaxed'>     {blog.excerpt}</p>
                    <div className='flex items-center justify-between mt-auto'>
                        <div className='flex items-center gap-3'>
                            <img src={blog.author.avatar} alt={blog.author.name} className='property_avatar' />
                            <div>
                                <p className='text-sm font-semibold text-white'>
                                    {blog.author.name}
                                </p>
                                <p className='text-xs text-neutral-500'>{blog.author.role}</p>
                            </div>
                        </div>
                        <span className='hidden sm:inline-flex items-center gap-2 text-orange-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300'>اقرأ المقال
                            <i class="fa-solid fa-arrow-right-long w-5 h-5 rotate-180"></i>
                        </span>
                    </div>
                </div>
            </Link>
        )
    }
    return (
        <>
      <Link to={`/blog/${blog.slug}`} className='card group overflow-hidden'>
                <div className='relative h-52 overflow-hidden'>
                    <img src={blog.image} alt={blog.title} />
                    <div className='absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
                    <div className='absolute top-4 right-4'>
                        <span className='px-3 py-1 bg-[#0a0a0a]/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-[#333333]'>{blog.category}</span>
                    </div>
                </div>
                <div className='p-6'>
                    <div className='flex items-center gap-3 text-sm text-neutral-500 mb-3'>
                        <span className='flex items-center gap-1'>
                            <i className="fa-regular fa-clock"></i>
                            {blog.readTime}
                        </span>
                        <span className='w-1 h-1 bg-neutral-600 rounded-full'></span>
                        <span>  {date}</span>
                    </div>
                    <h3 className='text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 leading-tight'>{blog.title}</h3>
                    <p className='text-neutral-400 mb-5 line-clamp-2 text-sm leading-relaxed'>{blog.excerpt}</p>
                    <div className='flex items-center justify-between pt-4 border-t border-[#262626]'>
                        <div className='flex items-center gap-3'>
                            <img src={blog.author.avatar} alt={blog.author.name} className='property_avatar' />
                            <div>
                                <p className='text-sm font-medium text-white'> {blog.author.name}</p>
                                <p className='text-xs text-neutral-500'> {blog.author.role}</p>
                            </div>
                        </div>
                        <div className='w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent'>
                            <span><i className="fa-solid fa-angle-right w-4 h-4 text-orange-500 group-hover:text-white transition-colors duration-300 rotate-180"></i></span>
                        </div>
                    </div>
                </div>
        </Link>

        </>
    )
}
