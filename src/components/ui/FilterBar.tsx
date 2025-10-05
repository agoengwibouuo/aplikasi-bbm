import React from 'react'
import { Input } from './Input'
import { Select } from './Select'
import { Button } from './Button'

interface FilterBarProps {
  globalFilter: string
  onGlobalFilterChange: (value: string) => void
  filters: Array<{
    key: string
    label: string
    type: 'select' | 'input'
    options?: Array<{ value: string; label: string }>
    value?: string
    onChange: (value: string) => void
  }>
  onClearFilters: () => void
  className?: string
}

export const FilterBar: React.FC<FilterBarProps> = ({
  globalFilter,
  onGlobalFilterChange,
  filters,
  onClearFilters,
  className = ''
}) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {/* Global Search */}
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-[200px]">
          <Input
            placeholder="Cari semua data..."
            value={globalFilter}
            onChange={(e) => onGlobalFilterChange(e.target.value)}
          />
        </div>
        
        {/* Individual Filters */}
        {filters.map((filter) => (
          <div key={filter.key} className="min-w-[150px]">
            {filter.type === 'select' ? (
              <Select
                placeholder={`Filter ${filter.label}`}
                options={filter.options || []}
                value={filter.value}
                onChange={filter.onChange}
              />
            ) : (
              <Input
                placeholder={`Filter ${filter.label}`}
                value={filter.value || ''}
                onChange={(e) => filter.onChange(e.target.value)}
              />
            )}
          </div>
        ))}
        
        {/* Clear Filters Button */}
        <Button
          variant="outline"
          onClick={onClearFilters}
          className="min-w-[100px]"
        >
          Clear
        </Button>
      </div>
    </div>
  )
}

interface DateRangeFilterProps {
  startDate?: string
  endDate?: string
  onStartDateChange: (date: string) => void
  onEndDateChange: (date: string) => void
  className?: string
}

export const DateRangeFilter: React.FC<DateRangeFilterProps> = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  className = ''
}) => {
  return (
    <div className={`flex gap-2 ${className}`}>
      <div className="min-w-[150px]">
        <Input
          type="date"
          placeholder="Tanggal Mulai"
          value={startDate || ''}
          onChange={(e) => onStartDateChange(e.target.value)}
        />
      </div>
      <div className="min-w-[150px]">
        <Input
          type="date"
          placeholder="Tanggal Akhir"
          value={endDate || ''}
          onChange={(e) => onEndDateChange(e.target.value)}
        />
      </div>
    </div>
  )
}
