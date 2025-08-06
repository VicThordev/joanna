"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, Award } from 'lucide-react'
import { Certification } from "@/types/resume"

interface CertificationsFormProps {
  data: Certification[]
  onChange: (data: Certification[]) => void
  onNext: () => void
  onPrevious: () => void
}

export default function CertificationsForm({ data, onChange, onNext, onPrevious }: CertificationsFormProps) {
  const [certifications, setCertifications] = useState<Certification[]>(data)

  // Only sync when external data changes
  useEffect(() => {
    setCertifications(data)
  }, [data])

  const updateCertifications = (newCertifications: Certification[]) => {
    setCertifications(newCertifications)
    onChange(newCertifications)
  }

  const addCertification = () => {
    const newCertification: Certification = {
      id: Date.now().toString(),
      name: '',
      organization: '',
      date: '',
      credentialId: ''
    }
    updateCertifications([...certifications, newCertification])
  }

  const updateCertification = (id: string, field: keyof Certification, value: string) => {
    const updatedCertifications = certifications.map(cert => 
      cert.id === id ? { ...cert, [field]: value } : cert
    )
    updateCertifications(updatedCertifications)
  }

  const removeCertification = (id: string) => {
    updateCertifications(certifications.filter(cert => cert.id !== id))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Certifications</CardTitle>
        <CardDescription>
          Add your professional certifications and achievements. This section is optional.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {certifications.length === 0 ? (
          <div className="text-center py-8 border-2 border-dashed border-slate-300 rounded-lg">
            <Award className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No certifications added yet</h3>
            <p className="text-slate-600 mb-4">Add your certifications to showcase your expertise</p>
            <Button onClick={addCertification}>
              <Plus className="h-4 w-4 mr-2" />
              Add Certification
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {certifications.map((certification, index) => (
              <Card key={certification.id} className="border-slate-200">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">#{index + 1}</Badge>
                      <span className="font-medium">
                        {certification.name || 'New Certification'}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeCertification(certification.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Certification Name</Label>
                      <Input
                        placeholder="AWS Certified Solutions Architect"
                        value={certification.name}
                        onChange={(e) => updateCertification(certification.id, 'name', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Issuing Organization</Label>
                      <Input
                        placeholder="Amazon Web Services"
                        value={certification.organization}
                        onChange={(e) => updateCertification(certification.id, 'organization', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Issue Date</Label>
                      <Input
                        type="month"
                        value={certification.date}
                        onChange={(e) => updateCertification(certification.id, 'date', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Credential ID (Optional)</Label>
                      <Input
                        placeholder="ABC123XYZ"
                        value={certification.credentialId}
                        onChange={(e) => updateCertification(certification.id, 'credentialId', e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Button variant="outline" onClick={addCertification} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Another Certification
            </Button>
          </div>
        )}

        <div className="flex justify-between pt-6">
          <Button variant="outline" onClick={onPrevious}>
            ← Previous
          </Button>
          <Button onClick={onNext}>
            Next: Choose Template →
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
