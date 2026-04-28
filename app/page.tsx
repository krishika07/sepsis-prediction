'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { User, Stethoscope } from 'lucide-react'

export default function Home() {
  const [selectedRole, setSelectedRole] = useState<'doctor' | 'patient' | null>(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async () => {
    if (!selectedRole || !username || !password) return
    
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: selectedRole, username, password })
      })
      
      if (res.ok) {
        const { token, role } = await res.json()
        localStorage.setItem('token', token)
        localStorage.setItem('role', role)
        router.push(`/${role}/dashboard`)
      }
    } catch (error) {
      console.error('Login failed:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
          Sepsis Prediction
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          AI-powered early detection system using machine learning
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl w-full mb-12">
        {/* Doctor Card */}
        <div 
          className={`role-card ${selectedRole === 'doctor' ? 'active' : ''}`}
          onClick={() => setSelectedRole('doctor')}
        >
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
            <Stethoscope className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800">Doctor</h3>
          <p className="text-gray-500 text-center">Monitor patients, view analytics</p>
        </div>

        {/* Patient Card */}
        <div 
          className={`role-card ${selectedRole === 'patient' ? 'active' : ''}`}
          onClick={() => setSelectedRole('patient')}
        >
          <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
            <User className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800">Patient</h3>
          <p className="text-gray-500 text-center">Track your health progress</p>
        </div>
      </div>

      {selectedRole && (
        <div className="card w-full max-w-md">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter username"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter password"
              />
            </div>
            <button 
              onClick={handleLogin}
              className="w-full bg-blue-600 text-white py-3 rounded-xl"
            >
             Login
            </button>
          </div>
        </div>
      )}
    </div>
  )
}