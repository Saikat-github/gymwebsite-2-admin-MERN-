import { useContext, useState } from 'react'
import { Footer, ScrollToTop, Sidebar } from './components'
import { Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { Loader2 } from 'lucide-react'
import { AuthContext } from './context/AuthContext'


function App() {
  const { loader } = useContext(AuthContext);

  return (
    !loader
      ?
      <div className='font-family-poppins bg-slate-950
        text-gray-300'>
        <Sidebar />
        <ToastContainer />
        <main className='md:ml-64 max-sm:pt-10'>
          <div className='min-h-screen'>
            <ScrollToTop />
            <Outlet />
          </div>
          <Footer />
        </main>
      </div>
      :
      <div className="bg-slate-950 text-white/60 flex flex-col
      gap-2 justify-center items-center min-h-screen">
        <Loader2 className='w-6 h-6 animate-spin' />
        <p className="text-xl font-medium">Loading...</p>
      </div>

  )
}

export default App
