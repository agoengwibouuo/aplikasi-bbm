import React, { useState } from 'react'
import { Button } from '../ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { formatCurrency, formatDate, formatNumber } from '../../lib/utils'
import type { FuelPurchaseWithRelations } from '../../types'

interface GovernmentReceiptProps {
  data: FuelPurchaseWithRelations | FuelPurchaseWithRelations[]
  template?: GovernmentReceiptTemplate
  onClose?: () => void
  className?: string
}

interface GovernmentReceiptTemplate {
  id: string
  name: string
  header: {
    title: string
    fiscalYear: string
    voucherNumber: string
    accountGroup: string
    fundSource: string
  }
  paymentDetails: {
    receivedFrom: string
    amount: number
    amountInWords: string
    paymentFor: string
    location: string
    date: string
  }
  payer: {
    name: string
    nip: string
    position: string
  }
  paymentOrder: {
    name: string
    nip: string
    position: string
  }
  treasurer: {
    name: string
    nip: string
    position: string
  }
  verification: {
    statement: string
    responsibleOfficial: string
  }
}

const governmentTemplate: GovernmentReceiptTemplate = {
  id: 'government',
  name: 'Template Kwitansi Pemerintah',
  header: {
    title: 'KUITANSI / BUKTI PEMBAYARAN',
    fiscalYear: '2025',
    voucherNumber: 'K/ /2025',
    accountGroup: '7314.EBA.994.002.523121.D',
    fundSource: 'RM'
  },
  paymentDetails: {
    receivedFrom: 'Kuasa Pengguna Anggaran / Pejabat Pembuat Komitmen Balai Pemantapan Kawasan Hutan Wilayah XI',
    amount: 0,
    amountInWords: '',
    paymentFor: 'Belanja Pemeliharaan Peralatan dan Mesin berupa Pembelian BBM Pertamax Kendaraan Operasional Roda 2 Honda Supra Nopol AB 2492 IH Nomor Inventaris 3020104001.10 dengan nota terlampir',
    location: 'Yogyakarta',
    date: 'Juni 2025'
  },
  payer: {
    name: 'Sri Widiastuti Lestari, S.Hut., M.Sc.',
    nip: '197006151998032003',
    position: 'Yang Membayarkan'
  },
  paymentOrder: {
    name: 'Dony Setiawan Septiono, S.T., M.T.',
    nip: '19800909 200912 1 002',
    position: 'A.n Kuasa Pengguna Anggaran/ Pejabat Pembuat Komitmen'
  },
  treasurer: {
    name: 'Ahmad Taufan, A.Md.',
    nip: '19890225 201502 1 002',
    position: 'Bendahara Pengeluaran'
  },
  verification: {
    statement: 'Barang/Pekerjaan tersebut telah diterima/diselesaikan dengan lengkap dan baik',
    responsibleOfficial: 'pejabat yang bertanggung jawab'
  }
}

export const GovernmentReceipt: React.FC<GovernmentReceiptProps> = ({
  data,
  template = governmentTemplate,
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
  
  // Generate voucher number
  const voucherNumber = `K/${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}/2025`
  
  const handlePrint = async () => {
    setIsPrinting(true)
    
    try {
      // Create print content
      const printContent = generateGovernmentPrintContent(transactions, template, copies, voucherNumber, totalCost)
      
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
      const pdfContent = generateGovernmentPDFContent(transactions, template, voucherNumber, totalCost)
      
      // Create and download PDF (simplified version)
      const blob = new Blob([pdfContent], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `kwitansi-pemerintah-${voucherNumber}.html`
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
          <CardTitle>Cetak Kwitansi Pemerintah</CardTitle>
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
          <CardTitle>Preview Kwitansi Pemerintah</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-white border-2 border-dashed border-gray-300 p-6 max-w-4xl mx-auto">
            {generateGovernmentReceiptPreview(transactions, template, voucherNumber, totalCost)}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Helper function to generate government print content
function generateGovernmentPrintContent(transactions: FuelPurchaseWithRelations[], template: GovernmentReceiptTemplate, copies: number, voucherNumber: string, totalCost: number): string {
  let content = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Kwitansi Pemerintah</title>
      <style>
        body { 
          font-family: 'Arial', sans-serif; 
          margin: 0; 
          padding: 20px; 
          background: white;
          color: #000;
          font-size: 12px;
        }
        .receipt { 
          max-width: 800px; 
          margin: 0 auto; 
          border: 1px solid #000;
          padding: 20px;
          background: white;
        }
        .header-table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 20px;
        }
        .header-table td {
          border: 1px solid #000;
          padding: 8px;
          vertical-align: top;
        }
        .header-table .label {
          font-weight: bold;
          width: 30%;
        }
        .header-table .value {
          width: 70%;
        }
        .main-title {
          font-size: 16px;
          font-weight: bold;
          text-align: center;
          margin: 20px 0;
          text-transform: uppercase;
        }
        .payment-details {
          margin: 20px 0;
        }
        .detail-row {
          margin-bottom: 15px;
          line-height: 1.4;
        }
        .detail-label {
          font-weight: bold;
          display: inline-block;
          width: 150px;
          vertical-align: top;
        }
        .detail-value {
          display: inline-block;
          width: calc(100% - 150px);
          vertical-align: top;
        }
        .amount-section {
          background: #f0f0f0;
          padding: 15px;
          border: 1px solid #000;
          margin: 20px 0;
        }
        .amount-number {
          font-size: 16px;
          font-weight: bold;
          text-align: center;
          margin-bottom: 10px;
        }
        .amount-words {
          font-size: 14px;
          text-align: center;
          font-style: italic;
        }
        .signature-section {
          margin-top: 40px;
        }
        .signature-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 30px;
        }
        .signature-box {
          text-align: center;
          width: 200px;
        }
        .signature-line {
          border-top: 1px solid #000;
          margin-top: 40px;
          padding-top: 5px;
          font-size: 11px;
        }
        .verification-section {
          margin-top: 30px;
          padding: 15px;
          border: 1px solid #000;
          background: #f9f9f9;
        }
        .verification-statement {
          font-style: italic;
          margin-bottom: 20px;
        }
        .verification-signature {
          text-align: center;
        }
        .verification-line {
          border-top: 1px solid #000;
          margin-top: 30px;
          padding-top: 5px;
          font-size: 11px;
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
    content += generateGovernmentReceiptHTML(transactions, template, copy, voucherNumber, totalCost)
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

// Helper function to generate government PDF content
function generateGovernmentPDFContent(transactions: FuelPurchaseWithRelations[], template: GovernmentReceiptTemplate, voucherNumber: string, totalCost: number): string {
  return generateGovernmentPrintContent(transactions, template, 1, voucherNumber, totalCost)
}

// Helper function to generate government receipt HTML
function generateGovernmentReceiptHTML(transactions: FuelPurchaseWithRelations[], template: GovernmentReceiptTemplate, copyNumber: number, voucherNumber: string, totalCost: number): string {
  const transaction = transactions[0]
  const amountInWords = transaction.amount_in_words || 'Belum diisi'
  
  let html = `
    <div class="receipt">
      <!-- Header Table -->
      <table class="header-table">
        <tr>
          <td class="label">THN. ANGGARAN</td>
          <td class="value">${template.header.fiscalYear}</td>
          <td class="label">NOMOR BUKTI</td>
          <td class="value">${voucherNumber}</td>
        </tr>
        <tr>
          <td class="label">KELOMPOK AKUN</td>
          <td class="value">${template.header.accountGroup}</td>
          <td class="label">SUMBER DANA</td>
          <td class="value">${template.header.fundSource}</td>
        </tr>
      </table>
      
      <!-- Main Title -->
      <div class="main-title">${template.header.title}</div>
      
      <!-- Payment Details -->
      <div class="payment-details">
        <div class="detail-row">
          <span class="detail-label">Sudah terima dari:</span>
          <span class="detail-value">${template.paymentDetails.receivedFrom}</span>
        </div>
        
        <div class="amount-section">
          <div class="amount-number">Rp${formatNumber(totalCost)},-</div>
          <div class="amount-words">(=== ${amountInWords} ===)</div>
        </div>
        
        <div class="detail-row">
          <span class="detail-label">Untuk Pembayaran:</span>
          <span class="detail-value">${template.paymentDetails.paymentFor}</span>
        </div>
        
        <div class="detail-row">
          <span class="detail-label">Lokasi dan Tanggal:</span>
          <span class="detail-value">${template.paymentDetails.location}, ${template.paymentDetails.date}</span>
        </div>
        
        <div class="detail-row">
          <span class="detail-label">Yang Membayarkan:</span>
          <span class="detail-value">${template.payer.name}<br>NIP: ${template.payer.nip}</span>
        </div>
      </div>
      
      <!-- Signature Section -->
      <div class="signature-section">
        <div class="signature-row">
          <div class="signature-box">
            <div class="signature-line">${template.paymentOrder.position}</div>
            <div style="margin-top: 20px;">
              <strong>${template.paymentOrder.name}</strong><br>
              NIP: ${template.paymentOrder.nip}
            </div>
          </div>
          <div class="signature-box">
            <div class="signature-line">Lunas dibayar</div>
            <div style="margin-top: 20px;">
              Tanggal: _______________
            </div>
          </div>
          <div class="signature-box">
            <div class="signature-line">${template.treasurer.position}</div>
            <div style="margin-top: 20px;">
              <strong>${template.treasurer.name}</strong><br>
              NIP: ${template.treasurer.nip}
            </div>
          </div>
        </div>
      </div>
      
      <!-- Verification Section -->
      <div class="verification-section">
        <div class="verification-statement">
          ${template.verification.statement}
        </div>
        <div class="verification-signature">
          <div class="verification-line">${template.verification.responsibleOfficial}</div>
        </div>
      </div>
      
      ${copyNumber > 1 ? `<div style="text-align: center; margin-top: 20px; font-weight: bold;">Salinan ke-${copyNumber}</div>` : ''}
    </div>
  `
  
  return html
}

// Helper function to generate government receipt preview
function generateGovernmentReceiptPreview(transactions: FuelPurchaseWithRelations[], template: GovernmentReceiptTemplate, voucherNumber: string, totalCost: number): React.ReactNode {
  const transaction = transactions[0]
  const amountInWords = transaction.amount_in_words || 'Belum diisi'
  
  return (
    <div className="text-xs space-y-2">
      {/* Header Table */}
      <table className="w-full border-collapse border border-black text-xs">
        <tr>
          <td className="border border-black p-1 font-bold w-1/4">THN. ANGGARAN</td>
          <td className="border border-black p-1 w-1/4">{template.header.fiscalYear}</td>
          <td className="border border-black p-1 font-bold w-1/4">NOMOR BUKTI</td>
          <td className="border border-black p-1 w-1/4">{voucherNumber}</td>
        </tr>
        <tr>
          <td className="border border-black p-1 font-bold">KELOMPOK AKUN</td>
          <td className="border border-black p-1">{template.header.accountGroup}</td>
          <td className="border border-black p-1 font-bold">SUMBER DANA</td>
          <td className="border border-black p-1">{template.header.fundSource}</td>
        </tr>
      </table>
      
      {/* Main Title */}
      <div className="text-center font-bold text-sm uppercase my-3">
        {template.header.title}
      </div>
      
      {/* Payment Details */}
      <div className="space-y-2">
        <div>
          <span className="font-bold">Sudah terima dari:</span><br/>
          <span className="ml-4">{template.paymentDetails.receivedFrom}</span>
        </div>
        
        <div className="bg-gray-100 p-2 border border-black text-center">
          <div className="font-bold text-sm">Rp{formatNumber(totalCost)},-</div>
          <div className="text-xs italic">(=== {amountInWords} ===)</div>
        </div>
        
        <div>
          <span className="font-bold">Untuk Pembayaran:</span><br/>
          <span className="ml-4">{template.paymentDetails.paymentFor}</span>
        </div>
        
        <div>
          <span className="font-bold">Lokasi dan Tanggal:</span>
          <span className="ml-2">{template.paymentDetails.location}, {template.paymentDetails.date}</span>
        </div>
        
        <div>
          <span className="font-bold">Yang Membayarkan:</span><br/>
          <span className="ml-4">{template.payer.name}<br/>NIP: {template.payer.nip}</span>
        </div>
      </div>
      
      {/* Signature Section */}
      <div className="mt-4">
        <div className="flex justify-between">
          <div className="text-center w-1/3">
            <div className="border-t border-black mt-8 pt-1 text-xs">
              {template.paymentOrder.position}
            </div>
            <div className="mt-2 text-xs">
              <strong>{template.paymentOrder.name}</strong><br/>
              NIP: {template.paymentOrder.nip}
            </div>
          </div>
          <div className="text-center w-1/3">
            <div className="border-t border-black mt-8 pt-1 text-xs">
              Lunas dibayar
            </div>
            <div className="mt-2 text-xs">
              Tanggal: _______________
            </div>
          </div>
          <div className="text-center w-1/3">
            <div className="border-t border-black mt-8 pt-1 text-xs">
              {template.treasurer.position}
            </div>
            <div className="mt-2 text-xs">
              <strong>{template.treasurer.name}</strong><br/>
              NIP: {template.treasurer.nip}
            </div>
          </div>
        </div>
      </div>
      
      {/* Verification Section */}
      <div className="mt-4 p-2 border border-black bg-gray-50">
        <div className="text-xs italic mb-2">
          {template.verification.statement}
        </div>
        <div className="text-center">
          <div className="border-t border-black mt-4 pt-1 text-xs">
            {template.verification.responsibleOfficial}
          </div>
        </div>
      </div>
    </div>
  )
}

export type { GovernmentReceiptTemplate }
