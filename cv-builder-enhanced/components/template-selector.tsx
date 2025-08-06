"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check } from 'lucide-react'

interface TemplateSelectorProps {
  selectedTemplate: string
  onChange: (template: string) => void
  onNext: () => void
  onPrevious: () => void
}

const templates = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and contemporary design with blue accents',
    preview: 'bg-gradient-to-b from-blue-500 to-white'
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional professional layout',
    preview: 'border-t-4 border-blue-800'
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple and elegant design',
    preview: 'border-b border-slate-300'
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Eye-catching design for creative professionals',
    preview: 'bg-gradient-to-br from-purple-500 via-blue-500 to-white'
  }
]

export default function TemplateSelector({ selectedTemplate, onChange, onNext, onPrevious }: TemplateSelectorProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Choose Your Template</CardTitle>
        <CardDescription>
          Select a professional template that best represents your style and industry.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {templates.map((template) => (
            <Card
              key={template.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                selectedTemplate === template.id
                  ? 'ring-2 ring-blue-500 border-blue-500'
                  : 'border-slate-200'
              }`}
              onClick={() => onChange(template.id)}
            >
              <div className="relative">
                {selectedTemplate === template.id && (
                  <div className="absolute top-2 right-2 z-10">
                    <Badge className="bg-blue-500">
                      <Check className="h-3 w-3 mr-1" />
                      Selected
                    </Badge>
                  </div>
                )}
                
                {/* Template Preview */}
                <div className={`h-32 ${template.preview} rounded-t-lg relative overflow-hidden`}>
                  <div className="absolute inset-0 p-4 text-xs">
                    <div className="text-slate-800 font-semibold mb-1">John Doe</div>
                    <div className="text-slate-600 text-xs mb-2">Software Engineer</div>
                    <div className="space-y-1">
                      <div className="h-1 bg-slate-300 rounded w-3/4"></div>
                      <div className="h-1 bg-slate-300 rounded w-1/2"></div>
                      <div className="h-1 bg-slate-300 rounded w-2/3"></div>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-1">{template.name}</h3>
                  <p className="text-sm text-slate-600">{template.description}</p>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex justify-between pt-6">
          <Button variant="outline" onClick={onPrevious}>
            ← Previous
          </Button>
          <Button onClick={onNext}>
            Next: Download →
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
