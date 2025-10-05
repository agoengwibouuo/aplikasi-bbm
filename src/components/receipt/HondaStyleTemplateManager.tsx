import React, { useState } from 'react'
import { Button } from '../ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import type { HondaStyleTemplate } from './HondaStyleReceipt'

interface HondaStyleTemplateManagerProps {
  onSelectTemplate: (template: HondaStyleTemplate) => void
  defaultTemplateId?: string
  onSetDefaultTemplate: (templateId: string) => void
}

const hondaStyleTemplates: HondaStyleTemplate[] = [
  {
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
  },
  {
    id: 'honda-simple',
    name: 'Template Honda Sederhana',
    header: {
      title: 'KWITANSI BBM',
      companyInfo: {
        name: 'PERUSAHAAN',
        address: 'Alamat Perusahaan',
        phone: 'Telp: 021-12345678'
      }
    },
    fields: {
      showDate: true,
      showReceiptNumber: false,
      showEmployee: true,
      showVehicle: true,
      showGasStation: true,
      showFuelType: true,
      showAmount: true,
      showPrice: true,
      showTotal: true,
      showAmountInWords: false,
      showNotes: false,
      showSignature: true
    },
    footer: {
      signature: 'Petugas',
      notes: 'Terima kasih',
      printDate: false,
      receiptNumber: ''
    }
  },
  {
    id: 'honda-detailed',
    name: 'Template Honda Detail',
    header: {
      title: 'KWITANSI PEMBELIAN BAHAN BAKAR MINYAK',
      subtitle: 'Bukti Pembayaran Resmi',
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
      signature: 'Petugas Pengisian BBM',
      notes: 'Kwitansi ini adalah bukti pembayaran yang sah',
      printDate: true,
      receiptNumber: 'Nomor Kwitansi: '
    }
  }
]

export const HondaStyleTemplateManager: React.FC<HondaStyleTemplateManagerProps> = ({
  onSelectTemplate,
  defaultTemplateId,
  onSetDefaultTemplate
}) => {
  const [templates] = useState<HondaStyleTemplate[]>(hondaStyleTemplates)
  const [selectedTemplate, setSelectedTemplate] = useState<HondaStyleTemplate | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editingTemplate, setEditingTemplate] = useState<HondaStyleTemplate | null>(null)

  const handleSelectTemplate = (templateId: string) => {
    const template = templates.find(t => t.id === templateId)
    if (template) {
      setSelectedTemplate(template)
      onSelectTemplate(template)
    }
  }

  const handleEditTemplate = (template: HondaStyleTemplate) => {
    setEditingTemplate({ ...template })
    setIsEditing(true)
  }

  const handleSaveTemplate = () => {
    if (editingTemplate) {
      // In a real app, you would save to database
      console.log('Saving Honda style template:', editingTemplate)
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
          <CardTitle>Template Kwitansi Honda Style</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pilih Template Honda Style
              </label>
              <Select
                value={selectedTemplate?.id || ''}
                onChange={(e) => handleSelectTemplate(e.target.value)}
                options={templates.map(template => ({
                  value: template.id,
                  label: template.name
                }))}
                placeholder="Pilih template kwitansi Honda style"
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
            <CardTitle>Preview Template Honda Style</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="border rounded p-4 bg-gray-50">
                <div className="text-center">
                  <div className="font-bold text-lg uppercase tracking-wider text-black">{selectedTemplate.header.title}</div>
                  {selectedTemplate.header.subtitle && (
                    <div className="text-sm text-gray-600 italic">{selectedTemplate.header.subtitle}</div>
                  )}
                  <div className="text-xs mt-2">
                    <div className="font-bold">{selectedTemplate.header.companyInfo.name}</div>
                    <div>{selectedTemplate.header.companyInfo.address}</div>
                    <div>{selectedTemplate.header.companyInfo.phone}</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="font-medium mb-2">Field yang Ditampilkan:</div>
                  <div className="space-y-1">
                    {Object.entries(selectedTemplate.fields).map(([key, value]) => (
                      <div key={key} className="flex items-center gap-2">
                        <span className={value ? 'text-green-600' : 'text-gray-400'}>
                          {value ? '✅' : '❌'}
                        </span>
                        <span className="text-xs">
                          {key.replace('show', '').replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="font-medium mb-2">Footer:</div>
                  <div className="space-y-1 text-xs">
                    {selectedTemplate.footer.signature && (
                      <div>Signature: {selectedTemplate.footer.signature}</div>
                    )}
                    {selectedTemplate.footer.notes && (
                      <div>Notes: {selectedTemplate.footer.notes}</div>
                    )}
                    {selectedTemplate.footer.printDate && (
                      <div>Print Date: ✅</div>
                    )}
                    {selectedTemplate.footer.receiptNumber && (
                      <div>Receipt Number: {selectedTemplate.footer.receiptNumber}</div>
                    )}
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
            <CardTitle>Edit Template Honda Style</CardTitle>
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
                  label="Nama Perusahaan"
                  value={editingTemplate.header.companyInfo.name}
                  onChange={(e) => setEditingTemplate({
                    ...editingTemplate,
                    header: {
                      ...editingTemplate.header,
                      companyInfo: {
                        ...editingTemplate.header.companyInfo,
                        name: e.target.value
                      }
                    }
                  })}
                />
                <Input
                  label="Alamat Perusahaan"
                  value={editingTemplate.header.companyInfo.address}
                  onChange={(e) => setEditingTemplate({
                    ...editingTemplate,
                    header: {
                      ...editingTemplate.header,
                      companyInfo: {
                        ...editingTemplate.header.companyInfo,
                        address: e.target.value
                      }
                    }
                  })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Telepon"
                  value={editingTemplate.header.companyInfo.phone}
                  onChange={(e) => setEditingTemplate({
                    ...editingTemplate,
                    header: {
                      ...editingTemplate.header,
                      companyInfo: {
                        ...editingTemplate.header.companyInfo,
                        phone: e.target.value
                      }
                    }
                  })}
                />
                <Input
                  label="Email"
                  value={editingTemplate.header.companyInfo.email || ''}
                  onChange={(e) => setEditingTemplate({
                    ...editingTemplate,
                    header: {
                      ...editingTemplate.header,
                      companyInfo: {
                        ...editingTemplate.header.companyInfo,
                        email: e.target.value
                      }
                    }
                  })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Signature"
                  value={editingTemplate.footer.signature || ''}
                  onChange={(e) => setEditingTemplate({
                    ...editingTemplate,
                    footer: {
                      ...editingTemplate.footer,
                      signature: e.target.value
                    }
                  })}
                />
                <Input
                  label="Notes"
                  value={editingTemplate.footer.notes || ''}
                  onChange={(e) => setEditingTemplate({
                    ...editingTemplate,
                    footer: {
                      ...editingTemplate.footer,
                      notes: e.target.value
                    }
                  })}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button onClick={handleCancelEdit} variant="outline">
                  Batal
                </Button>
                <Button onClick={handleSaveTemplate}>
                  Simpan Template Honda Style
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
