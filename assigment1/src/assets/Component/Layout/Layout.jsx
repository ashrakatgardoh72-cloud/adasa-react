import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-[#0a0a0a]">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}