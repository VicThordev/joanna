"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, GraduationCap } from 'lucide-react'
import { Education } from "@/types/resume"

interface EducationFormProps {
  data: Education[]
  onChange: (data: Education[]) => void
  onNext: () => void
  onPrevious: () => void
}

export default function EducationForm({ data, onChange, onNext, onPrevious }: EducationFormProps) {
  const [educations, setEducations] = useState<Education[]>(data)

  // Only sync when external data changes
  useEffect(() => {
    setEducations(data)
  }, [data])

  const updateEducations = (newEducations: Education[]) => {
    setEducations(newEducations)
    onChange(newEducations)
  }

  const addEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      degree: '',
      field: '',
      school: '',
      year: '',
      gpa: ''
    }
    updateEducations([...educations, newEducation])
  }

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    const updatedEducations = educations.map(edu => 
      edu.id === id ? { ...edu, [field]: value } : edu
    )
    updateEducations(updatedEducations)
  }

  const removeEducation = (id: string) => {
    updateEducations(educations.filter(edu => edu.id !== id))
  }

  const hasValidEducation = educations.some(edu => edu.degree && edu.school)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Education</CardTitle>
        <CardDescription>
          Add your educational background, starting with your highest degree.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {educations.length === 0 ? (
          <div className="text-center py-8 border-2 border-dashed border-slate-300 rounded-lg">
            <GraduationCap className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No education added yet</h3>
            <p className="text-slate-600 mb-4">Add your educational background</p>
            <Button onClick={addEducation}>
              <Plus className="h-4 w-4 mr-2" />
              Add Education
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {educations.map((education, index) => (
              <Card key={education.id} className="border-slate-200">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">#{index + 1}</Badge>
                      <span className="font-medium">
                        {education.degree || 'New Education'}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeEducation(education.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Degree *</Label>
                      <Input
                        placeholder="Bachelor of Science"
                        value={education.degree}
                        onChange={(e) => updateEducation(education.id, 'degree', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Field of Study</Label>
                      <Input
                        placeholder="Computer Science"
                        value={education.field}
                        onChange={(e) => updateEducation(education.id, 'field', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Institution *</Label>
                      <Input
                        placeholder="University Name"
                        value={education.school}
                        onChange={(e) => updateEducation(education.id, 'school', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Graduation Year</Label>
                      <Input
                        placeholder="2020"
                        value={education.year}
                        onChange={(e) => updateEducation(education.id, 'year', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>GPA (Optional)</Label>
                    <Input
                      placeholder="3.8/4.0"
                      value={education.gpa}
                      onChange={(e) => updateEducation(education.id, 'gpa', e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}

            <Button variant="outline" onClick={addEducation} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Another Education
            </Button>
          </div>
        )}

        <div className="flex justify-between pt-6">
          <Button variant="outline" onClick={onPrevious}>
            ← Previous
          </Button>
          <Button onClick={onNext} disabled={!hasValidEducation}>
            Next: Skills →
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
