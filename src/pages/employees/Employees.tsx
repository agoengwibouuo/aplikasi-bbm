import React from 'react'
import { EmployeesTable } from '../../components/tables/EmployeesTable'

export const Employees: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 lg:p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Pegawai</h1>
          <p className="text-gray-600">Kelola data pegawai</p>
        </div>

        <EmployeesTable />
      </div>
    </div>
  )
}
