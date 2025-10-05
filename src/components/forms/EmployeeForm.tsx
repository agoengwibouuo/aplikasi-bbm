import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { employeeSchema, type EmployeeFormData } from '../../lib/schemas'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { useCreateEmployee, useUpdateEmployee, useEmployee } from '../../hooks/api'
import { Loading, ErrorMessage } from '../ui/Loading'

interface EmployeeFormProps {
  id?: string
}

export const EmployeeForm: React.FC<EmployeeFormProps> = ({ id }) => {
  const navigate = useNavigate()
  const isEdit = !!id

  // Fetch data untuk edit
  const { data: employee, isLoading: employeeLoading } = useEmployee(id || '', {
    enabled: isEdit,
  })

  // Mutations
  const createMutation = useCreateEmployee()
  const updateMutation = useUpdateEmployee()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      nip: '',
      full_name: '',
      position: '',
      is_active: true,
    },
  })

  // Set form values untuk edit
  React.useEffect(() => {
    if (employee && isEdit) {
      // Form akan diisi dengan data employee
    }
  }, [employee, isEdit])

  const onSubmit = async (data: EmployeeFormData) => {
    try {
      if (isEdit) {
        await updateMutation.mutateAsync({ id: id!, data })
      } else {
        await createMutation.mutateAsync(data)
      }
      navigate({ to: '/employees' })
    } catch (error) {
      console.error('Error saving employee:', error)
    }
  }

  if (employeeLoading) {
    return <Loading message="Loading form data..." />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 lg:p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isEdit ? 'Edit Pegawai' : 'Tambah Pegawai'}
          </h1>
          <p className="text-gray-600">
            {isEdit ? 'Ubah data pegawai' : 'Tambah data pegawai baru'}
          </p>
        </div>

      <Card>
        <CardHeader>
          <CardTitle>Form Pegawai</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* NIP */}
              <Input
                label="NIP"
                {...register('nip')}
                error={errors.nip?.message}
                helperText="Masukkan NIP pegawai (opsional)"
              />

              {/* Nama Lengkap */}
              <Input
                label="Nama Lengkap"
                {...register('full_name')}
                error={errors.full_name?.message}
                helperText="Masukkan nama lengkap pegawai"
              />

              {/* Jabatan */}
              <Input
                label="Jabatan"
                {...register('position')}
                error={errors.position?.message}
                helperText="Masukkan jabatan pegawai (opsional)"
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
                onClick={() => navigate({ to: '/employees' })}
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
  )
}
