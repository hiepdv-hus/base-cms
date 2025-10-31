import { Outlet, Link } from 'react-router-dom'
import { Header, Sidebar, Footer } from '@/components/layout'

export default function AppLayout() {
  return (
    <div className='grid grid-cols-[240px_1fr] h-100vh'>
      <Sidebar />
      <div className='flex flex-col min-w-0'>
        <Header />
        <nav className='p-8px-16px border-b border-gray-200 flex gap-12 mt-10'>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/users">Users</Link>
          <Link to="/settings">Settings</Link>
        </nav>
        <main className='flex-1 overflow-auto'>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}
