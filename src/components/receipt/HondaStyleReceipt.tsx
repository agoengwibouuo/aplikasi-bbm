import React, { useState } from 'react'
import { Button } from '../ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { formatCurrency, formatDate, formatNumber } from '../../lib/utils'
import type { FuelPurchaseWithRelations } from '../../types'

interface HondaStyleReceiptProps {
  data: FuelPurchaseWithRelations | FuelPurchaseWithRelations[]
  template?: HondaStyleTemplate
  onClose?: () => void
  className?: string
}

interface HondaStyleTemplate {
  id: string
  name: string
  header: {
    title: string
    subtitle?: string
    companyInfo: {
      name: string
      address: string
      phone: string
      email?: string
    }
  }
  fields: {
    showDate: boolean
    showReceiptNumber: boolean
    showEmployee: boolean
    showVehicle: boolean
    showGasStation: boolean
    showFuelType: boolean
    showAmount: boolean
    showPrice: boolean
    showTotal: boolean
    showAmountInWords: boolean
    showNotes: boolean
    showSignature: boolean
  }
  footer: {
    signature?: string
    notes?: string
    printDate?: boolean
    receiptNumber?: string
  }
}

const hondaStyleTemplate: HondaStyleTemplate = {
  id: 'honda-style',
  name: 'Template Honda Style',
  header: {
    title: 'KWITANSI PEMBELIAN BBM',
    subtitle: 'Bukti Pembayaran Bahan Bakar Minyak',
    companyInfo: {
      name: 'PT. PERUSAHAAN ANDA',
      address: 'Jl. Alamat Perusahaan No. 123, Jakarta 12345',
      phone: 'Telp: (021) 1234-5678',
      email: 'Email: info@perusahaan.com'
    }
  },
  fields: {
    showDate: true,
    showReceiptNumber: true,
    showEmployee: true,
    showVehicle: true,
    showGasStation: true,
    showFuelType: true,
    showAmount: true,
    showPrice: true,
    showTotal: true,
    showAmountInWords: true,
    showNotes: true,
    showSignature: true
  },
  footer: {
    signature: 'Petugas',
    notes: 'Terima kasih atas kepercayaan Anda',
    printDate: true,
    receiptNumber: 'No. Kwitansi: '
  }
}

export const HondaStyleReceipt: React.FC<HondaStyleReceiptProps> = ({
  data,
  template = hondaStyleTemplate,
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
  
  // Generate receipt number
  const receiptNumber = `BBM-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`
  
  const handlePrint = async () => {
    setIsPrinting(true)
    
    try {
      // Create print content
      const printContent = generateHondaStylePrintContent(transactions, template, copies, receiptNumber)
      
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
      const pdfContent = generateHondaStylePDFContent(transactions, template, receiptNumber)
      
      // Create and download PDF (simplified version)
      const blob = new Blob([pdfContent], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `kwitansi-bbm-honda-style-${receiptNumber}.html`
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
          <CardTitle>Cetak Kwitansi Honda Style</CardTitle>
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
          <CardTitle>Preview Kwitansi Honda Style</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-white border-2 border-dashed border-gray-300 p-6 max-w-2xl mx-auto">
            {generateHondaStyleReceiptPreview(transactions, template, receiptNumber)}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Helper function to generate Honda style print content
function generateHondaStylePrintContent(transactions: FuelPurchaseWithRelations[], template: HondaStyleTemplate, copies: number, receiptNumber: string): string {
  let content = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Kwitansi BBM Honda Style</title>
      <style>
        body { 
          font-family: 'Arial', sans-serif; 
          margin: 0; 
          padding: 20px; 
          background: white;
          color: #333;
        }
        .receipt { 
          max-width: 800px; 
          margin: 0 auto; 
          border: 2px solid #000;
          padding: 30px;
          background: white;
        }
        .header { 
          text-align: center; 
          border-bottom: 3px solid #000; 
          padding-bottom: 20px; 
          margin-bottom: 30px; 
        }
        .title { 
          font-size: 28px; 
          font-weight: bold; 
          margin-bottom: 10px;
          text-transform: uppercase;
          letter-spacing: 3px;
          color: #000;
        }
        .subtitle { 
          font-size: 16px; 
          color: #666; 
          margin-bottom: 15px;
          font-style: italic;
        }
        .company-info { 
          font-size: 14px; 
          margin-top: 15px; 
          line-height: 1.6;
          font-weight: 500;
        }
        .receipt-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 25px;
          font-size: 16px;
          font-weight: bold;
          border-bottom: 2px solid #000;
          padding-bottom: 10px;
        }
        .detail { 
          margin-bottom: 25px; 
        }
        .detail-row { 
          display: flex; 
          justify-content: space-between; 
          margin-bottom: 12px;
          padding: 8px 0;
          border-bottom: 1px dotted #666;
          font-size: 16px;
        }
        .label { 
          font-weight: bold; 
          width: 250px;
          color: #000;
        }
        .value { 
          flex: 1;
          text-align: right;
          color: #333;
        }
        .total { 
          border-top: 3px solid #000; 
          padding-top: 20px; 
          margin-top: 30px; 
          font-size: 18px;
          font-weight: bold;
          background: #f8f8f8;
          padding: 20px;
          border-radius: 5px;
        }
        .footer { 
          text-align: center; 
          margin-top: 40px; 
          font-size: 14px; 
        }
        .signature { 
          margin-top: 60px; 
          display: flex;
          justify-content: space-between;
        }
        .signature-box {
          text-align: center;
          width: 200px;
        }
        .signature-line {
          border-top: 2px solid #000;
          margin-top: 50px;
          padding-top: 10px;
          font-weight: bold;
        }
        .amount-in-words {
          background: #f0f0f0;
          padding: 15px;
          border-radius: 5px;
          margin-top: 15px;
          font-style: italic;
          border-left: 4px solid #000;
        }
        @media print {
          body { margin: 0; padding: 10px; }
          .receipt { max-width: none; border: none; }
        }
      </style>
    </head>
    <body>
  `
  
  // Generate multiple copies
  for (let copy = 1; copy <= copies; copy++) {
    content += generateHondaStyleReceiptHTML(transactions, template, copy, receiptNumber)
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

// Helper function to generate Honda style PDF content
function generateHondaStylePDFContent(transactions: FuelPurchaseWithRelations[], template: HondaStyleTemplate, receiptNumber: string): string {
  return generateHondaStylePrintContent(transactions, template, 1, receiptNumber)
}

// Helper function to generate Honda style receipt HTML
function generateHondaStyleReceiptHTML(transactions: FuelPurchaseWithRelations[], template: HondaStyleTemplate, copyNumber: number, receiptNumber: string): string {
  const isMultiple = transactions.length > 1
  const totalLiters = transactions.reduce((sum, t) => sum + t.fuel_amount_liters, 0)
  const totalCost = transactions.reduce((sum, t) => sum + t.total_price, 0)
  
  let html = `
    <div class="receipt">
      <div class="header">
        <div class="title">${template.header.title}</div>
        ${template.header.subtitle ? `<div class="subtitle">${template.header.subtitle}</div>` : ''}
        <div class="company-info">
          <div><strong>${template.header.companyInfo.name}</strong></div>
          <div>${template.header.companyInfo.address}</div>
          <div>${template.header.companyInfo.phone}</div>
          ${template.header.companyInfo.email ? `<div>${template.header.companyInfo.email}</div>` : ''}
        </div>
      </div>
      
      <div class="receipt-info">
        <div>
          ${template.fields.showDate ? `<strong>Tanggal:</strong> ${formatDate(transactions[0].purchase_date)}` : ''}
        </div>
        <div>
          ${template.fields.showReceiptNumber ? `<strong>${template.footer.receiptNumber}${receiptNumber}</strong>` : ''}
        </div>
      </div>
  `
  
  // Transaction details
  if (isMultiple) {
    html += `
      <div class="detail">
        <div class="detail-row">
          <span class="label">Pegawai:</span>
          <span class="value">${transactions[0].employee.full_name}</span>
        </div>
        <div class="detail-row">
          <span class="label">Kendaraan:</span>
          <span class="value">${transactions[0].vehicle.vehicle_name} (${transactions[0].vehicle.license_plate || transactions[0].vehicle.bmn_number})</span>
        </div>
      </div>
      
      <div class="detail">
        <div style="font-weight: bold; margin-bottom: 20px; font-size: 18px; text-align: center; background: #f0f0f0; padding: 10px; border-radius: 5px;">Detail Pembelian:</div>
    `
    
    transactions.forEach((transaction, index) => {
      html += `
        <div style="margin-bottom: 20px; padding: 15px; border: 2px solid #ddd; background: #fafafa; border-radius: 5px;">
          <div class="detail-row">
            <span class="label">${index + 1}. SPBU:</span>
            <span class="value">${transaction.gas_station.name}</span>
          </div>
          <div class="detail-row">
            <span class="label">Jenis BBM:</span>
            <span class="value">${transaction.fuel_type.name}</span>
          </div>
          <div class="detail-row">
            <span class="label">Jumlah Liter:</span>
            <span class="value">${formatNumber(transaction.fuel_amount_liters)} L</span>
          </div>
          <div class="detail-row">
            <span class="label">Harga per Liter:</span>
            <span class="value">${formatCurrency(transaction.price_per_liter)}</span>
          </div>
          <div class="detail-row">
            <span class="label">Subtotal:</span>
            <span class="value"><strong>${formatCurrency(transaction.total_price)}</strong></span>
          </div>
        </div>
      `
    })
    
    html += `</div>`
  } else {
    const transaction = transactions[0]
    html += `
      <div class="detail">
        ${template.fields.showEmployee ? `
          <div class="detail-row">
            <span class="label">Pegawai:</span>
            <span class="value">${transaction.employee.full_name}</span>
          </div>
        ` : ''}
        ${template.fields.showVehicle ? `
          <div class="detail-row">
            <span class="label">Kendaraan:</span>
            <span class="value">${transaction.vehicle.vehicle_name} (${transaction.vehicle.license_plate || transaction.vehicle.bmn_number})</span>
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
            <span class="label">Jumlah Liter:</span>
            <span class="value">${formatNumber(transaction.fuel_amount_liters)} L</span>
          </div>
        ` : ''}
        ${template.fields.showPrice ? `
          <div class="detail-row">
            <span class="label">Harga per Liter:</span>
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
        <div class="amount-in-words">
          <strong>Terbilang:</strong> ${transactions[0].amount_in_words || 'Belum diisi'}
        </div>
      ` : ''}
    </div>
  `
  
  // Footer
  html += `
    <div class="footer">
      ${template.footer.notes ? `<div style="margin-bottom: 20px; font-style: italic;">${template.footer.notes}</div>` : ''}
      ${template.fields.showSignature ? `
        <div class="signature">
          <div class="signature-box">
            <div class="signature-line">${template.footer.signature}</div>
          </div>
          <div class="signature-box">
            <div class="signature-line">Penerima</div>
          </div>
        </div>
      ` : ''}
      ${template.footer.printDate ? `
        <div style="margin-top: 20px; font-size: 12px; color: #666;">
          Dicetak pada: ${formatDate(new Date())}
        </div>
      ` : ''}
      ${copyNumber > 1 ? `<div style="margin-top: 10px; font-weight: bold;">Salinan ke-${copyNumber}</div>` : ''}
    </div>
  </div>
  `
  
  return html
}

// Helper function to generate Honda style receipt preview
function generateHondaStyleReceiptPreview(transactions: FuelPurchaseWithRelations[], template: HondaStyleTemplate, receiptNumber: string): React.ReactNode {
  const isMultiple = transactions.length > 1
  const totalLiters = transactions.reduce((sum, t) => sum + t.fuel_amount_liters, 0)
  const totalCost = transactions.reduce((sum, t) => sum + t.total_price, 0)
  
  return (
    <div className="text-xs space-y-2">
      <div className="text-center border-b pb-3">
        <div className="font-bold text-lg uppercase tracking-wider text-black">{template.header.title}</div>
        {template.header.subtitle && (
          <div className="text-gray-600 text-sm italic">{template.header.subtitle}</div>
        )}
        <div className="text-xs mt-3">
          <div className="font-bold">{template.header.companyInfo.name}</div>
          <div>{template.header.companyInfo.address}</div>
          <div>{template.header.companyInfo.phone}</div>
        </div>
      </div>
      
      <div className="flex justify-between text-sm mb-3 font-bold border-b-2 border-black pb-2">
        <span>Tanggal: {formatDate(transactions[0].purchase_date)}</span>
        <span>{template.footer.receiptNumber}{receiptNumber}</span>
      </div>
      
      <div className="space-y-2">
        {template.fields.showEmployee && (
          <div className="flex justify-between border-b border-dotted border-gray-400 pb-1">
            <span className="font-bold">Pegawai:</span>
            <span>{transactions[0].employee.full_name}</span>
          </div>
        )}
        {template.fields.showVehicle && (
          <div className="flex justify-between border-b border-dotted border-gray-400 pb-1">
            <span className="font-bold">Kendaraan:</span>
            <span>{transactions[0].vehicle.vehicle_name}</span>
          </div>
        )}
        
        {isMultiple ? (
          <div>
            <div className="font-bold mb-2 text-center bg-gray-100 p-2 rounded">Detail Pembelian:</div>
            {transactions.map((t, i) => (
              <div key={i} className="ml-2 text-xs border-2 border-gray-300 p-2 mb-2 bg-gray-50 rounded">
                <div className="font-bold">{i + 1}. {t.gas_station.name} - {t.fuel_type.name}</div>
                <div>{formatNumber(t.fuel_amount_liters)}L × {formatCurrency(t.price_per_liter)} = {formatCurrency(t.total_price)}</div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {template.fields.showGasStation && (
              <div className="flex justify-between border-b border-dotted border-gray-400 pb-1">
                <span className="font-bold">SPBU:</span>
                <span>{transactions[0].gas_station.name}</span>
              </div>
            )}
            {template.fields.showFuelType && (
              <div className="flex justify-between border-b border-dotted border-gray-400 pb-1">
                <span className="font-bold">Jenis BBM:</span>
                <span>{transactions[0].fuel_type.name}</span>
              </div>
            )}
            {template.fields.showAmount && (
              <div className="flex justify-between border-b border-dotted border-gray-400 pb-1">
                <span className="font-bold">Jumlah:</span>
                <span>{formatNumber(transactions[0].fuel_amount_liters)} L</span>
              </div>
            )}
            {template.fields.showPrice && (
              <div className="flex justify-between border-b border-dotted border-gray-400 pb-1">
                <span className="font-bold">Harga/Liter:</span>
                <span>{formatCurrency(transactions[0].price_per_liter)}</span>
              </div>
            )}
          </>
        )}
        
        <div className="border-t-2 border-black pt-3 mt-3 bg-gray-100 p-3 rounded">
          <div className="flex justify-between font-bold text-lg">
            <span>Total:</span>
            <span>{formatCurrency(totalCost)}</span>
          </div>
          {template.fields.showAmountInWords && (
            <div className="text-xs mt-2 bg-gray-200 p-2 rounded border-l-4 border-black italic">
              <strong>Terbilang:</strong> {transactions[0].amount_in_words || 'Belum diisi'}
            </div>
          )}
        </div>
      </div>
      
      <div className="text-center text-xs text-gray-500 mt-4 italic">
        {template.footer.notes}
      </div>
    </div>
  )
}

export type { HondaStyleTemplate }
