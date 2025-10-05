import React, { useState } from 'react'
import { Button } from '../ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { formatCurrency, formatDate, formatNumber } from '../../lib/utils'
import type { FuelPurchaseWithRelations } from '../../types'

interface PrintReceiptProps {
  data: FuelPurchaseWithRelations | FuelPurchaseWithRelations[]
  template?: ReceiptTemplate
  onClose?: () => void
  className?: string
}

interface ReceiptTemplate {
  id: string
  name: string
  header: {
    title: string
    subtitle?: string
    logo?: string
    companyInfo?: {
      name: string
      address: string
      phone: string
    }
  }
  fields: {
    showDate: boolean
    showEmployee: boolean
    showVehicle: boolean
    showGasStation: boolean
    showFuelType: boolean
    showAmount: boolean
    showPrice: boolean
    showTotal: boolean
    showAmountInWords: boolean
    showNotes: boolean
  }
  footer: {
    signature?: string
    notes?: string
    printDate?: boolean
  }
}

const defaultTemplate: ReceiptTemplate = {
  id: 'default',
  name: 'Template Default',
  header: {
    title: 'KWITANSI PEMBELIAN BBM',
    subtitle: 'PT. Perusahaan Anda',
    companyInfo: {
      name: 'PT. Perusahaan Anda',
      address: 'Jl. Alamat Perusahaan No. 123',
      phone: '(021) 1234-5678'
    }
  },
  fields: {
    showDate: true,
    showEmployee: true,
    showVehicle: true,
    showGasStation: true,
    showFuelType: true,
    showAmount: true,
    showPrice: true,
    showTotal: true,
    showAmountInWords: true,
    showNotes: true
  },
  footer: {
    signature: 'Petugas',
    notes: 'Terima kasih atas kepercayaan Anda',
    printDate: true
  }
}

export const PrintReceipt: React.FC<PrintReceiptProps> = ({
  data,
  template = defaultTemplate,
  onClose,
  className = ''
}) => {
  const [isPrinting, setIsPrinting] = useState(false)
  const [copies, setCopies] = useState(1)
  
  const isMultiple = Array.isArray(data)
  const transactions = isMultiple ? data : [data]
  
  // Calculate totals for multiple transactions
  const totalLiters = transactions.reduce((sum, t) => sum + t.fuel_amount_liters, 0)
  const totalCost = transactions.reduce((sum, t) => sum + t.total_price, 0)
  
  const handlePrint = async () => {
    setIsPrinting(true)
    
    try {
      // Create print content
      const printContent = generatePrintContent(transactions, template, copies)
      
      // Open print dialog
      const printWindow = window.open('', '_blank')
      if (printWindow) {
        printWindow.document.write(printContent)
        printWindow.document.close()
        printWindow.focus()
        printWindow.print()
        printWindow.close()
      }
    } catch (error) {
      console.error('Print error:', error)
      alert('Gagal mencetak kwitansi')
    } finally {
      setIsPrinting(false)
    }
  }
  
  const handleDownloadPDF = async () => {
    try {
      // Generate PDF content
      const pdfContent = generatePDFContent(transactions, template)
      
      // Create and download PDF (simplified version)
      const blob = new Blob([pdfContent], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `kwitansi-bbm-${formatDate(new Date())}.html`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('PDF generation error:', error)
      alert('Gagal mengunduh PDF')
    }
  }
  
  return (
    <div className={`space-y-4 ${className}`}>
      {/* Print Controls */}
      <Card>
        <CardHeader>
          <CardTitle>Cetak Kwitansi</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium">Jumlah Salinan:</label>
              <input
                type="number"
                min="1"
                max="10"
                value={copies}
                onChange={(e) => setCopies(parseInt(e.target.value) || 1)}
                className="w-20 px-2 py-1 border rounded"
              />
            </div>
            <Button onClick={handlePrint} disabled={isPrinting}>
              {isPrinting ? 'Mencetak...' : '🖨️ Cetak'}
            </Button>
            <Button onClick={handleDownloadPDF} variant="outline">
              📄 Download PDF
            </Button>
            {onClose && (
              <Button onClick={onClose} variant="outline">
                Tutup
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      
      {/* Receipt Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Preview Kwitansi</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-white border-2 border-dashed border-gray-300 p-6 max-w-md mx-auto">
            {generateReceiptPreview(transactions, template)}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Helper function to generate print content
function generatePrintContent(transactions: FuelPurchaseWithRelations[], template: ReceiptTemplate, copies: number): string {
  let content = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Kwitansi BBM</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
        .receipt { max-width: 400px; margin: 0 auto; }
        .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 20px; }
        .title { font-size: 18px; font-weight: bold; margin-bottom: 5px; }
        .subtitle { font-size: 14px; color: #666; }
        .company-info { font-size: 12px; margin-top: 10px; }
        .detail { margin-bottom: 15px; }
        .detail-row { display: flex; justify-content: space-between; margin-bottom: 5px; }
        .label { font-weight: bold; }
        .value { }
        .total { border-top: 1px solid #000; padding-top: 10px; margin-top: 20px; }
        .footer { text-align: center; margin-top: 30px; font-size: 12px; }
        .signature { margin-top: 40px; }
        @media print {
          body { margin: 0; padding: 10px; }
          .receipt { max-width: none; }
        }
      </style>
    </head>
    <body>
  `
  
  // Generate multiple copies
  for (let copy = 1; copy <= copies; copy++) {
    content += generateReceiptHTML(transactions, template, copy)
    if (copy < copies) {
      content += '<div style="page-break-after: always;"></div>'
    }
  }
  
  content += `
    </body>
    </html>
  `
  
  return content
}

// Helper function to generate PDF content
function generatePDFContent(transactions: FuelPurchaseWithRelations[], template: ReceiptTemplate): string {
  return generatePrintContent(transactions, template, 1)
}

// Helper function to generate receipt HTML
function generateReceiptHTML(transactions: FuelPurchaseWithRelations[], template: ReceiptTemplate, copyNumber: number): string {
  const isMultiple = transactions.length > 1
  const totalLiters = transactions.reduce((sum, t) => sum + t.fuel_amount_liters, 0)
  const totalCost = transactions.reduce((sum, t) => sum + t.total_price, 0)
  
  let html = `
    <div class="receipt">
      <div class="header">
        <div class="title">${template.header.title}</div>
        ${template.header.subtitle ? `<div class="subtitle">${template.header.subtitle}</div>` : ''}
        ${template.header.companyInfo ? `
          <div class="company-info">
            <div>${template.header.companyInfo.name}</div>
            <div>${template.header.companyInfo.address}</div>
            <div>Telp: ${template.header.companyInfo.phone}</div>
          </div>
        ` : ''}
      </div>
  `
  
  // Transaction details
  if (isMultiple) {
    html += `
      <div class="detail">
        <div class="detail-row">
          <span class="label">Tanggal:</span>
          <span class="value">${formatDate(transactions[0].purchase_date)}</span>
        </div>
        ${template.fields.showEmployee ? `
          <div class="detail-row">
            <span class="label">Pegawai:</span>
            <span class="value">${transactions[0].employee.full_name}</span>
          </div>
        ` : ''}
        ${template.fields.showVehicle ? `
          <div class="detail-row">
            <span class="label">Kendaraan:</span>
            <span class="value">${transactions[0].vehicle.vehicle_name}</span>
          </div>
        ` : ''}
      </div>
      
      <div class="detail">
        <div style="font-weight: bold; margin-bottom: 10px;">Detail Pembelian:</div>
    `
    
    transactions.forEach((transaction, index) => {
      html += `
        <div style="margin-bottom: 10px; padding: 5px; border: 1px solid #eee;">
          <div class="detail-row">
            <span class="label">${index + 1}. SPBU:</span>
            <span class="value">${transaction.gas_station.name}</span>
          </div>
          <div class="detail-row">
            <span class="label">Jenis BBM:</span>
            <span class="value">${transaction.fuel_type.name}</span>
          </div>
          <div class="detail-row">
            <span class="label">Jumlah:</span>
            <span class="value">${formatNumber(transaction.fuel_amount_liters)} L</span>
          </div>
          <div class="detail-row">
            <span class="label">Harga/Liter:</span>
            <span class="value">${formatCurrency(transaction.price_per_liter)}</span>
          </div>
          <div class="detail-row">
            <span class="label">Subtotal:</span>
            <span class="value">${formatCurrency(transaction.total_price)}</span>
          </div>
        </div>
      `
    })
    
    html += `</div>`
  } else {
    const transaction = transactions[0]
    html += `
      <div class="detail">
        ${template.fields.showDate ? `
          <div class="detail-row">
            <span class="label">Tanggal:</span>
            <span class="value">${formatDate(transaction.purchase_date)}</span>
          </div>
        ` : ''}
        ${template.fields.showEmployee ? `
          <div class="detail-row">
            <span class="label">Pegawai:</span>
            <span class="value">${transaction.employee.full_name}</span>
          </div>
        ` : ''}
        ${template.fields.showVehicle ? `
          <div class="detail-row">
            <span class="label">Kendaraan:</span>
            <span class="value">${transaction.vehicle.vehicle_name}</span>
          </div>
        ` : ''}
        ${template.fields.showGasStation ? `
          <div class="detail-row">
            <span class="label">SPBU:</span>
            <span class="value">${transaction.gas_station.name}</span>
          </div>
        ` : ''}
        ${template.fields.showFuelType ? `
          <div class="detail-row">
            <span class="label">Jenis BBM:</span>
            <span class="value">${transaction.fuel_type.name}</span>
          </div>
        ` : ''}
        ${template.fields.showAmount ? `
          <div class="detail-row">
            <span class="label">Jumlah:</span>
            <span class="value">${formatNumber(transaction.fuel_amount_liters)} L</span>
          </div>
        ` : ''}
        ${template.fields.showPrice ? `
          <div class="detail-row">
            <span class="label">Harga/Liter:</span>
            <span class="value">${formatCurrency(transaction.price_per_liter)}</span>
          </div>
        ` : ''}
      </div>
    `
  }
  
  // Total
  html += `
    <div class="total">
      <div class="detail-row">
        <span class="label">Total Liter:</span>
        <span class="value">${formatNumber(totalLiters)} L</span>
      </div>
      <div class="detail-row">
        <span class="label">Total Harga:</span>
        <span class="value">${formatCurrency(totalCost)}</span>
      </div>
      ${template.fields.showAmountInWords ? `
        <div class="detail-row">
          <span class="label">Terbilang:</span>
          <span class="value">${transactions[0].amount_in_words || 'Belum diisi'}</span>
        </div>
      ` : ''}
    </div>
  `
  
  // Footer
  html += `
    <div class="footer">
      ${template.footer.notes ? `<div>${template.footer.notes}</div>` : ''}
      ${template.footer.signature ? `
        <div class="signature">
          <div>${template.footer.signature}</div>
          <div style="margin-top: 40px;">(_________________)</div>
        </div>
      ` : ''}
      ${template.footer.printDate ? `
        <div style="margin-top: 20px;">
          Dicetak pada: ${formatDate(new Date())}
        </div>
      ` : ''}
      ${copyNumber > 1 ? `<div>Salinan ke-${copyNumber}</div>` : ''}
    </div>
  </div>
  `
  
  return html
}

// Helper function to generate receipt preview
function generateReceiptPreview(transactions: FuelPurchaseWithRelations[], template: ReceiptTemplate): React.ReactNode {
  const isMultiple = transactions.length > 1
  const totalLiters = transactions.reduce((sum, t) => sum + t.fuel_amount_liters, 0)
  const totalCost = transactions.reduce((sum, t) => sum + t.total_price, 0)
  
  return (
    <div className="text-xs space-y-2">
      <div className="text-center border-b pb-2">
        <div className="font-bold text-sm">{template.header.title}</div>
        {template.header.subtitle && (
          <div className="text-gray-600">{template.header.subtitle}</div>
        )}
      </div>
      
      <div className="space-y-1">
        {template.fields.showDate && (
          <div className="flex justify-between">
            <span className="font-medium">Tanggal:</span>
            <span>{formatDate(transactions[0].purchase_date)}</span>
          </div>
        )}
        {template.fields.showEmployee && (
          <div className="flex justify-between">
            <span className="font-medium">Pegawai:</span>
            <span>{transactions[0].employee.full_name}</span>
          </div>
        )}
        {template.fields.showVehicle && (
          <div className="flex justify-between">
            <span className="font-medium">Kendaraan:</span>
            <span>{transactions[0].vehicle.vehicle_name}</span>
          </div>
        )}
        
        {isMultiple ? (
          <div>
            <div className="font-medium mb-1">Detail Pembelian:</div>
            {transactions.map((t, i) => (
              <div key={i} className="ml-2 text-xs border-l pl-2 mb-1">
                <div>{t.gas_station.name} - {t.fuel_type.name}</div>
                <div>{formatNumber(t.fuel_amount_liters)}L × {formatCurrency(t.price_per_liter)} = {formatCurrency(t.total_price)}</div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {template.fields.showGasStation && (
              <div className="flex justify-between">
                <span className="font-medium">SPBU:</span>
                <span>{transactions[0].gas_station.name}</span>
              </div>
            )}
            {template.fields.showFuelType && (
              <div className="flex justify-between">
                <span className="font-medium">Jenis BBM:</span>
                <span>{transactions[0].fuel_type.name}</span>
              </div>
            )}
            {template.fields.showAmount && (
              <div className="flex justify-between">
                <span className="font-medium">Jumlah:</span>
                <span>{formatNumber(transactions[0].fuel_amount_liters)} L</span>
              </div>
            )}
            {template.fields.showPrice && (
              <div className="flex justify-between">
                <span className="font-medium">Harga/Liter:</span>
                <span>{formatCurrency(transactions[0].price_per_liter)}</span>
              </div>
            )}
          </>
        )}
        
        <div className="border-t pt-1 mt-2">
          <div className="flex justify-between font-bold">
            <span>Total:</span>
            <span>{formatCurrency(totalCost)}</span>
          </div>
          {template.fields.showAmountInWords && (
            <div className="text-xs mt-1">
              {transactions[0].amount_in_words || 'Belum diisi'}
            </div>
          )}
        </div>
      </div>
      
      <div className="text-center text-xs text-gray-500 mt-4">
        {template.footer.notes}
      </div>
    </div>
  )
}

export type { ReceiptTemplate }
