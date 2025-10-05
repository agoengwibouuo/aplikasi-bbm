import React from 'react'
import { FuelPurchasesTable } from '../../components/tables/FuelPurchasesTable'

export const FuelPurchases: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 lg:p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Pembelian BBM</h1>
          <p className="text-gray-600">Kelola data pembelian BBM kendaraan</p>
        </div>

        <FuelPurchasesTable />
      </div>
    </div>
  )
}
