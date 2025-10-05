import React, { useState } from 'react'
import { Button } from '../ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import type { GovernmentReceiptTemplate } from './GovernmentReceipt'

interface GovernmentTemplateManagerProps {
  onSelectTemplate: (template: GovernmentReceiptTemplate) => void
  defaultTemplateId?: string
  onSetDefaultTemplate: (templateId: string) => void
}

const governmentTemplates: GovernmentReceiptTemplate[] = [
  {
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
  },
  {
    id: 'government-simple',
    name: 'Template Pemerintah Sederhana',
    header: {
      title: 'KUITANSI PEMBAYARAN',
      fiscalYear: '2025',
      voucherNumber: 'K/ /2025',
      accountGroup: '7314.EBA.994.002.523121.D',
      fundSource: 'RM'
    },
    paymentDetails: {
      receivedFrom: 'Kuasa Pengguna Anggaran',
      amount: 0,
      amountInWords: '',
      paymentFor: 'Pembelian BBM Kendaraan Operasional',
      location: 'Yogyakarta',
      date: 'Juni 2025'
    },
    payer: {
      name: 'Petugas',
      nip: '000000000000000000',
      position: 'Yang Membayarkan'
    },
    paymentOrder: {
      name: 'Pejabat Pembuat Komitmen',
      nip: '000000000000000000',
      position: 'A.n Kuasa Pengguna Anggaran'
    },
    treasurer: {
      name: 'Bendahara',
      nip: '000000000000000000',
      position: 'Bendahara Pengeluaran'
    },
    verification: {
      statement: 'Barang telah diterima dengan baik',
      responsibleOfficial: 'pejabat yang bertanggung jawab'
    }
  },
  {
    id: 'government-detailed',
    name: 'Template Pemerintah Detail',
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
]

export const GovernmentTemplateManager: React.FC<GovernmentTemplateManagerProps> = ({
  onSelectTemplate,
  defaultTemplateId,
  onSetDefaultTemplate
}) => {
  const [templates] = useState<GovernmentReceiptTemplate[]>(governmentTemplates)
  const [selectedTemplate, setSelectedTemplate] = useState<GovernmentReceiptTemplate | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editingTemplate, setEditingTemplate] = useState<GovernmentReceiptTemplate | null>(null)

  const handleSelectTemplate = (templateId: string) => {
    const template = templates.find(t => t.id === templateId)
    if (template) {
      setSelectedTemplate(template)
      onSelectTemplate(template)
    }
  }

  const handleEditTemplate = (template: GovernmentReceiptTemplate) => {
    setEditingTemplate({ ...template })
    setIsEditing(true)
  }

  const handleSaveTemplate = () => {
    if (editingTemplate) {
      // In a real app, you would save to database
      console.log('Saving government template:', editingTemplate)
      setIsEditing(false)
      setEditingTemplate(null)
    }
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setEditingTemplate(null)
  }

  return (
    <div className="space-y-4">
      {/* Template Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Template Kwitansi Pemerintah</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pilih Template Kwitansi Pemerintah
              </label>
              <Select
                value={selectedTemplate?.id || ''}
                onChange={(e) => handleSelectTemplate(e.target.value)}
                options={templates.map(template => ({
                  value: template.id,
                  label: template.name
                }))}
                placeholder="Pilih template kwitansi pemerintah"
              />
            </div>

            {selectedTemplate && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Template Terpilih:</span>
                  <span className="text-sm text-gray-600">{selectedTemplate.name}</span>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => handleEditTemplate(selectedTemplate)}
                  >
                    ✏️ Edit Template
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onSetDefaultTemplate(selectedTemplate.id)}
                  >
                    ⭐ Set Default
                  </Button>
                </div>
              </div>
            )}

            {defaultTemplateId && (
              <div className="text-sm text-green-600">
                ✅ Template default: {templates.find(t => t.id === defaultTemplateId)?.name}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Template Preview */}
      {selectedTemplate && (
        <Card>
          <CardHeader>
            <CardTitle>Preview Template Kwitansi Pemerintah</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="border rounded p-4 bg-gray-50">
                <div className="text-center">
                  <div className="font-bold text-sm uppercase">{selectedTemplate.header.title}</div>
                  <div className="text-xs mt-2">
                    <div>THN. ANGGARAN: {selectedTemplate.header.fiscalYear}</div>
                    <div>NOMOR BUKTI: {selectedTemplate.header.voucherNumber}</div>
                    <div>KELOMPOK AKUN: {selectedTemplate.header.accountGroup}</div>
                    <div>SUMBER DANA: {selectedTemplate.header.fundSource}</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="font-medium mb-2">Informasi Pembayaran:</div>
                  <div className="space-y-1 text-xs">
                    <div><strong>Diterima dari:</strong> {selectedTemplate.paymentDetails.receivedFrom}</div>
                    <div><strong>Untuk:</strong> {selectedTemplate.paymentDetails.paymentFor}</div>
                    <div><strong>Lokasi:</strong> {selectedTemplate.paymentDetails.location}</div>
                    <div><strong>Tanggal:</strong> {selectedTemplate.paymentDetails.date}</div>
                  </div>
                </div>

                <div>
                  <div className="font-medium mb-2">Pejabat:</div>
                  <div className="space-y-1 text-xs">
                    <div><strong>Pembayar:</strong> {selectedTemplate.payer.name}</div>
                    <div><strong>NIP:</strong> {selectedTemplate.payer.nip}</div>
                    <div><strong>Pejabat Pembuat Komitmen:</strong> {selectedTemplate.paymentOrder.name}</div>
                    <div><strong>Bendahara:</strong> {selectedTemplate.treasurer.name}</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Template Editor */}
      {isEditing && editingTemplate && (
        <Card>
          <CardHeader>
            <CardTitle>Edit Template Kwitansi Pemerintah</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Nama Template"
                  value={editingTemplate.name}
                  onChange={(e) => setEditingTemplate({
                    ...editingTemplate,
                    name: e.target.value
                  })}
                />
                <Input
                  label="Judul Kwitansi"
                  value={editingTemplate.header.title}
                  onChange={(e) => setEditingTemplate({
                    ...editingTemplate,
                    header: {
                      ...editingTemplate.header,
                      title: e.target.value
                    }
                  })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Tahun Anggaran"
                  value={editingTemplate.header.fiscalYear}
                  onChange={(e) => setEditingTemplate({
                    ...editingTemplate,
                    header: {
                      ...editingTemplate.header,
                      fiscalYear: e.target.value
                    }
                  })}
                />
                <Input
                  label="Nomor Bukti"
                  value={editingTemplate.header.voucherNumber}
                  onChange={(e) => setEditingTemplate({
                    ...editingTemplate,
                    header: {
                      ...editingTemplate.header,
                      voucherNumber: e.target.value
                    }
                  })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Kelompok Akun"
                  value={editingTemplate.header.accountGroup}
                  onChange={(e) => setEditingTemplate({
                    ...editingTemplate,
                    header: {
                      ...editingTemplate.header,
                      accountGroup: e.target.value
                    }
                  })}
                />
                <Input
                  label="Sumber Dana"
                  value={editingTemplate.header.fundSource}
                  onChange={(e) => setEditingTemplate({
                    ...editingTemplate,
                    header: {
                      ...editingTemplate.header,
                      fundSource: e.target.value
                    }
                  })}
                />
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Diterima dari
                  </label>
                  <textarea
                    value={editingTemplate.paymentDetails.receivedFrom}
                    onChange={(e) => setEditingTemplate({
                      ...editingTemplate,
                      paymentDetails: {
                        ...editingTemplate.paymentDetails,
                        receivedFrom: e.target.value
                      }
                    })}
                    rows={2}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Untuk Pembayaran
                  </label>
                  <textarea
                    value={editingTemplate.paymentDetails.paymentFor}
                    onChange={(e) => setEditingTemplate({
                      ...editingTemplate,
                      paymentDetails: {
                        ...editingTemplate.paymentDetails,
                        paymentFor: e.target.value
                      }
                    })}
                    rows={3}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Lokasi"
                  value={editingTemplate.paymentDetails.location}
                  onChange={(e) => setEditingTemplate({
                    ...editingTemplate,
                    paymentDetails: {
                      ...editingTemplate.paymentDetails,
                      location: e.target.value
                    }
                  })}
                />
                <Input
                  label="Tanggal"
                  value={editingTemplate.paymentDetails.date}
                  onChange={(e) => setEditingTemplate({
                    ...editingTemplate,
                    paymentDetails: {
                      ...editingTemplate.paymentDetails,
                      date: e.target.value
                    }
                  })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nama Pembayar
                  </label>
                  <input
                    type="text"
                    value={editingTemplate.payer.name}
                    onChange={(e) => setEditingTemplate({
                      ...editingTemplate,
                      payer: {
                        ...editingTemplate.payer,
                        name: e.target.value
                      }
                    })}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    NIP Pembayar
                  </label>
                  <input
                    type="text"
                    value={editingTemplate.payer.nip}
                    onChange={(e) => setEditingTemplate({
                      ...editingTemplate,
                      payer: {
                        ...editingTemplate.payer,
                        nip: e.target.value
                      }
                    })}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Jabatan Pembayar
                  </label>
                  <input
                    type="text"
                    value={editingTemplate.payer.position}
                    onChange={(e) => setEditingTemplate({
                      ...editingTemplate,
                      payer: {
                        ...editingTemplate.payer,
                        position: e.target.value
                      }
                    })}
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button onClick={handleCancelEdit} variant="outline">
                  Batal
                </Button>
                <Button onClick={handleSaveTemplate}>
                  Simpan Template Pemerintah
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
