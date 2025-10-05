import React, { useState } from 'react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import type { ReceiptTemplate } from './PrintReceipt'

interface ReceiptTemplateManagerProps {
  templates: ReceiptTemplate[]
  onSaveTemplate: (template: ReceiptTemplate) => void
  onDeleteTemplate: (templateId: string) => void
  onSelectTemplate: (template: ReceiptTemplate) => void
  selectedTemplate?: ReceiptTemplate
  className?: string
}

export const ReceiptTemplateManager: React.FC<ReceiptTemplateManagerProps> = ({
  templates,
  onSaveTemplate,
  onDeleteTemplate,
  onSelectTemplate,
  selectedTemplate,
  className = ''
}) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editingTemplate, setEditingTemplate] = useState<ReceiptTemplate | null>(null)
  const [showPreview, setShowPreview] = useState(false)

  const handleCreateNew = () => {
    const newTemplate: ReceiptTemplate = {
      id: `template_${Date.now()}`,
      name: 'Template Baru',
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
    setEditingTemplate(newTemplate)
    setIsEditing(true)
  }

  const handleEdit = (template: ReceiptTemplate) => {
    setEditingTemplate({ ...template })
    setIsEditing(true)
  }

  const handleSave = () => {
    if (editingTemplate) {
      onSaveTemplate(editingTemplate)
      setIsEditing(false)
      setEditingTemplate(null)
    }
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditingTemplate(null)
  }

  const handleDelete = (templateId: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus template ini?')) {
      onDeleteTemplate(templateId)
    }
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Template List */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Template Kwitansi</CardTitle>
            <Button onClick={handleCreateNew}>
              ➕ Template Baru
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {templates.map((template) => (
              <div
                key={template.id}
                className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                  selectedTemplate?.id === template.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => onSelectTemplate(template)}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium">{template.name}</div>
                    <div className="text-sm text-gray-500">
                      {template.header.title}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleEdit(template)
                      }}
                    >
                      ✏️ Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        setShowPreview(!showPreview)
                      }}
                    >
                      👁️ Preview
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDelete(template.id)
                      }}
                    >
                      🗑️ Hapus
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Template Editor */}
      {isEditing && editingTemplate && (
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Edit Template</CardTitle>
              <div className="flex gap-2">
                <Button onClick={handleSave}>
                  💾 Simpan
                </Button>
                <Button onClick={handleCancel} variant="outline">
                  ❌ Batal
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Basic Info */}
              <div>
                <h3 className="font-medium mb-3">Informasi Dasar</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Nama Template</label>
                    <Input
                      value={editingTemplate.name}
                      onChange={(e) =>
                        setEditingTemplate({
                          ...editingTemplate,
                          name: e.target.value
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Judul Kwitansi</label>
                    <Input
                      value={editingTemplate.header.title}
                      onChange={(e) =>
                        setEditingTemplate({
                          ...editingTemplate,
                          header: {
                            ...editingTemplate.header,
                            title: e.target.value
                          }
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Header Settings */}
              <div>
                <h3 className="font-medium mb-3">Pengaturan Header</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium mb-1">Subtitle</label>
                    <Input
                      value={editingTemplate.header.subtitle || ''}
                      onChange={(e) =>
                        setEditingTemplate({
                          ...editingTemplate,
                          header: {
                            ...editingTemplate.header,
                            subtitle: e.target.value
                          }
                        })
                      }
                    />
                  </div>
                  {editingTemplate.header.companyInfo && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Nama Perusahaan</label>
                        <Input
                          value={editingTemplate.header.companyInfo.name}
                          onChange={(e) =>
                            setEditingTemplate({
                              ...editingTemplate,
                              header: {
                                ...editingTemplate.header,
                                companyInfo: {
                                  ...editingTemplate.header.companyInfo!,
                                  name: e.target.value
                                }
                              }
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Alamat</label>
                        <Input
                          value={editingTemplate.header.companyInfo.address}
                          onChange={(e) =>
                            setEditingTemplate({
                              ...editingTemplate,
                              header: {
                                ...editingTemplate.header,
                                companyInfo: {
                                  ...editingTemplate.header.companyInfo!,
                                  address: e.target.value
                                }
                              }
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Telepon</label>
                        <Input
                          value={editingTemplate.header.companyInfo.phone}
                          onChange={(e) =>
                            setEditingTemplate({
                              ...editingTemplate,
                              header: {
                                ...editingTemplate.header,
                                companyInfo: {
                                  ...editingTemplate.header.companyInfo!,
                                  phone: e.target.value
                                }
                              }
                            })
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Field Settings */}
              <div>
                <h3 className="font-medium mb-3">Field yang Ditampilkan</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {Object.entries(editingTemplate.fields).map(([key, value]) => (
                    <label key={key} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={value}
                        onChange={(e) =>
                          setEditingTemplate({
                            ...editingTemplate,
                            fields: {
                              ...editingTemplate.fields,
                              [key]: e.target.checked
                            }
                          })
                        }
                      />
                      <span className="text-sm">
                        {getFieldLabel(key)}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Footer Settings */}
              <div>
                <h3 className="font-medium mb-3">Pengaturan Footer</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Catatan</label>
                    <Input
                      value={editingTemplate.footer.notes || ''}
                      onChange={(e) =>
                        setEditingTemplate({
                          ...editingTemplate,
                          footer: {
                            ...editingTemplate.footer,
                            notes: e.target.value
                          }
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Tanda Tangan</label>
                    <Input
                      value={editingTemplate.footer.signature || ''}
                      onChange={(e) =>
                        setEditingTemplate({
                          ...editingTemplate,
                          footer: {
                            ...editingTemplate.footer,
                            signature: e.target.value
                          }
                        })
                      }
                    />
                  </div>
                </div>
                <div className="mt-3">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={editingTemplate.footer.printDate || false}
                      onChange={(e) =>
                        setEditingTemplate({
                          ...editingTemplate,
                          footer: {
                            ...editingTemplate.footer,
                            printDate: e.target.checked
                          }
                        })
                      }
                    />
                    <span className="text-sm">Tampilkan tanggal cetak</span>
                  </label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

// Helper function to get field labels
function getFieldLabel(key: string): string {
  const labels: Record<string, string> = {
    showDate: 'Tanggal',
    showEmployee: 'Pegawai',
    showVehicle: 'Kendaraan',
    showGasStation: 'SPBU',
    showFuelType: 'Jenis BBM',
    showAmount: 'Jumlah Liter',
    showPrice: 'Harga per Liter',
    showTotal: 'Total Harga',
    showAmountInWords: 'Terbilang',
    showNotes: 'Catatan'
  }
  return labels[key] || key
}
