import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { fuelPurchaseSchema, type FuelPurchaseFormData } from '../../lib/schemas'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { GovernmentReceipt, type GovernmentReceiptTemplate } from '../receipt/GovernmentReceipt'
import { useVehicles, useEmployees, useGasStations, useFuelTypes } from '../../hooks/api'
import { useCreateFuelPurchase, useUpdateFuelPurchase, useFuelPurchase } from '../../hooks/api'
import { Loading, ErrorMessage } from '../ui/Loading'
import { formatCurrency, calculateTotalPrice } from '../../lib/utils'
import type { FuelPurchaseWithRelations } from '../../types'

interface FuelPurchaseFormProps {
  id?: string
}

export const FuelPurchaseForm: React.FC<FuelPurchaseFormProps> = ({ id }) => {
  const navigate = useNavigate()
  const isEdit = !!id
  
  // Receipt states
  const [showReceipt, setShowReceipt] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [receiptTemplate, setReceiptTemplate] = useState<GovernmentReceiptTemplate | undefined>()

  // Fetch data untuk dropdowns
  const { data: vehicles, isLoading: vehiclesLoading } = useVehicles()
  const { data: employees, isLoading: employeesLoading } = useEmployees()
  const { data: gasStations, isLoading: gasStationsLoading } = useGasStations()
  const { data: fuelTypes, isLoading: fuelTypesLoading } = useFuelTypes()

  // Fetch data untuk edit
  const { data: fuelPurchase, isLoading: purchaseLoading } = useFuelPurchase(id || '')

  // Mutations
  const createMutation = useCreateFuelPurchase()
  const updateMutation = useUpdateFuelPurchase()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FuelPurchaseFormData>({
    resolver: zodResolver(fuelPurchaseSchema),
    defaultValues: {
      purchase_date: '',
      month: '',
      vehicle_id: '',
      employee_id: '',
      gas_station_id: '',
      fuel_type_id: '',
      fuel_amount_liters: 0,
      price_per_liter: 0,
      total_price: 0,
      amount_in_words: '',
      notes: '',
    },
  })

  // Watch untuk auto-calculate total price
  const fuelAmount = watch('fuel_amount_liters')
  const pricePerLiter = watch('price_per_liter')

  React.useEffect(() => {
    if (fuelAmount && pricePerLiter) {
      const total = calculateTotalPrice(fuelAmount, pricePerLiter)
      setValue('total_price', total)
    }
  }, [fuelAmount, pricePerLiter, setValue])

  // Set form values untuk edit
  React.useEffect(() => {
    if (fuelPurchase && isEdit) {
      setValue('purchase_date', fuelPurchase.purchase_date)
      setValue('month', fuelPurchase.month)
      setValue('vehicle_id', fuelPurchase.vehicle_id)
      setValue('employee_id', fuelPurchase.employee_id)
      setValue('gas_station_id', fuelPurchase.gas_station_id)
      setValue('fuel_type_id', fuelPurchase.fuel_type_id)
      setValue('fuel_amount_liters', fuelPurchase.fuel_amount_liters)
      setValue('price_per_liter', fuelPurchase.price_per_liter)
      setValue('total_price', fuelPurchase.total_price)
      setValue('amount_in_words', fuelPurchase.amount_in_words || '')
      setValue('notes', fuelPurchase.notes || '')
    }
  }, [fuelPurchase, isEdit, setValue])

  const onSubmit = async (data: FuelPurchaseFormData) => {
    try {
      if (isEdit) {
        await updateMutation.mutateAsync({ id: id!, data })
      } else {
        await createMutation.mutateAsync(data)
      }
      navigate({ to: '/purchases' })
    } catch (error) {
      console.error('Error saving fuel purchase:', error)
    }
  }

  // Helper function to create mock transaction for preview
  const createMockTransaction = (formData: FuelPurchaseFormData): FuelPurchaseWithRelations | null => {
    if (!vehicles || !employees || !gasStations || !fuelTypes) return null
    
    const vehicle = vehicles.find(v => v.id === formData.vehicle_id)
    const employee = employees.find(e => e.id === formData.employee_id)
    const gasStation = gasStations.find(g => g.id === formData.gas_station_id)
    const fuelType = fuelTypes.find(f => f.id === formData.fuel_type_id)
    
    if (!vehicle || !employee || !gasStation || !fuelType) return null
    
    return {
      id: 'preview',
      purchase_date: formData.purchase_date,
      month: formData.month,
      vehicle_id: formData.vehicle_id,
      employee_id: formData.employee_id,
      gas_station_id: formData.gas_station_id,
      fuel_type_id: formData.fuel_type_id,
      fuel_amount_liters: formData.fuel_amount_liters,
      price_per_liter: formData.price_per_liter,
      total_price: formData.total_price,
      amount_in_words: formData.amount_in_words || '',
      notes: formData.notes || '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      vehicle: {
        ...vehicle,
        vehicle_type: vehicle.vehicle_type || {
          id: '1',
          name: 'Unknown',
          description: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      },
      employee,
      gas_station: gasStation,
      fuel_type: fuelType
    }
  }

  const isLoading = vehiclesLoading || employeesLoading || gasStationsLoading || fuelTypesLoading || purchaseLoading

  if (isLoading) {
    return <Loading message="Loading form data..." />
  }

  if (vehiclesLoading || employeesLoading || gasStationsLoading || fuelTypesLoading) {
    return <ErrorMessage message="Failed to load form data" />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 lg:p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isEdit ? 'Edit Pembelian BBM' : 'Tambah Pembelian BBM'}
          </h1>
          <p className="text-gray-600">
            {isEdit ? 'Ubah data pembelian BBM' : 'Tambah data pembelian BBM baru'}
          </p>
        </div>

      <Card>
        <CardHeader>
          <CardTitle>Form Pembelian BBM</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Tanggal Pembelian */}
              <Input
                label="Tanggal Pembelian"
                type="date"
                {...register('purchase_date')}
                error={errors.purchase_date?.message}
              />

              {/* Bulan */}
              <Select
                label="Bulan"
                {...register('month')}
                error={errors.month?.message}
                options={[
                  { value: 'January', label: 'Januari' },
                  { value: 'February', label: 'Februari' },
                  { value: 'March', label: 'Maret' },
                  { value: 'April', label: 'April' },
                  { value: 'May', label: 'Mei' },
                  { value: 'June', label: 'Juni' },
                  { value: 'July', label: 'Juli' },
                  { value: 'August', label: 'Agustus' },
                  { value: 'September', label: 'September' },
                  { value: 'October', label: 'Oktober' },
                  { value: 'November', label: 'November' },
                  { value: 'December', label: 'Desember' },
                ]}
                placeholder="Pilih bulan"
              />

              {/* Kendaraan */}
              <Select
                label="Kendaraan"
                {...register('vehicle_id')}
                error={errors.vehicle_id?.message}
                options={vehicles?.map(vehicle => ({
                  value: vehicle.id,
                  label: `${vehicle.vehicle_name} (${vehicle.license_plate || vehicle.bmn_number})`
                })) || []}
                placeholder="Pilih kendaraan"
              />

              {/* Pegawai */}
              <Select
                label="Pegawai"
                {...register('employee_id')}
                error={errors.employee_id?.message}
                options={employees?.map(employee => ({
                  value: employee.id,
                  label: `${employee.full_name}${employee.nip ? ` (${employee.nip})` : ''}`
                })) || []}
                placeholder="Pilih pegawai"
              />

              {/* SPBU */}
              <Select
                label="SPBU"
                {...register('gas_station_id')}
                error={errors.gas_station_id?.message}
                options={gasStations?.map(station => ({
                  value: station.id,
                  label: `${station.name}${station.location ? ` - ${station.location}` : ''}`
                })) || []}
                placeholder="Pilih SPBU"
              />

              {/* Jenis BBM */}
              <Select
                label="Jenis BBM"
                {...register('fuel_type_id')}
                error={errors.fuel_type_id?.message}
                options={fuelTypes?.map(fuelType => ({
                  value: fuelType.id,
                  label: fuelType.name
                })) || []}
                placeholder="Pilih jenis BBM"
              />

              {/* Jumlah Liter */}
              <Input
                label="Jumlah Liter"
                type="number"
                step="0.001"
                {...register('fuel_amount_liters', { valueAsNumber: true })}
                error={errors.fuel_amount_liters?.message}
                helperText="Masukkan jumlah liter yang diisi"
              />

              {/* Harga per Liter */}
              <Input
                label="Harga per Liter"
                type="number"
                step="0.01"
                {...register('price_per_liter', { valueAsNumber: true })}
                error={errors.price_per_liter?.message}
                helperText="Masukkan harga per liter"
              />

              {/* Total Harga */}
              <Input
                label="Total Harga"
                type="number"
                step="0.01"
                {...register('total_price', { valueAsNumber: true })}
                error={errors.total_price?.message}
                helperText="Total harga akan dihitung otomatis"
                readOnly
              />
            </div>

            {/* Terbilang */}
            <Input
              label="Terbilang"
              {...register('amount_in_words')}
              error={errors.amount_in_words?.message}
              helperText="Contoh: Dua ratus lima puluh ribu rupiah"
            />

            {/* Catatan */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Catatan
              </label>
              <textarea
                {...register('notes')}
                rows={3}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                placeholder="Masukkan catatan tambahan (opsional)"
              />
              {errors.notes && (
                <p className="text-sm text-red-600 mt-1">{errors.notes.message}</p>
              )}
            </div>

            {/* Actions */}
            <div className="flex justify-between">
              <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          const formData = watch()
                          const mockTransaction = createMockTransaction(formData)
                          if (mockTransaction) {
                            setShowReceipt(true)
                          } else {
                            alert('Harap lengkapi semua field untuk preview kwitansi')
                          }
                        }}
                        disabled={!watch('vehicle_id') || !watch('employee_id') || !watch('gas_station_id') || !watch('fuel_type_id')}
                      >
                        🧾 Preview Kwitansi Pemerintah
                      </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowPreview(!showPreview)}
                >
                  {showPreview ? 'Sembunyikan Preview' : 'Tampilkan Preview'}
                </Button>
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate({ to: '/purchases' })}
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  loading={isSubmitting || createMutation.isPending || updateMutation.isPending}
                >
                  {isEdit ? 'Update' : 'Simpan'}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>

            {/* Preview Section */}
            {showPreview && (
              <Card>
                <CardHeader>
                  <CardTitle>Preview Kwitansi Pemerintah</CardTitle>
                </CardHeader>
                <CardContent>
                  {(() => {
                    const formData = watch()
                    const mockTransaction = createMockTransaction(formData)
                    return mockTransaction ? (
                      <GovernmentReceipt
                        data={mockTransaction}
                        template={receiptTemplate}
                        className="border rounded-lg p-4"
                      />
                    ) : (
                      <div className="text-center text-gray-500 py-8">
                        Lengkapi form untuk melihat preview kwitansi pemerintah
                      </div>
                    )
                  })()}
                </CardContent>
              </Card>
            )}

            {/* Receipt Modal */}
            {showReceipt && (() => {
              const formData = watch()
              const mockTransaction = createMockTransaction(formData)
              return mockTransaction ? (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                    <GovernmentReceipt
                      data={mockTransaction}
                      template={receiptTemplate}
                      onClose={() => setShowReceipt(false)}
                    />
                  </div>
                </div>
              ) : null
            })()}
      </div>
    </div>
  )
}
