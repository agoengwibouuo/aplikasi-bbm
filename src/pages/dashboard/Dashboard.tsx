import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { useMonthlySummary, useVehicleSummary, useEmployeeSummary } from '../../hooks/api'
import { Loading, ErrorMessage } from '../../components/ui/Loading'
import { formatCurrency, formatNumber } from '../../lib/utils'

export const Dashboard: React.FC = () => {
  const { data: monthlySummary, isLoading: monthlyLoading, error: monthlyError } = useMonthlySummary()
  const { data: vehicleSummary, isLoading: vehicleLoading, error: vehicleError } = useVehicleSummary()
  const { data: employeeSummary, isLoading: employeeLoading, error: employeeError } = useEmployeeSummary()

  if (monthlyLoading || vehicleLoading || employeeLoading) {
    return <Loading message="Loading dashboard data..." />
  }

  if (monthlyError || vehicleError || employeeError) {
    return <ErrorMessage message="Failed to load dashboard data" />
  }

  // Calculate totals
  const totalCost = monthlySummary?.reduce((sum, month) => sum + Number(month.total_cost), 0) || 0
  const totalLiters = monthlySummary?.reduce((sum, month) => sum + Number(month.total_liters), 0) || 0
  const totalPurchases = monthlySummary?.reduce((sum, month) => sum + Number(month.total_purchases), 0) || 0
  const avgPricePerLiter = totalLiters > 0 ? totalCost / totalLiters : 0

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 lg:p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Overview sistem manajemen BBM</p>
        </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pembelian</CardTitle>
            <svg className="h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(totalPurchases)}</div>
            <p className="text-xs text-gray-600">transaksi</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Liter</CardTitle>
            <svg className="h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(totalLiters)}</div>
            <p className="text-xs text-gray-600">liter</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Biaya</CardTitle>
            <svg className="h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalCost)}</div>
            <p className="text-xs text-gray-600">rupiah</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rata-rata Harga</CardTitle>
            <svg className="h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(avgPricePerLiter)}</div>
            <p className="text-xs text-gray-600">per liter</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Vehicles */}
        <Card>
          <CardHeader>
            <CardTitle>Kendaraan dengan Konsumsi Tertinggi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {vehicleSummary?.slice(0, 5).map((vehicle, index) => (
                <div key={vehicle.vehicle_name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{vehicle.vehicle_name}</p>
                      <p className="text-xs text-gray-500">{vehicle.license_plate}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{formatCurrency(Number(vehicle.total_cost))}</p>
                    <p className="text-xs text-gray-500">{formatNumber(Number(vehicle.total_liters))} L</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Employees */}
        <Card>
          <CardHeader>
            <CardTitle>Pegawai dengan Pembelian Tertinggi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {employeeSummary?.slice(0, 5).map((employee, index) => (
                <div key={employee.full_name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-green-600">{index + 1}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{employee.full_name}</p>
                      <p className="text-xs text-gray-500">{employee.nip || 'N/A'}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{formatCurrency(Number(employee.total_cost))}</p>
                    <p className="text-xs text-gray-500">{formatNumber(Number(employee.total_purchases))} transaksi</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Ringkasan Bulanan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full">
            <table className="w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Bulan
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Pembelian
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Liter
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Biaya
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rata-rata Harga
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {monthlySummary?.map((month) => (
                  <tr key={month.month}>
                    <td className="px-3 py-3 text-sm font-medium text-gray-900">
                      {month.month}
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-500">
                      {formatNumber(Number(month.total_purchases))}
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-500">
                      {formatNumber(Number(month.total_liters))} L
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-500">
                      {formatCurrency(Number(month.total_cost))}
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-500">
                      {formatCurrency(Number(month.avg_price_per_liter))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  )
}
