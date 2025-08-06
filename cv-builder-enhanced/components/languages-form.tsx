"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, Globe } from 'lucide-react'
import { Language } from "@/types/resume"

interface LanguagesFormProps {
  data: Language[]
  onChange: (data: Language[]) => void
  onNext: () => void
  onPrevious: () => void
}

const proficiencyLevels = [
  { value: 'native', label: 'Native' },
  { value: 'fluent', label: 'Fluent' },
  { value: 'advanced', label: 'Advanced' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'basic', label: 'Basic' }
]

export default function LanguagesForm({ data, onChange, onNext, onPrevious }: LanguagesFormProps) {
  const [languages, setLanguages] = useState<Language[]>(data)

  // Only sync when external data changes
  useEffect(() => {
    setLanguages(data)
  }, [data])

  const updateLanguages = (newLanguages: Language[]) => {
    setLanguages(newLanguages)
    onChange(newLanguages)
  }

  const addLanguage = () => {
    const newLanguage: Language = {
      id: Date.now().toString(),
      name: '',
      level: 'intermediate'
    }
    updateLanguages([...languages, newLanguage])
  }

  const updateLanguage = (id: string, field: keyof Language, value: string) => {
    const updatedLanguages = languages.map(lang => 
      lang.id === id ? { ...lang, [field]: value } : lang
    )
    updateLanguages(updatedLanguages)
  }

  const removeLanguage = (id: string) => {
    updateLanguages(languages.filter(lang => lang.id !== id))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Languages</CardTitle>
        <CardDescription>
          Add languages you speak and your proficiency level. This section is optional.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {languages.length === 0 ? (
          <div className="text-center py-8 border-2 border-dashed border-slate-300 rounded-lg">
            <Globe className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No languages added yet</h3>
            <p className="text-slate-600 mb-4">Add languages you speak to stand out</p>
            <Button onClick={addLanguage}>
              <Plus className="h-4 w-4 mr-2" />
              Add Language
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {languages.map((language, index) => (
              <Card key={language.id} className="border-slate-200">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">#{index + 1}</Badge>
                      <span className="font-medium">
                        {language.name || 'New Language'}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeLanguage(language.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Language</Label>
                      <Input
                        placeholder="English, Spanish, French..."
                        value={language.name}
                        onChange={(e) => updateLanguage(language.id, 'name', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Proficiency Level</Label>
                      <Select 
                        value={language.level} 
                        onValueChange={(value) => updateLanguage(language.id, 'level', value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {proficiencyLevels.map((level) => (
                            <SelectItem key={level.value} value={level.value}>
                              {level.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Button variant="outline" onClick={addLanguage} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Another Language
            </Button>
          </div>
        )}

        <div className="flex justify-between pt-6">
          <Button variant="outline" onClick={onPrevious}>
            ← Previous
          </Button>
          <Button onClick={onNext}>
            Next: Certifications →
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
