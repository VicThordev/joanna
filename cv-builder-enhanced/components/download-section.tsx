"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, RotateCcw, CheckCircle } from 'lucide-react'
import { ResumeData } from "@/types/resume"

interface DownloadSectionProps {
  resumeData: ResumeData
  onPrevious: () => void
  onStartOver: () => void
}

export default function DownloadSection({ resumeData, onPrevious, onStartOver }: DownloadSectionProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  const downloadPDF = async () => {
    setIsGenerating(true)
    
    // Simulate PDF generation
    setTimeout(() => {
      // In a real app, you would generate and download the PDF here
      const event = new CustomEvent('showToast', { 
        detail: { message: 'PDF downloaded successfully!', type: 'success' } 
      })
      window.dispatchEvent(event)
      setIsGenerating(false)
    }, 2000)
  }

  const downloadWord = async () => {
    setIsGenerating(true)
    
    // Simulate Word document generation
    setTimeout(() => {
      // In a real app, you would generate and download the Word document here
      const event = new CustomEvent('showToast', { 
        detail: { message: 'Word document downloaded successfully!', type: 'success' } 
      })
      window.dispatchEvent(event)
      setIsGenerating(false)
    }, 2000)
  }

  const getCompletionStats = () => {
    let completed = 0
    let total = 0

    // Check required sections
    if (resumeData.personal.firstName && resumeData.personal.lastName && 
        resumeData.personal.email && resumeData.personal.jobTitle) {
      completed++
    }
    total++

    if (resumeData.experiences.length > 0) completed++
    total++

    if (resumeData.educations.length > 0) completed++
    total++

    if (resumeData.skills.length > 0) completed++
    total++

    // Optional sections
    if (resumeData.summary) completed++
    if (resumeData.languages.length > 0) completed++
    if (resumeData.certifications.length > 0) completed++
    total += 3

    return { completed, total, percentage: Math.round((completed / total) * 100) }
  }

  const stats = getCompletionStats()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle className="h-6 w-6 text-green-500" />
          Your Resume is Ready!
        </CardTitle>
        <CardDescription>
          Congratulations! Your professional resume is complete and ready to download.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Completion Summary */}
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-green-800">Profile Completion</span>
              <Badge className="bg-green-500">{stats.percentage}%</Badge>
            </div>
            <div className="text-sm text-green-700">
              {stats.completed} of {stats.total} sections completed
            </div>
          </CardContent>
        </Card>

        {/* Resume Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4">
              <h4 className="font-medium mb-2">Personal Information</h4>
              <p className="text-sm text-slate-600">
                {resumeData.personal.firstName} {resumeData.personal.lastName}
              </p>
              <p className="text-sm text-slate-600">{resumeData.personal.jobTitle}</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <h4 className="font-medium mb-2">Content Summary</h4>
              <div className="space-y-1 text-sm text-slate-600">
                <div>{resumeData.experiences.length} work experience(s)</div>
                <div>{resumeData.educations.length} education(s)</div>
                <div>{resumeData.skills.length} skill(s)</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Download Options */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Download Your Resume</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button
              onClick={downloadPDF}
              disabled={isGenerating}
              className="h-16 text-lg"
              size="lg"
            >
              {isGenerating ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Generating...
                </div>
              ) : (
                <>
                  <FileText className="h-5 w-5 mr-2" />
                  Download as PDF
                </>
              )}
            </Button>
            
            <Button
              variant="outline"
              onClick={downloadWord}
              disabled={isGenerating}
              className="h-16 text-lg"
              size="lg"
            >
              {isGenerating ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-slate-600"></div>
                  Generating...
                </div>
              ) : (
                <>
                  <Download className="h-5 w-5 mr-2" />
                  Download as Word
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Additional Actions */}
        <div className="pt-6 border-t">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" onClick={onStartOver}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Create Another Resume
            </Button>
          </div>
        </div>

        <div className="flex justify-between pt-6">
          <Button variant="outline" onClick={onPrevious}>
            ← Previous
          </Button>
          <div></div>
        </div>
      </CardContent>
    </Card>
  )
}
