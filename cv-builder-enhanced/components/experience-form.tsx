"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, Briefcase } from 'lucide-react'
import { Experience } from "@/types/resume"

interface ExperienceFormProps {
  data: Experience[]
  onChange: (data: Experience[]) => void
  onNext: () => void
  onPrevious: () => void
}

export default function ExperienceForm({ data, onChange, onNext, onPrevious }: ExperienceFormProps) {
  const [experiences, setExperiences] = useState<Experience[]>(data)

  // Only sync when external data changes
  useEffect(() => {
    setExperiences(data)
  }, [data])

  const updateExperiences = (newExperiences: Experience[]) => {
    setExperiences(newExperiences)
    onChange(newExperiences)
  }

  const addExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      title: '',
      company: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    }
    updateExperiences([...experiences, newExperience])
  }

  const updateExperience = (id: string, field: keyof Experience, value: string | boolean) => {
    const updatedExperiences = experiences.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    )
    updateExperiences(updatedExperiences)
  }

  const removeExperience = (id: string) => {
    updateExperiences(experiences.filter(exp => exp.id !== id))
  }

  const hasValidExperience = experiences.some(exp => exp.title && exp.company)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Work Experience</CardTitle>
        <CardDescription>
          Add your professional experience, starting with your most recent position.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {experiences.length === 0 ? (
          <div className="text-center py-8 border-2 border-dashed border-slate-300 rounded-lg">
            <Briefcase className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No experience added yet</h3>
            <p className="text-slate-600 mb-4">Add your first work experience to get started</p>
            <Button onClick={addExperience}>
              <Plus className="h-4 w-4 mr-2" />
              Add Experience
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {experiences.map((experience, index) => (
              <Card key={experience.id} className="border-slate-200">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">#{index + 1}</Badge>
                      <span className="font-medium">
                        {experience.title || 'New Experience'}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeExperience(experience.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Job Title *</Label>
                      <Input
                        placeholder="Software Engineer"
                        value={experience.title}
                        onChange={(e) => updateExperience(experience.id, 'title', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Company *</Label>
                      <Input
                        placeholder="Company Name"
                        value={experience.company}
                        onChange={(e) => updateExperience(experience.id, 'company', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Start Date</Label>
                      <Input
                        type="month"
                        value={experience.startDate}
                        onChange={(e) => updateExperience(experience.id, 'startDate', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>End Date</Label>
                      <Input
                        type="month"
                        value={experience.endDate}
                        onChange={(e) => updateExperience(experience.id, 'endDate', e.target.value)}
                        disabled={experience.current}
                      />
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id={`current-${experience.id}`}
                          checked={experience.current}
                          onChange={(e) => {
                            updateExperience(experience.id, 'current', e.target.checked)
                            if (e.target.checked) {
                              updateExperience(experience.id, 'endDate', '')
                            }
                          }}
                          className="rounded"
                        />
                        <Label htmlFor={`current-${experience.id}`} className="text-sm">
                          I currently work here
                        </Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      placeholder="• Developed and maintained web applications using React and Node.js&#10;• Led a team of 5 developers on multiple projects&#10;• Improved application performance by 40% through optimization"
                      value={experience.description}
                      onChange={(e) => updateExperience(experience.id, 'description', e.target.value)}
                      rows={4}
                    />
                    <p className="text-sm text-slate-600">
                      Use bullet points to highlight your key achievements and responsibilities
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Button variant="outline" onClick={addExperience} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Another Experience
            </Button>
          </div>
        )}

        <div className="flex justify-between pt-6">
          <Button variant="outline" onClick={onPrevious}>
            ← Previous
          </Button>
          <Button onClick={onNext} disabled={!hasValidExperience}>
            Next: Education →
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
