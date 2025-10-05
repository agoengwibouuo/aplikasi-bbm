import React, { useState } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  createColumnHelper,
  flexRender,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
} from '@tanstack/react-table'
import { useNavigate } from '@tanstack/react-router'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { Loading, ErrorMessage } from '../ui/Loading'
import { useVehicles, useVehicleTypes } from '../../hooks/api'
import type { VehicleWithType } from '../../types'

const columnHelper = createColumnHelper<VehicleWithType>()

export const VehiclesTable: React.FC = () => {
  const navigate = useNavigate()
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState('')

  // Fetch data
  const { data: vehicles, isLoading, error } = useVehicles()
  const { data: vehicleTypes } = useVehicleTypes()

  const columns: ColumnDef<VehicleWithType>[] = [
    columnHelper.accessor('bmn_number', {
      header: 'Nomor BMN',
      cell: ({ getValue }) => (
        <div className="font-medium text-blue-600">{getValue()}</div>
      ),
      enableSorting: true,
    }),
    columnHelper.accessor('vehicle_name', {
      header: 'Nama Kendaraan',
      cell: ({ getValue }) => (
        <div className="font-medium">{getValue()}</div>
      ),
      enableSorting: true,
    }),
    columnHelper.accessor('license_plate', {
      header: 'Nomor Polisi',
      cell: ({ getValue }) => getValue() || '-',
      enableSorting: true,
    }),
    columnHelper.accessor('vehicle_type.name', {
      header: 'Jenis Kendaraan',
      cell: ({ getValue }) => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          {getValue()}
        </span>
      ),
      enableSorting: true,
    }),
    columnHelper.accessor('account_number', {
      header: 'Nomor Akun',
      cell: ({ getValue }) => getValue() || '-',
      enableSorting: true,
    }),
    columnHelper.accessor('is_active', {
      header: 'Status',
      cell: ({ getValue }) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          getValue() 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {getValue() ? 'Aktif' : 'Tidak Aktif'}
        </span>
      ),
      enableSorting: true,
    }),
    columnHelper.display({
      id: 'actions',
      header: 'Aksi',
      cell: ({ row }) => (
        <div className="flex space-x-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => navigate({ to: `/vehicles/${row.original.id}/edit` })}
          >
            Edit
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => {
              if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
                // TODO: Implement delete functionality
                console.log('Delete:', row.original.id)
              }
            }}
          >
            Hapus
          </Button>
        </div>
      ),
    }),
  ]

  const table = useReactTable({
    data: vehicles || [],
    columns,
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  })

  if (isLoading) {
    return <Loading message="Loading data kendaraan..." />
  }

  if (error) {
    return <ErrorMessage message="Failed to load data kendaraan" />
  }

  return (
    <div className="w-full">
      <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Daftar Kendaraan</CardTitle>
          <Button onClick={() => navigate({ to: '/vehicles/new' })}>
            Tambah Kendaraan
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="mb-6 space-y-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <Input
                placeholder="Cari kendaraan..."
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
              />
            </div>
            <div className="min-w-[150px]">
              <Select
                placeholder="Filter Jenis"
                options={vehicleTypes?.map(type => ({
                  value: type.id,
                  label: type.name
                })) || []}
                onChange={(value) => {
                  if (value) {
                    table.getColumn('vehicle_type.name')?.setFilterValue(value)
                  } else {
                    table.getColumn('vehicle_type.name')?.setFilterValue(undefined)
                  }
                }}
              />
            </div>
            <div className="min-w-[150px]">
              <Select
                placeholder="Filter Status"
                options={[
                  { value: 'true', label: 'Aktif' },
                  { value: 'false', label: 'Tidak Aktif' },
                ]}
                onChange={(value) => {
                  if (value) {
                    table.getColumn('is_active')?.setFilterValue(value === 'true')
                  } else {
                    table.getColumn('is_active')?.setFilterValue(undefined)
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="w-full">
          <table className="w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th
                      key={header.id}
                      className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <div className="flex items-center space-x-1">
                        <span>
                          {header.isPlaceholder
                            ? null
                            : flexRender(header.column.columnDef.header, header.getContext())}
                        </span>
                        {header.column.getIsSorted() === 'asc' && (
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                          </svg>
                        )}
                        {header.column.getIsSorted() === 'desc' && (
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {table.getRowModel().rows.map(row => (
                <tr key={row.id} className="hover:bg-gray-50">
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className="px-3 py-3 text-sm text-gray-900">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Menampilkan {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} sampai{' '}
            {Math.min(
              (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
              table.getFilteredRowModel().rows.length
            )}{' '}
            dari {table.getFilteredRowModel().rows.length} data
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
            >
              First
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </Button>
            <span className="text-sm text-gray-700">
              Halaman {table.getState().pagination.pageIndex + 1} dari {table.getPageCount()}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
            >
              Last
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
    </div>
  )
}
