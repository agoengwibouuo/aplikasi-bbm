import React, { useState } from 'react'
import { Button } from '../ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { formatCurrency, formatDate, formatNumber } from '../../lib/utils'
import type { FuelPurchaseWithRelations } from '../../types'

interface MultipleReceiptSelectorProps {
  transactions: FuelPurchaseWithRelations[]
  onPrintMultiple: (selectedTransactions: FuelPurchaseWithRelations[]) => void
  onClose?: () => void
  className?: string
}

export const MultipleReceiptSelector: React.FC<MultipleReceiptSelectorProps> = ({
  transactions,
  onPrintMultiple,
  onClose,
  className = ''
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [groupBy, setGroupBy] = useState<'date' | 'employee' | 'vehicle' | 'gas_station'>('date')
  const [dateRange, setDateRange] = useState({
    start: '',
    end: ''
  })

  // Filter transactions based on date range
  const filteredTransactions = transactions.filter(transaction => {
    if (!dateRange.start && !dateRange.end) return true
    
    const transactionDate = new Date(transaction.purchase_date)
    const startDate = dateRange.start ? new Date(dateRange.start) : null
    const endDate = dateRange.end ? new Date(dateRange.end) : null
    
    if (startDate && transactionDate < startDate) return false
    if (endDate && transactionDate > endDate) return false
    
    return true
  })

  // Group transactions based on selected criteria
  const groupedTransactions = groupTransactions(filteredTransactions, groupBy)

  const handleSelectAll = () => {
    if (selectedIds.length === filteredTransactions.length) {
      setSelectedIds([])
    } else {
      setSelectedIds(filteredTransactions.map(t => t.id))
    }
  }

  const handleSelectGroup = (groupKey: string) => {
    const groupTransactions = groupedTransactions[groupKey] || []
    const groupIds = groupTransactions.map(t => t.id)
    
    const allSelected = groupIds.every(id => selectedIds.includes(id))
    
    if (allSelected) {
      setSelectedIds(selectedIds.filter(id => !groupIds.includes(id)))
    } else {
      setSelectedIds([...selectedIds, ...groupIds.filter(id => !selectedIds.includes(id))])
    }
  }

  const handleSelectTransaction = (transactionId: string) => {
    if (selectedIds.includes(transactionId)) {
      setSelectedIds(selectedIds.filter(id => id !== transactionId))
    } else {
      setSelectedIds([...selectedIds, transactionId])
    }
  }

  const handlePrintSelected = () => {
    const selectedTransactions = transactions.filter(t => selectedIds.includes(t.id))
    if (selectedTransactions.length > 0) {
      onPrintMultiple(selectedTransactions)
    }
  }

  const selectedTransactions = transactions.filter(t => selectedIds.includes(t.id))
  const totalLiters = selectedTransactions.reduce((sum, t) => sum + t.fuel_amount_liters, 0)
  const totalCost = selectedTransactions.reduce((sum, t) => sum + t.total_price, 0)

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Controls */}
      <Card>
        <CardHeader>
          <CardTitle>Cetak Kwitansi Multiple</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Date Range Filter */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Tanggal Mulai</label>
                <Input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tanggal Akhir</label>
                <Input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Group By</label>
                <Select
                  options={[
                    { value: 'date', label: 'Tanggal' },
                    { value: 'employee', label: 'Pegawai' },
                    { value: 'vehicle', label: 'Kendaraan' },
                    { value: 'gas_station', label: 'SPBU' }
                  ]}
                  value={groupBy}
                  onChange={(value) => setGroupBy(value as any)}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button onClick={handleSelectAll}>
                {selectedIds.length === filteredTransactions.length ? '❌ Batal Pilih Semua' : '✅ Pilih Semua'}
              </Button>
              <Button 
                onClick={handlePrintSelected} 
                disabled={selectedIds.length === 0}
                variant="outline"
              >
                🖨️ Cetak Terpilih ({selectedIds.length})
              </Button>
              {onClose && (
                <Button onClick={onClose} variant="outline">
                  Tutup
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {selectedIds.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Ringkasan Terpilih</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{selectedIds.length}</div>
                <div className="text-sm text-gray-500">Transaksi</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{formatNumber(totalLiters)}</div>
                <div className="text-sm text-gray-500">Total Liter</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{formatCurrency(totalCost)}</div>
                <div className="text-sm text-gray-500">Total Biaya</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Grouped Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Transaksi ({filteredTransactions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(groupedTransactions).map(([groupKey, groupTransactions]) => (
              <div key={groupKey} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={groupTransactions.every(t => selectedIds.includes(t.id))}
                      onChange={() => handleSelectGroup(groupKey)}
                      className="rounded"
                    />
                    <h3 className="font-medium">{getGroupLabel(groupKey, groupBy)}</h3>
                    <span className="text-sm text-gray-500">
                      ({groupTransactions.length} transaksi)
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">
                    Total: {formatCurrency(groupTransactions.reduce((sum, t) => sum + t.total_price, 0))}
                  </div>
                </div>
                
                <div className="space-y-2 ml-6">
                  {groupTransactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className={`flex items-center justify-between p-2 rounded ${
                        selectedIds.includes(transaction.id) ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(transaction.id)}
                          onChange={() => handleSelectTransaction(transaction.id)}
                          className="rounded"
                        />
                        <div className="text-sm">
                          <div className="font-medium">
                            {formatDate(transaction.purchase_date)} - {transaction.gas_station.name}
                          </div>
                          <div className="text-gray-500">
                            {transaction.fuel_type.name} - {formatNumber(transaction.fuel_amount_liters)}L
                          </div>
                        </div>
                      </div>
                      <div className="text-sm font-medium">
                        {formatCurrency(transaction.total_price)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Helper function to group transactions
function groupTransactions(transactions: FuelPurchaseWithRelations[], groupBy: string): Record<string, FuelPurchaseWithRelations[]> {
  const groups: Record<string, FuelPurchaseWithRelations[]> = {}
  
  transactions.forEach(transaction => {
    let groupKey = ''
    
    switch (groupBy) {
      case 'date':
        groupKey = formatDate(transaction.purchase_date)
        break
      case 'employee':
        groupKey = transaction.employee.full_name
        break
      case 'vehicle':
        groupKey = transaction.vehicle.vehicle_name
        break
      case 'gas_station':
        groupKey = transaction.gas_station.name
        break
      default:
        groupKey = 'Other'
    }
    
    if (!groups[groupKey]) {
      groups[groupKey] = []
    }
    groups[groupKey].push(transaction)
  })
  
  return groups
}

// Helper function to get group label
function getGroupLabel(groupKey: string, groupBy: string): string {
  switch (groupBy) {
    case 'date':
      return `Tanggal: ${groupKey}`
    case 'employee':
      return `Pegawai: ${groupKey}`
    case 'vehicle':
      return `Kendaraan: ${groupKey}`
    case 'gas_station':
      return `SPBU: ${groupKey}`
    default:
      return groupKey
  }
}
