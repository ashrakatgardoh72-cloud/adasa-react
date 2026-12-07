import React from 'react'
import { Link } from 'react-router';
import data from "../../../data/blog.json";
import PostCard from './../PostCard/PostCard';
import BlogCard from './../BlogCard/BlogCard';


export default function Home() {
  const posts = () => {
    return data.posts.filter((post) => post.featured).slice(0, 3)
  }
  const latestPosts = () => {
    return data.posts.slice(3, 6);
  };

  return (
    <>
      <section className='relative min-h-[90vh] flex items-center overflow-hidden bg-[#0a0a0a]'>
        <div className='absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-size-[60px_60px]'></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl "></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl "
          style={{ animationDelay: '-2s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="section-label inline-flex items-center gap-2 mb-8 ">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              <span className='text-sm font-medium text-neutral-300'>مرحباً بك في عدسة</span>
            </div>
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight'>
              اكتشف{' '}
              <span className='mixed'>فن</span>
              <br />
              التصوير الفوتوغرافي
            </h1>
            <p className='text-xl md:text-2xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed'>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
            <div className='flex flex-col sm:flex-row justify-center gap-4 mb-16'>

              <Link to={'blog'} className='btn-primary inline-flex items-center justify-center gap-2 group'>
                <span>استكشف المقالات</span>
                <i className="fa-solid fa-arrow-right-long  w-5 h-5 group-hover:-translate-x-1 transition-transform rotate-180"></i></Link>

              <Link to={'about'} className='btn-secondary inline-flex items-center justify-center gap-2 group'>
                <i className="fa-solid fa-circle-info "></i>
                <span>اعرف المزيد </span>
              </Link>
            </div>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto'>
              <div className='card p-4 hover:scale-105 transition-transform duration-300'>
                <i className="fa-solid fa-newspaper text-2xl text-orange-500 mb-1"></i>
                <p className='text-2xl md:text-3xl font-bold mixed '>+50</p>
                <p className='text-neutral-500 text-sm'>مقالة</p>
              </div>
              <div className='card p-4 hover:scale-105 transition-transform duration-300'>
                <i className="fa-solid fa-users text-2xl text-orange-500 mb-1"></i>
                <p className='text-2xl md:text-3xl font-bold mixed '>+10ألف</p>
                <p className='text-neutral-500 text-sm'>قارئ</p>
              </div>
              <div className='card p-4 hover:scale-105 transition-transform duration-300'>
                <i className="fa-solid fa-folder-open text-2xl text-orange-500 mb-1"></i>
                <p className='text-2xl md:text-3xl font-bold mixed '>4</p>
                <p className='text-neutral-500 text-sm'>تصنيفات</p>
              </div>
              <div className='card p-4 hover:scale-105 transition-transform duration-300'>
                <i className="fa-solid fa-pen-nib text-2xl text-orange-500 mb-1"></i>
                <p className='text-2xl md:text-3xl font-bold mixed '>6</p>
                <p className='text-neutral-500 text-sm'>كاتب</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className='py-24 bg-[#0a0a0a] relative overflow-hidden'>
        <div className='absolute top-0 right-0 w-1/3 h-full bg-gridiant-to-l from-orange-500 to-transparent'></div>
        <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4'>
            <div>
              <span className="section-label inline-flex items-center gap-2 mb-4">
                <span className="relative flex h-2 w-2 ml-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                <span className='leading-none pb-1' >مميز</span>
              </span>
              <h2 className='text-6xl text-white font-bold'>مقالات مختارة</h2>
              <p className='custom-p max-w-lg'>محتوى منتقى لبدء رحلة تعلمك</p>
            </div>
            <Link to={'/blog'} className='showall group'> عرض الكل
              <i className="fa-solid fa-chevron-right w-4 h-4 group-hover:-translate-x-1 transition-transform rotate-180"></i>
            </Link>
          </div>

          <div className='space-y-8'>
            {posts().map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
      <section className='py-24 bg-[#111111] relative border-y border-[#262626]'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-12'>
            <span className="section-label inline-flex items-center gap-2 mb-4">
              <span className="relative flex h-2 w-2 ml-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              <span className='leading-none pb-1' >التصنيفات</span>
            </span>
            <h2 className='text-6xl text-white font-bold'>استكشف حسب الموضوع</h2>
            <p className='max-w-lg mx-auto custom-p'>اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6'>
            <Link to={`/blog?category=${encodeURIComponent('إضاءة')}`} className='group relative block p-6 rounded-2xl bg-[#161616] border border-[#262626] overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1'>
              <div className='absolute inset-0 bg-linear-to-br from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>

              <div className='absolute left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500'>
                <i className='fa-solid fa-chevron-left text-white text-sm'></i>
              </div>

              <div className='relative z-10'>
                <div className='w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent'>
                  <i className='fa-solid fa-sun text-xl text-orange-500 group-hover:text-white transition-colors duration-300'></i>
                </div>
                <h3 className='font-bold text-lg text-white group-hover:text-white transition-colors duration-300 mb-1'>إضاءة</h3>
                <p className='text-sm text-neutral-500 group-hover:text-white/80 transition-colors duration-300'>3 مقاله</p>
              </div>
            </Link>


            <Link to={`/blog?category=${encodeURIComponent('بورتريه')}`} className='group relative block p-6 rounded-2xl bg-[#161616] border border-[#262626] overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1'>
              <div className='absolute inset-0 bg-linear-to-br from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
              <div className='absolute left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500'>
                <i className='fa-solid fa-chevron-left text-white text-sm'></i>
              </div>
              <div className='relative z-10'>
                <div className='w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent'>
                  <i className="fa-solid fa-user text-xl text-orange-500 group-hover:text-white transition-colors duration-300"></i>
                </div>
                <h3 className='font-bold text-lg text-white group-hover:text-white transition-colors duration-300 mb-1'>بورتريه</h3>
                <p className='text-sm text-neutral-500 group-hover:text-white/80 transition-colors duration-300'>3 مقاله</p>
              </div>
            </Link>
            <Link to={`/blog?category=${encodeURIComponent('مناظر طبيعية')}`} className='group relative block p-6 rounded-2xl bg-[#161616] border border-[#262626] overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1'>
              <div className='absolute inset-0 bg-linear-to-br from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
              <div className='absolute left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500'>
                <i className='fa-solid fa-chevron-left text-white text-sm'></i>
              </div>
              <div className='relative z-10'>
                <div className='w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent'>
                  <i className="fa-solid fa-mountain-sun text-xl text-orange-500 group-hover:text-white transition-colors duration-300"></i>
                </div>
                <h3 className='font-bold text-lg text-white group-hover:text-white transition-colors duration-300 mb-1'>مناظر طبيعية</h3>
                <p className='text-sm text-neutral-500 group-hover:text-white/80 transition-colors duration-300'>2 مقاله</p>
              </div>
            </Link>
            <Link to={`/blog?category=${encodeURIComponent('تقنيات')}`} className='group relative block p-6 rounded-2xl bg-[#161616] border border-[#262626] overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1'>
              <div className='absolute inset-0 bg-linear-to-br from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
              <div className='absolute left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500'>
                <i className='fa-solid fa-chevron-left text-white text-sm'></i>
              </div>
              <div className='relative z-10'>
                <div className='w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent'>
                  <i className="fa-solid fa-sliders text-xl text-orange-500 group-hover:text-white transition-colors duration-300"></i>
                </div>
                <h3 className='font-bold text-lg text-white group-hover:text-white transition-colors duration-300 mb-1'>تقنيات </h3>
                <p className='text-sm text-neutral-500 group-hover:text-white/80 transition-colors duration-300'>5 مقاله</p>
              </div>
            </Link>
            <Link to={`/blog?category=${encodeURIComponent('معدات')}`} className='group relative block p-6 rounded-2xl bg-[#161616] border border-[#262626] overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1'>
              <div className='absolute inset-0 bg-linear-to-br from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
              <div className='absolute left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500'>
                <i className='fa-solid fa-chevron-left text-white text-sm'></i>
              </div>
              <div className='relative z-10'>
                <div className='w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent'>
                  <i className="fa-solid fa-sun text-xl text-orange-500 group-hover:text-white transition-colors duration-300"></i>
                </div>
                <h3 className='font-bold text-lg text-white group-hover:text-white transition-colors duration-300 mb-1'>معدات </h3>
                <p className='text-sm text-neutral-500 group-hover:text-white/80 transition-colors duration-300'>3 مقاله</p>
              </div>
            </Link>
          </div>
        </div>
      </section>
      <section className='py-24 bg-[#0a0a0a] relative overflow-hidden '>
        <div className='absolute bottom-0 left-0 w-1/3 h-full bg-linear-to-r from-orange-500/5 to-transparent'></div>
        <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4'>
            <div>
              <span className="section-label inline-flex items-center gap-2 mb-4">
                <span className="relative flex h-2 w-2 ml-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                <span className='leading-none pb-1' >الأحدث</span>
              </span>
              <h2 className='text-6xl text-white font-bold'> أحدث المقالات</h2>
              <p className='custom-p max-w-lg'>    محتوى جديد طازج من المطبعة</p>
            </div>
            <Link to={'/blog'} className='group inline-flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-400 transition-colors ' onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>عرض جميع المقالات
              <i className="fa-solid fa-arrow-right-long w-5 h-5 group-hover:-translate-x-1 transition-transform rotate-180"></i>
            </Link>
          </div>
          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {latestPosts().map((blog) => <BlogCard key={blog.id} blog={blog} />)}
          </div>
        </div>
      </section>
      <section className='py-24 relative overflow-hidden bg-[#0a0a0a]'>
        <div className='absolute top-0 left-1/2 -translate-x-1/2 w-150 h-75 bg-orange-500/10 rounded-full blur-3xl'></div>
        <div className='relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='bg-[#161616] rounded-3xl border border-[#262626] p-8 md:p-12 lg:p-16 text-center'>
            <div className="w-16 h-16 bg-linear-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i className="fa-regular fa-envelope text-2xl leading-none text-white"></i>
            </div>
            <h2 className='text-3xl md:text-4xl font-bold text-white mb-4'>
              اشترك في
              <span className='mixed'> نشرتنا الإخبارية</span>

            </h2>
            <p className='custom-p'>احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mt-8 mb-6">
              <input
                type="email"
                name="email"
                required
                placeholder="أدخل بريدك الإلكتروني"
                aria-label="البريد الإلكتروني"
                className="flex-1 h-14 px-5 rounded-xl bg-[#0a0a0a] border border-orange-500/30 text-white placeholder-neutral-500 outline-none transition-colors focus:border-orange-500/50! focus:ring-0! focus:shadow-none!"
              />

              <Link className='px-8 py-4 bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300' to={'/'} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}> اشترك الان</Link>
            </form>
            <div className='row  items-center justify-center gap-4 text-sm text-neutral-500'>
              <div className='flex items-center gap-4'>
                <div className='flex -space-x-2 space-x-reverse'>
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face" alt="avatar1" className='w-8 h-8 rounded-full border-2 border-[#161616]' />
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face" alt="avatar2" className='w-8 h-8 rounded-full border-2 border-[#161616]' />
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" alt="avatar1" className='w-8 h-8 rounded-full border-2 border-[#161616]' />
                </div>
                <span>
                  انضم لـ
                  <span className='text-white font-medium'>+10,000</span>
                  مصور
                </span>
                <span className="hidden sm:inline-block size-0.5 rounded-full bg-neutral-600 align-middle relative top-0.5"></span>
                <span>بدون ازعاج</span>
                <span className="hidden sm:inline-block size-0.5 rounded-full bg-neutral-600 align-middle relative top-0.5"></span>
                <span>إلغاء الاشتراك في أي وقت</span>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
