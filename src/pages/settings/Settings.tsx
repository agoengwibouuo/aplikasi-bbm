import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { GovernmentTemplateManager } from '../../components/receipt/GovernmentTemplateManager'
import { GovernmentReceipt, type GovernmentReceiptTemplate } from '../../components/receipt/GovernmentReceipt'
import type { FuelPurchaseWithRelations } from '../../types'
import { formatCurrency, formatDate, formatNumber } from '../../lib/utils'

// Mock data for preview
const mockFuelPurchase: FuelPurchaseWithRelations = {
  id: 'mock-id-123',
  purchase_date: '2024-07-26',
  month: 'July',
  vehicle_id: 'vehicle-1',
  employee_id: 'employee-1',
  gas_station_id: 'gas-station-1',
  fuel_type_id: 'fuel-type-1',
  fuel_amount_liters: 25.5,
  price_per_liter: 14500,
  total_price: 369750,
  amount_in_words: 'Tiga ratus enam puluh sembilan ribu tujuh ratus lima puluh rupiah',
  notes: 'Pembelian rutin bulanan untuk kendaraan operasional.',
  created_at: '2024-07-26T10:00:00Z',
  updated_at: '2024-07-26T10:00:00Z',
  vehicle: {
    id: 'vehicle-1',
    bmn_number: 'BMN-001',
    vehicle_name: 'Toyota Innova',
    license_plate: 'B 1234 ABC',
    account_number: 'ACC-001',
    vehicle_type_id: 'type-1',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
    vehicle_type: {
      id: 'type-1',
      name: 'Mobil Penumpang',
      description: 'Kendaraan roda empat untuk penumpang',
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z',
    },
  },
  employee: {
    id: 'employee-1',
    nip: '198109192025211036',
    full_name: 'Agung Nugroho',
    position: 'Manager',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  gas_station: {
    id: 'gas-station-1',
    name: 'SPBU 4455105',
    location: 'Jl. Raya Bogor KM 20',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
  fuel_type: {
    id: 'fuel-type-1',
    name: 'Pertamax',
    description: 'Bahan bakar bensin oktan tinggi',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
}

export const Settings: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<GovernmentReceiptTemplate | undefined>(undefined)
  const [companyName, setCompanyName] = useState('PT. BBM Management')
  const [companyAddress, setCompanyAddress] = useState('Jl. Contoh No. 123, Jakarta')
  const [companyPhone, setCompanyPhone] = useState('021-12345678')
  const [defaultTemplateId, setDefaultTemplateId] = useState<string | undefined>(undefined)

  const handleSelectTemplate = (template: GovernmentReceiptTemplate) => {
    setSelectedTemplate(template)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 lg:p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600">Kelola template kwitansi pemerintah dan pengaturan sistem</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Template Management */}
          <div>
            <GovernmentTemplateManager
              onSelectTemplate={handleSelectTemplate}
              defaultTemplateId={defaultTemplateId}
              onSetDefaultTemplate={setDefaultTemplateId}
            />
          </div>

          {/* Company Information & Preview */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Informasi Perusahaan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  label="Nama Perusahaan"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
                <Input
                  label="Alamat Perusahaan"
                  value={companyAddress}
                  onChange={(e) => setCompanyAddress(e.target.value)}
                />
                <Input
                  label="Telepon Perusahaan"
                  value={companyPhone}
                  onChange={(e) => setCompanyPhone(e.target.value)}
                />
                <Button>Simpan Informasi Perusahaan</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Preview Kwitansi Pemerintah</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedTemplate ? (
                  <GovernmentReceipt
                    data={mockFuelPurchase}
                    template={selectedTemplate}
                    className="border rounded-lg p-4"
                  />
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    Pilih template untuk melihat preview kwitansi pemerintah
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Features Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Fitur Kwitansi Pemerintah</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg">
                <div className="font-medium text-green-600 mb-2">✅ Template Pemerintah</div>
                <div className="text-sm text-gray-600">
                  Template kwitansi resmi pemerintah sesuai dengan format yang ditunjukkan dalam gambar
                </div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="font-medium text-blue-600 mb-2">🖨️ Cetak Langsung</div>
                <div className="text-sm text-gray-600">
                  Cetak kwitansi langsung dari browser dengan format yang sudah dioptimalkan untuk printer
                </div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="font-medium text-purple-600 mb-2">📄 Download PDF</div>
                <div className="text-sm text-gray-600">
                  Download kwitansi dalam format PDF untuk arsip atau pengiriman digital
                </div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="font-medium text-orange-600 mb-2">📋 Multiple Copies</div>
                <div className="text-sm text-gray-600">
                  Cetak beberapa salinan sekaligus untuk kebutuhan arsip dan distribusi
                </div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="font-medium text-red-600 mb-2">🎨 Customizable</div>
                <div className="text-sm text-gray-600">
                  Sesuaikan template dengan informasi perusahaan dan field yang ditampilkan
                </div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="font-medium text-indigo-600 mb-2">📱 Responsive</div>
                <div className="text-sm text-gray-600">
                  Preview kwitansi yang responsif dan mudah dilihat di berbagai ukuran layar
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Usage Instructions */}
        <Card>
          <CardHeader>
            <CardTitle>Cara Menggunakan Kwitansi Pemerintah</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-blue-600">1</span>
                </div>
                <div>
                  <div className="font-medium">Pilih Template</div>
                  <div className="text-sm text-gray-600">
                    Pilih template kwitansi yang sesuai dengan kebutuhan perusahaan Anda
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-blue-600">2</span>
                </div>
                <div>
                  <div className="font-medium">Edit Informasi Perusahaan</div>
                  <div className="text-sm text-gray-600">
                    Sesuaikan nama, alamat, dan informasi kontak perusahaan
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-blue-600">3</span>
                </div>
                <div>
                  <div className="font-medium">Preview Kwitansi</div>
                  <div className="text-sm text-gray-600">
                    Lihat preview kwitansi sebelum mencetak untuk memastikan format sudah sesuai
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-blue-600">4</span>
                </div>
                <div>
                  <div className="font-medium">Cetak atau Download</div>
                  <div className="text-sm text-gray-600">
                    Cetak langsung atau download PDF untuk arsip dan distribusi
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}