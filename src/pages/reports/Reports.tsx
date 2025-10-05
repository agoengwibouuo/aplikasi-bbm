import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { useMonthlySummary, useVehicleSummary, useEmployeeSummary } from '../../hooks/api'
import { Loading, ErrorMessage } from '../../components/ui/Loading'
import { formatCurrency, formatNumber } from '../../lib/utils'

export const Reports: React.FC = () => {
  const { data: monthlySummary, isLoading: monthlyLoading, error: monthlyError } = useMonthlySummary()
  const { data: vehicleSummary, isLoading: vehicleLoading, error: vehicleError } = useVehicleSummary()
  const { data: employeeSummary, isLoading: employeeLoading, error: employeeError } = useEmployeeSummary()

  if (monthlyLoading || vehicleLoading || employeeLoading) {
    return <Loading message="Loading laporan..." />
  }

  if (monthlyError || vehicleError || employeeError) {
    return <ErrorMessage message="Failed to load laporan" />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 lg:p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Laporan</h1>
          <p className="text-gray-600">Lihat dan export laporan pembelian BBM</p>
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

      {/* Vehicle Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Ringkasan per Kendaraan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full">
            <table className="w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Kendaraan
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Jenis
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
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {vehicleSummary?.map((vehicle) => (
                  <tr key={vehicle.vehicle_name}>
                    <td className="px-3 py-3">
                      <div className="text-sm font-medium text-gray-900">{vehicle.vehicle_name}</div>
                      <div className="text-sm text-gray-500">{vehicle.license_plate}</div>
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-500">
                      {vehicle.vehicle_type}
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-500">
                      {formatNumber(Number(vehicle.total_purchases))}
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-500">
                      {formatNumber(Number(vehicle.total_liters))} L
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-500">
                      {formatCurrency(Number(vehicle.total_cost))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Employee Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Ringkasan per Pegawai</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full">
            <table className="w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pegawai
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    NIP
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
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {employeeSummary?.map((employee) => (
                  <tr key={employee.full_name}>
                    <td className="px-3 py-3 text-sm font-medium text-gray-900">
                      {employee.full_name}
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-500">
                      {employee.nip || '-'}
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-500">
                      {formatNumber(Number(employee.total_purchases))}
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-500">
                      {formatNumber(Number(employee.total_liters))} L
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-500">
                      {formatCurrency(Number(employee.total_cost))}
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
