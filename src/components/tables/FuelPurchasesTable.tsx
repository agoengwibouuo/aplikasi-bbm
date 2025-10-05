import React, { useState } from 'react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { ExportButton } from '../ui/ExportButton'
import { FilterBar } from '../ui/FilterBar'
import { Loading, ErrorMessage } from '../ui/Loading'
import { GovernmentReceipt } from '../receipt/GovernmentReceipt'
import { MultipleReceiptSelector } from '../receipt/MultipleReceiptSelector'
import { useFuelPurchases, useDeleteFuelPurchase } from '../../hooks/api'
import { formatCurrency, formatDate, formatNumber } from '../../lib/utils'
import type { FuelPurchaseWithRelations } from '../../types'

export const FuelPurchasesTable: React.FC = () => {
  const { data: fuelPurchases, isLoading, error } = useFuelPurchases()
  const deleteMutation = useDeleteFuelPurchase()
  
  // Receipt states
  const [showReceipt, setShowReceipt] = useState(false)
  const [showMultipleReceipt, setShowMultipleReceipt] = useState(false)
  const [selectedTransaction, setSelectedTransaction] = useState<FuelPurchaseWithRelations | null>(null)
  const [selectedTransactions, setSelectedTransactions] = useState<FuelPurchaseWithRelations[]>([])

  // Table state
  const [globalFilter, setGlobalFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const handleExport = () => {
    if (!fuelPurchases) return

    const csvContent = [
      ['Tanggal', 'Bulan', 'Kendaraan', 'Nopol/BMN', 'Pegawai', 'NIP', 'SPBU', 'Lokasi', 'Jenis BBM', 'Liter', 'Harga/Liter', 'Total'],
      ...fuelPurchases.map(purchase => [
        purchase.purchase_date,
        purchase.month,
        purchase.vehicle?.vehicle_name || '',
        purchase.vehicle?.license_plate || purchase.vehicle?.bmn_number || '',
        purchase.employee?.full_name || '',
        purchase.employee?.nip || '',
        purchase.gas_station?.name || '',
        purchase.gas_station?.location || '',
        purchase.fuel_type?.name || '',
        purchase.fuel_amount_liters,
        purchase.price_per_liter,
        purchase.total_price,
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `fuel-purchases-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleMultiplePrint = () => {
    setShowMultipleReceipt(true)
  }

  if (isLoading) {
    return <Loading message="Loading data pembelian BBM..." />
  }

  if (error) {
    return <ErrorMessage message="Failed to load data pembelian BBM" />
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Data Pembelian BBM</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Input
                  placeholder="Cari..."
                  value={globalFilter}
                  onChange={(e) => setGlobalFilter(e.target.value)}
                  className="w-64"
                />
                <Button onClick={handleExport} variant="outline">
                  📊 Export CSV
                </Button>
                <Button onClick={handleMultiplePrint} variant="outline">
                  🖨️ Cetak Multiple
                </Button>
              </div>
              <div className="text-sm text-gray-600">
                Total: {fuelPurchases?.length || 0} data
              </div>
            </div>

            {/* Table */}
            <div className="w-full">
              <table className="w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tanggal
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Bulan
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Kendaraan
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Pegawai
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      SPBU
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Jenis BBM
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Liter
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Harga/Liter
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {fuelPurchases?.map((purchase) => (
                    <tr key={purchase.id} className="hover:bg-gray-50">
                      <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(purchase.purchase_date)}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">
                        {purchase.month}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">
                        <div>
                          <div className="font-medium">{purchase.vehicle?.vehicle_name}</div>
                          <div className="text-sm text-gray-500">{purchase.vehicle?.license_plate || purchase.vehicle?.bmn_number}</div>
                        </div>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">
                        <div>
                          <div className="font-medium">{purchase.employee?.full_name}</div>
                          <div className="text-sm text-gray-500">{purchase.employee?.nip || 'N/A'}</div>
                        </div>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">
                        <div>
                          <div className="font-medium">{purchase.gas_station?.name}</div>
                          <div className="text-sm text-gray-500">{purchase.gas_station?.location}</div>
                        </div>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">
                        {purchase.fuel_type?.name}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">
                        {formatNumber(purchase.fuel_amount_liters)}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">
                        {formatCurrency(purchase.price_per_liter)}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">
                        {formatCurrency(purchase.total_price)}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedTransaction(purchase)
                              setShowReceipt(true)
                            }}
                          >
                            🧾 Kwitansi
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              window.location.href = `/purchases/${purchase.id}/edit`
                            }}
                          >
                            ✏️ Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
                                deleteMutation.mutate(purchase.id)
                              }
                            }}
                            disabled={deleteMutation.isPending}
                          >
                            🗑️ Hapus
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Receipt Modal */}
      {showReceipt && selectedTransaction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <GovernmentReceipt
              data={selectedTransaction}
              onClose={() => setShowReceipt(false)}
            />
          </div>
        </div>
      )}

      {/* Multiple Receipt Selector */}
      {showMultipleReceipt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <MultipleReceiptSelector
              transactions={fuelPurchases || []}
              onPrintMultiple={(selectedTransactions) => {
                setShowMultipleReceipt(false)
                if (selectedTransactions.length > 0) {
                  setSelectedTransaction(selectedTransactions[0]) // Use first transaction for template
                  setShowReceipt(true)
                }
              }}
              onClose={() => setShowMultipleReceipt(false)}
            />
          </div>
        </div>
      )}
    </>
  )
}