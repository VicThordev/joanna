"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Lightbulb } from 'lucide-react'

interface SummaryFormProps {
  data: string
  onChange: (data: string) => void
  onNext: () => void
  onPrevious: () => void
}

const summaryTips = [
  "Keep it concise (2-3 sentences)",
  "Highlight your key achievements",
  "Include relevant keywords for your industry",
  "Focus on what value you bring to employers"
]

export default function SummaryForm({ data, onChange, onNext, onPrevious }: SummaryFormProps) {
  const [summary, setSummary] = useState(data)

  // Only sync when external data changes
  useEffect(() => {
    setSummary(data)
  }, [data])

  const handleSummaryChange = (value: string) => {
    setSummary(value)
    onChange(value)
  }

  const wordCount = summary.trim().split(/\s+/).filter(word => word.length > 0).length

  return (
    <Card>
      <CardHeader>
        <CardTitle>Professional Summary</CardTitle>
        <CardDescription>
          Write a compelling summary that highlights your key qualifications and career objectives.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Lightbulb className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900 mb-2">Writing Tips</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                {summaryTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-blue-600">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="summary">Professional Summary</Label>
            <Badge variant={wordCount > 100 ? "destructive" : "secondary"}>
              {wordCount} words
            </Badge>
          </div>
          <Textarea
            id="summary"
            placeholder="Experienced professional with over X years in [your field]. Proven track record of [key achievement]. Skilled in [relevant skills] with a passion for [what drives you]. Seeking to leverage expertise in [specific area] to drive success at [type of company]."
            value={summary}
            onChange={(e) => handleSummaryChange(e.target.value)}
            rows={6}
            className="resize-none"
          />
          <p className="text-sm text-slate-600">
            Recommended: 50-100 words. Current: {wordCount} words
          </p>
        </div>

        <div className="flex justify-between pt-6">
          <Button variant="outline" onClick={onPrevious}>
            ← Previous
          </Button>
          <Button onClick={onNext}>
            Next: Work Experience →
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
