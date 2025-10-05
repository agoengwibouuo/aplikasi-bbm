import React from 'react'
import { Button } from '../ui/Button'

interface ExportButtonProps {
  data: any[]
  filename: string
  headers?: string[]
  className?: string
  children?: React.ReactNode
}

export const ExportButton: React.FC<ExportButtonProps> = ({
  data,
  filename,
  headers,
  className,
  children
}) => {
  const exportToCSV = () => {
    if (!data || data.length === 0) {
      alert('Tidak ada data untuk diekspor')
      return
    }

    // Get headers from data if not provided
    const csvHeaders = headers || Object.keys(data[0])
    
    // Create CSV content
    const csvContent = [
      csvHeaders.join(','),
      ...data.map(row => 
        csvHeaders.map(header => {
          const value = row[header]
          // Escape commas and quotes in CSV
          if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
            return `"${value.replace(/"/g, '""')}"`
          }
          return value || ''
        }).join(',')
      )
    ].join('\n')

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `${filename}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <Button
      onClick={exportToCSV}
      className={className}
      variant="outline"
    >
      {children || '📊 Export CSV'}
    </Button>
  )
}

interface ExportOptionsProps {
  onExportCSV: () => void
  onExportPDF?: () => void
  onPrint?: () => void
  className?: string
}

export const ExportOptions: React.FC<ExportOptionsProps> = ({
  onExportCSV,
  onExportPDF,
  onPrint,
  className
}) => {
  return (
    <div className={`flex gap-2 ${className}`}>
      <Button onClick={onExportCSV} variant="outline" size="sm">
        📊 CSV
      </Button>
      {onExportPDF && (
        <Button onClick={onExportPDF} variant="outline" size="sm">
          📄 PDF
        </Button>
      )}
      {onPrint && (
        <Button onClick={onPrint} variant="outline" size="sm">
          🖨️ Print
        </Button>
      )}
    </div>
  )
}
