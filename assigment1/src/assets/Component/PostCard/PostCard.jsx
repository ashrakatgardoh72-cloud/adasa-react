import React from 'react'
import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
    const date = new Date(post.date).toLocaleDateString("ar-EG", {
  day: "numeric",
  month: "long",
  year: "numeric",
});
    return (
        <>

            <Link to={'/blog/' + post.slug} className='group relative bg-[#161616] rounded-3xl overflow-hidden border border-[#262626] hover:border-orange-500/30 transition-all duration-500'>
                <div className='grid md:grid-cols-2 gap-0'>
                    <div className='relative h-72 md:h-100 overflow-hidden'>
                        <img src={post.image} alt={post.title} className='property_img' />
                        <div className='absolute top-4 right-4'>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-linear-to-r from-orange-500 to-yellow-500 text-white text-xs font-semibold rounded-full">
                                <i className="fa-solid fa-star"></i>
                                مميز
                            </span>
                        </div>
                    </div>
                    <div className='p-8 md:p-10 flex flex-col justify-center bg-[#161616]'>
                        <div className='flex items-center gap-3 mb-4'>
                            <span className='px-3 py-1  bg-orange-500/10 text-orange-500 text-xs font-semibold rounded-full border border-orange-500/20'>{post.category}</span>
                            <span className='flex items-center gap-1 text-sm text-neutral-500'>
                                <i className="fa-regular fa-clock"></i>
                                {post.readTime}
                            </span>
                        </div>
                        <h3 className='text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors duration-300 leading-tight'>   {post.title}</h3>
                        <p className='text-neutral-400 mb-6 line-clamp-3 leading-relaxed'> {post.excerpt}</p>

                        <div className="flex items-center justify-between mt-auto">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <img
                                        src={post.author.avatar}
                                        alt={post.author.name}
                                        className="property_avatar"
                                    />
                                    <div className="absolute -bottom-1 left-1 w-4 h-4 bg-orange-500 rounded-full border-2 border-[#161616]"></div>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white"> {post.name}</p>
                                    <p className="text-xs text-neutral-500">  {date}</p>
                                </div>
                            </div>
                            <span className="inline-flex items-center gap-2 text-orange-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                                اقرأ المقال
                                <i className="fa-solid fa-arrow-right-long w-5 h-5 rotate-180"></i>
                            </span>
                        </div>

                    </div>
                </div>

            </Link>




        </>
    )
}
