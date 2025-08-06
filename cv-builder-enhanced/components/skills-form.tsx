"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Plus, X, Zap } from 'lucide-react'
import { Skill } from "@/types/resume"

interface SkillsFormProps {
  data: Skill[]
  onChange: (data: Skill[]) => void
  onNext: () => void
  onPrevious: () => void
}

const skillSuggestions = [
  "JavaScript", "Python", "React", "Node.js", "TypeScript", "Java", "C++", "SQL",
  "Project Management", "Leadership", "Communication", "Problem Solving",
  "Adobe Photoshop", "Figma", "Microsoft Office", "Google Analytics"
]

export default function SkillsForm({ data, onChange, onNext, onPrevious }: SkillsFormProps) {
  const [skills, setSkills] = useState<Skill[]>(data)
  const [newSkill, setNewSkill] = useState('')

  // Only sync when external data changes
  useEffect(() => {
    setSkills(data)
  }, [data])

  const updateSkills = (newSkills: Skill[]) => {
    setSkills(newSkills)
    onChange(newSkills)
  }

  const addSkill = (skillName?: string) => {
    const name = skillName || newSkill.trim()
    if (name && !skills.some(skill => skill.name.toLowerCase() === name.toLowerCase())) {
      const skill: Skill = {
        id: Date.now().toString(),
        name,
        level: 3
      }
      updateSkills([...skills, skill])
      setNewSkill('')
    }
  }

  const removeSkill = (id: string) => {
    updateSkills(skills.filter(skill => skill.id !== id))
  }

  const updateSkillLevel = (id: string, level: number) => {
    const updatedSkills = skills.map(skill => 
      skill.id === id ? { ...skill, level } : skill
    )
    updateSkills(updatedSkills)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addSkill()
    }
  }

  const getLevelText = (level: number) => {
    switch (level) {
      case 1: return 'Beginner'
      case 2: return 'Basic'
      case 3: return 'Intermediate'
      case 4: return 'Advanced'
      case 5: return 'Expert'
      default: return 'Intermediate'
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Skills</CardTitle>
        <CardDescription>
          Add your technical and soft skills. Rate your proficiency level for each skill.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Add New Skill */}
        <div className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                placeholder="Enter a skill (e.g., JavaScript, Project Management)"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyPress={handleKeyPress}
              />
            </div>
            <Button onClick={() => addSkill()} disabled={!newSkill.trim()}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {/* Skill Suggestions */}
          <div>
            <Label className="text-sm text-slate-600 mb-2 block">Popular Skills:</Label>
            <div className="flex flex-wrap gap-2">
              {skillSuggestions
                .filter(suggestion => !skills.some(skill => skill.name.toLowerCase() === suggestion.toLowerCase()))
                .slice(0, 8)
                .map((suggestion) => (
                <Button
                  key={suggestion}
                  variant="outline"
                  size="sm"
                  onClick={() => addSkill(suggestion)}
                  className="text-xs"
                >
                  + {suggestion}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Skills List */}
        {skills.length === 0 ? (
          <div className="text-center py-8 border-2 border-dashed border-slate-300 rounded-lg">
            <Zap className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No skills added yet</h3>
            <p className="text-slate-600">Add your first skill to get started</p>
          </div>
        ) : (
          <div className="space-y-4">
            <Label>Your Skills ({skills.length})</Label>
            <div className="space-y-3">
              {skills.map((skill) => (
                <Card key={skill.id} className="border-slate-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">{skill.name}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeSkill(skill.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">Proficiency Level</Label>
                        <Badge variant="secondary">{getLevelText(skill.level)}</Badge>
                      </div>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((level) => (
                          <button
                            key={level}
                            onClick={() => updateSkillLevel(skill.id, level)}
                            className={`w-8 h-8 rounded border-2 transition-colors ${
                              level <= skill.level
                                ? 'bg-blue-500 border-blue-500'
                                : 'border-slate-300 hover:border-slate-400'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between pt-6">
          <Button variant="outline" onClick={onPrevious}>
            ← Previous
          </Button>
          <Button onClick={onNext} disabled={skills.length === 0}>
            Next: Languages →
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
