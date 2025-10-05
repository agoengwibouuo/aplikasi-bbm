import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { vehicleSchema, type VehicleFormData } from '../../lib/schemas'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { useVehicleTypes } from '../../hooks/api'
import { useCreateVehicle, useUpdateVehicle, useVehicle } from '../../hooks/api'
import { Loading, ErrorMessage } from '../ui/Loading'

interface VehicleFormProps {
  id?: string
}

export const VehicleForm: React.FC<VehicleFormProps> = ({ id }) => {
  const navigate = useNavigate()
  const isEdit = !!id

  // Fetch data untuk dropdowns
  const { data: vehicleTypes, isLoading: typesLoading } = useVehicleTypes()

  // Fetch data untuk edit
  const { data: vehicle, isLoading: vehicleLoading } = useVehicle(id || '')

  // Mutations
  const createMutation = useCreateVehicle()
  const updateMutation = useUpdateVehicle()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VehicleFormData>({
    defaultValues: {
      bmn_number: '',
      vehicle_name: '',
      license_plate: '',
      vehicle_type_id: '',
      account_number: '',
      is_active: true,
    },
  })

  // Set form values untuk edit
  React.useEffect(() => {
    if (vehicle && isEdit) {
      // Form akan diisi dengan data vehicle
    }
  }, [vehicle, isEdit])

  const onSubmit = async (data: VehicleFormData) => {
    try {
      if (isEdit) {
        await updateMutation.mutateAsync({ id: id!, data })
      } else {
        await createMutation.mutateAsync(data)
      }
      navigate({ to: '/vehicles' })
    } catch (error) {
      console.error('Error saving vehicle:', error)
    }
  }

  const isLoading = typesLoading || vehicleLoading

  if (isLoading) {
    return <Loading message="Loading form data..." />
  }

  if (typesLoading) {
    return <ErrorMessage message="Failed to load form data" />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 lg:p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isEdit ? 'Edit Kendaraan' : 'Tambah Kendaraan'}
          </h1>
          <p className="text-gray-600">
            {isEdit ? 'Ubah data kendaraan' : 'Tambah data kendaraan baru'}
          </p>
        </div>

        <Card>
        <CardHeader>
          <CardTitle>Form Kendaraan</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nomor BMN */}
              <Input
                label="Nomor BMN"
                {...register('bmn_number')}
                error={errors.bmn_number?.message}
                helperText="Masukkan nomor BMN kendaraan"
              />

              {/* Nama Kendaraan */}
              <Input
                label="Nama Kendaraan"
                {...register('vehicle_name')}
                error={errors.vehicle_name?.message}
                helperText="Masukkan nama kendaraan"
              />

              {/* Nomor Polisi */}
              <Input
                label="Nomor Polisi"
                {...register('license_plate')}
                error={errors.license_plate?.message}
                helperText="Masukkan nomor polisi (opsional)"
              />

              {/* Jenis Kendaraan */}
              <Select
                label="Jenis Kendaraan"
                {...register('vehicle_type_id')}
                error={errors.vehicle_type_id?.message}
                options={vehicleTypes?.map(type => ({
                  value: type.id,
                  label: type.name
                })) || []}
                placeholder="Pilih jenis kendaraan"
              />

              {/* Nomor Akun */}
              <Input
                label="Nomor Akun"
                {...register('account_number')}
                error={errors.account_number?.message}
                helperText="Masukkan nomor akun (opsional)"
              />

              {/* Status Aktif */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Status
                </label>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="true"
                      {...register('is_active', { setValueAs: (value) => value === 'true' })}
                      className="mr-2"
                    />
                    Aktif
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="false"
                      {...register('is_active', { setValueAs: (value) => value === 'true' })}
                      className="mr-2"
                    />
                    Tidak Aktif
                  </label>
                </div>
                {errors.is_active && (
                  <p className="text-sm text-red-600">{errors.is_active.message}</p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate({ to: '/vehicles' })}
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
          </form>
        </CardContent>
      </Card>
      </div>
    </div>
  )
}
