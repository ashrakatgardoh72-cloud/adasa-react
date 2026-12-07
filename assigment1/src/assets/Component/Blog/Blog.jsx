
import React from 'react'
import data from "../../../data/blog.json";
import { useState, useEffect } from 'react';
import BlogCard from '../BlogCard/BlogCard';


export default function Blog() {
  const [search, setSearch] = useState('')
    const params = new URLSearchParams(window.location.search)
  const [selectedCategory, setSelectedCategory] = useState(params.get('category') || 'all')
  const [viewMode, setViewMode] = useState('grid')
  const [currentPage, setCurrentPage] = useState(1)
  const POSTS_PER_PAGE = 6

  const resetFilters = () => {
    setSearch('')
    setSelectedCategory('all')
  }

  const categories = [
    { value: 'all', name: 'جميع المقالات' },
    { value: 'إضاءة', name: 'إضاءة' },
    { value: 'بورتريه', name: 'بورتريه' },
    { value: 'مناظر طبيعية', name: 'مناظر طبيعية' },
    { value: 'تقنيات', name: 'تقنيات' },
    { value: 'معدات', name: 'معدات' },
  ]
  const filteredPosts = data.posts.filter((post) => {
    const matchCategory = selectedCategory === 'all' || post.category === selectedCategory
    const matchSearch = post.title.includes(search)
    return matchCategory && matchSearch
  })
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  const start = (currentPage - 1) * POSTS_PER_PAGE
  const paginatedPosts = filteredPosts.slice(start, start + POSTS_PER_PAGE)
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory, search])
  const goToPage = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return (
    <>
      <section >
        <div className=' bg-[#0a0a0a]'>
          <div className='relative py-20 overflow-hidden'>
            <div className='absolute inset-0 bg-[#0a0a0a]'></div>
            <div className='absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-size-[60px_60px]'></div>
            <div className='absolute inset-0'>
              <div className='absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl'></div>
              <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl'></div>
            </div>
            <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
              <span className='section-label inline-flex items-center gap-2 mb-6'>
                <i className="fa-regular fa-newspaper w-4 h-4"></i>
                مدونتنا
              </span>
              <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6'>استكشف
                <span className='mixed'> مقالاتنا</span>
              </h1>
              <p className='text-xl text-neutral-400 max-w-2xl mx-auto'>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
            </div>
          </div>
          <div className='sticky top-20 z-40 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#262626]'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4'>
              <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
                <div className='relative w-full md:w-80'>
                  <input type="text" placeholder='ابحث في المقالات...' className='dark-input w-full px-5 py-3 pr-12 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20' value={search} onChange={(e) => setSearch(e.target.value)} />
                  <span className="absolute left-4 top-0 bottom-0 flex items-center pointer-events-none text-neutral-500">
                    <i className="fa-solid fa-magnifying-glass block leading-none"></i>
                  </span>
                </div>

                <div className='flex flex-wrap justify-center gap-2'>
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setSelectedCategory(cat.value)}
                      className={`button-blog ${selectedCategory === cat.value ? 'button-blog-active' : ''}`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-36.5'>
          <div className='mb-8 flex items-center justify-between'>
            <p className='text-neutral-400'>
              عرض{' '}
              <span className='font-bold text-white'>{filteredPosts.length}</span>{' '}
              مقالات
              {selectedCategory !== 'all' && (
                <>
                  {' '}في{' '}
                  <span className='text-orange-500 font-bold'>{selectedCategory}</span>
                </>
              )}
            </p>
            <div className='flex items-center gap-2'>
              <div className='flex items-center bg-[#161616] border border-[#262626] rounded-xl p-1'>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all duration-300 ${viewMode === 'grid' ? 'bg-orange-500 text-white' : 'text-neutral-400 hover:text-white'}`}
                >
                  <i className="fa-solid fa-grip-vertical"></i>
                </button>
                <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg transition-all duration-300 ${viewMode === 'list' ? 'bg-orange-500 text-white' : 'text-neutral-400 hover:text-white'}`}>
                  <i className="fa-solid fa-bars"></i>
                </button>
              </div>
              {(selectedCategory !== 'all' || search) && (
                <button
                  onClick={resetFilters}
                  className='text-sm text-neutral-500 hover:text-orange-500 flex items-center gap-1 transition-colors'
                >
                  <i className="fa-solid fa-xmark"></i>
                  مسح الفلاتر
                </button>
              )}
            </div>
          </div>
          {filteredPosts.length === 0 ? (
            <div className='flex flex-col items-center text-center py-24'>
              <div className='w-24 h-24 bg-[#161616] border border-[#262626] rounded-full flex items-center justify-center mb-8'>
                <i className='fa-regular fa-face-frown text-5xl text-neutral-500'></i>
              </div>
              <h3 className='text-2xl font-bold text-white mb-3'>لا توجد مقالات</h3>
              <p className='text-neutral-400 mb-6'>حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.</p>
              <button
                onClick={resetFilters}
                className='btn-primary inline-flex items-center gap-2'
              >
                <i className='fa-solid fa-rotate'></i>
                إعادة تعيين الفلاتر
              </button>
            </div>
          ) : (
            <>
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'flex flex-col gap-6'}>
                {paginatedPosts.map((blog) => (
                  <BlogCard key={blog.id} blog={blog} viewMode={viewMode} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className='flex flex-col items-center gap-4 mt-12'>
                  <div className='flex items-center gap-2'>
                    <button
                      onClick={() => goToPage(currentPage - 1)}
                      disabled={currentPage === 1}
                      className='w-11 h-11 flex items-center justify-center rounded-xl bg-[#161616] border border-[#262626] text-white hover:border-orange-500/50 transition-colors outline-none disabled:opacity-40 disabled:cursor-not-allowed'
                    >
                      <i className='fa-solid fa-chevron-right'></i>
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => goToPage(page)}
                        className={`w-11 h-11 rounded-xl border transition-all duration-300 outline-none ${
                          currentPage === page
                            ? 'bg-linear-to-br from-orange-500 to-orange-600 text-white border-transparent'
                            : 'bg-[#161616] border-[#262626] text-neutral-400 hover:border-orange-500/50 hover:text-white'
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    <button
                      onClick={() => goToPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className='w-11 h-11 flex items-center justify-center rounded-xl bg-[#161616] border border-[#262626] text-white hover:border-orange-500/50 transition-colors outline-none disabled:opacity-40 disabled:cursor-not-allowed'
                    >
                      <i className='fa-solid fa-chevron-left'></i>
                    </button>
                  </div>

                  <p className='text-sm text-neutral-500'>صفحة {currentPage} من {totalPages}</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  )
}