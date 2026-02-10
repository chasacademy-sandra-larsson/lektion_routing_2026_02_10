import { Outlet } from "react-router"



export default function AppLayout() {

 return (
    <div>
      <header className='bg-blue-500 text-white p-4'>
        <h1 className='text-2xl font-bold'>React Router Demo</h1>
      </header>

      <main>
        <Outlet /> {/* här renderas HomePage, DashboardPage, osv */}
      </main>

      <footer className='bg-gray-500 text-white p-4'>
        @2026 React Router Demo
      </footer>
    </div>
  )



}