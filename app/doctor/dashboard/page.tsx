'use client'
import { useState } from 'react'
import { Sidebar } from '@/components/ui/sidebar'
import { 
  LayoutDashboard, 
  Users, 
  AlertCircle,
  TrendingUp 
} from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

const COLORS = ['#10B981', '#F59E0B', '#EF4444']

const DoctorDashboard = () => {
  const [stats] = useState({
    highRisk: 12,
    mediumRisk: 25,
    lowRisk: 156,
    totalPatients: 193
  })

  const data = [
    { name: 'High Risk', value: stats.highRisk },
    { name: 'Medium Risk', value: stats.mediumRisk },
    { name: 'Low Risk', value: stats.lowRisk }
  ]

  return (
    <div className="flex min-h-screen">
      <Sidebar role="doctor" />
      
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">Doctor Dashboard</h1>
          <p className="text-gray-600">Monitor patient sepsis risk in real-time</p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          
          {/* High Risk */}
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-red-600">{stats.highRisk}</p>
                <p className="text-gray-600">High Risk Patients</p>
              </div>
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
          </div>

          {/* Medium Risk */}
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-orange-600">{stats.mediumRisk}</p>
                <p className="text-gray-600">Medium Risk Patients</p>
              </div>
              <TrendingUp className="w-10 h-10 text-orange-500" />
            </div>
          </div>

          {/* Low Risk */}
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-green-600">{stats.lowRisk}</p>
                <p className="text-gray-600">Low Risk Patients</p>
              </div>
              <Users className="w-10 h-10 text-green-500" />
            </div>
          </div>

          {/* Total Patients */}
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-900">{stats.totalPatients}</p>
                <p className="text-gray-600">Total Patients</p>
              </div>
              <LayoutDashboard className="w-10 h-10 text-gray-500" />
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold mb-4">Risk Distribution</h3>
          
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={(entry: any) =>
  `${entry.name} ${(entry.percent * 100).toFixed(0)}%`
}
              >
                {data.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </main>
    </div>
  )
}

export default DoctorDashboard