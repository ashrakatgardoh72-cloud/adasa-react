
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './assets/Component/Layout/Layout'
import Home from './assets/Component/Home/Home'
import About from './assets/Component/About/About'
import Blog from './assets/Component/Blog/Blog'
import NotFound from './assets/Component/NotFound/NotFound'
import Privacy from './assets/Component/Privacy/Privacy'
import Services from './assets/Component/Services/Services'
import BlogDetailsPage from './assets/Component/BlogDetailsPage/BlogDetailsPage'
import PostCard from './assets/Component/PostCard/PostCard'
import BlogCard from './assets/Component/BlogCard/BlogCard'
import Author from './assets/Component/Author/Author'
import Navbar from './assets/Component/Navbar/Navbar'
import Footer from './assets/Component/Footer/Footer'

const router = createBrowserRouter([
  {
    path: '',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'blog', element: <Blog /> },
      { path: 'privacy', element: <Privacy /> },
      { path: 'services', element: <Services /> },
      { path: 'blog/:slug', element: <BlogDetailsPage /> },
      { path: 'postcard', element: <PostCard /> },
      { path: 'blogcard', element: <BlogCard /> },
      { path: 'author', element: <Author /> },
      { path: 'navbar', element: <Navbar /> },
      { path: 'footer', element: <Footer /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function App() {
  return (
    <>
      <RouterProvider router={router}></RouterProvider>


    </>
  )
}
