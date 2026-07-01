import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoginPage from '@/app/login/page'
import Dashboard from '@/app/dashboard/dashboard'
import { Toaster } from 'sonner'
import Settings from './app/settings/settings'



const App = () => {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          classNames: {
            toast: 'rounded-xl border-0 shadow-lg px-4 py-3 text-sm font-medium',
            success: 'bg-green-50 text-green-800',
            error: 'bg-red-50 text-red-800',
            description: 'text-xs font-normal opacity-80',
            icon: 'mt-0.5 [&>svg]:w-5 [&>svg]:h-5',
          },
        }}
      />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App