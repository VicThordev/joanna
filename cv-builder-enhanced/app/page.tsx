"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { User, FileText, Briefcase, GraduationCap, Zap, Globe, Award, Palette, Download, Menu, Save, Eye, Sparkles } from 'lucide-react'
import PersonalDetailsForm from "@/components/personal-details-form"
import SummaryForm from "@/components/summary-form"
import ExperienceForm from "@/components/experience-form"
import EducationForm from "@/components/education-form"
import SkillsForm from "@/components/skills-form"
import LanguagesForm from "@/components/languages-form"
import CertificationsForm from "@/components/certifications-form"
import TemplateSelector from "@/components/template-selector"
import DownloadSection from "@/components/download-section"
import ResumePreview from "@/components/resume-preview"
import { ResumeData, Section } from "@/types/resume"

const sections: Section[] = [
  { id: 'personal', title: 'Personal Details', icon: User, required: true },
  { id: 'summary', title: 'Professional Summary', icon: FileText, required: false },
  { id: 'experience', title: 'Work Experience', icon: Briefcase, required: true },
  { id: 'education', title: 'Education', icon: GraduationCap, required: true },
  { id: 'skills', title: 'Skills', icon: Zap, required: true },
  { id: 'languages', title: 'Languages', icon: Globe, required: false },
  { id: 'certifications', title: 'Certifications', icon: Award, required: false },
  { id: 'template', title: 'Choose Template', icon: Palette, required: true },
  { id: 'download', title: 'Download', icon: Download, required: false },
]

const initialResumeData: ResumeData = {
  personal: {
    firstName: '',
    lastName: '',
    jobTitle: '',
    email: '',
    phone: '',
    linkedin: '',
    website: '',
    city: '',
    country: ''
  },
  summary: '',
  experiences: [],
  educations: [],
  skills: [],
  languages: [],
  certifications: [],
  template: 'modern'
}

export default function CVBuilder() {
  const [currentSection, setCurrentSection] = useState<string>('personal')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load saved data on mount
  useEffect(() => {
    const saved = localStorage.getItem('cvBuilderData')
    if (saved) {
      try {
        const data = JSON.parse(saved)
        setResumeData(data)
      } catch (error) {
        console.error('Error loading saved data:', error)
      }
    }
    setIsLoaded(true)
  }, [])

  // Save data whenever resumeData changes (but only after initial load)
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('cvBuilderData', JSON.stringify(resumeData))
    }
  }, [resumeData, isLoaded])

  // Calculate completed sections
  const completedSections = useMemo(() => {
    const completed = new Set<string>()
    
    // Check personal section
    if (resumeData.personal.firstName && resumeData.personal.lastName && 
        resumeData.personal.email && resumeData.personal.jobTitle) {
      completed.add('personal')
    }
    
    // Check summary
    if (resumeData.summary && resumeData.summary.trim().length > 0) {
      completed.add('summary')
    }
    
    // Check experience
    if (resumeData.experiences.length > 0) {
      completed.add('experience')
    }
    
    // Check education
    if (resumeData.educations.length > 0) {
      completed.add('education')
    }
    
    // Check skills
    if (resumeData.skills.length > 0) {
      completed.add('skills')
    }
    
    // Check languages
    if (resumeData.languages.length > 0) {
      completed.add('languages')
    }
    
    // Check certifications
    if (resumeData.certifications.length > 0) {
      completed.add('certifications')
    }
    
    // Template is always completed if selected
    if (resumeData.template) {
      completed.add('template')
    }
    
    return completed
  }, [resumeData])

  const updateResumeData = useCallback((section: keyof ResumeData, data: any) => {
    setResumeData(prev => ({
      ...prev,
      [section]: data
    }))
  }, [])

  const getCompletionPercentage = useCallback(() => {
    const requiredSections = sections.filter(s => s.required).length
    const completedRequired = sections.filter(s => s.required && completedSections.has(s.id)).length
    return Math.round((completedRequired / requiredSections) * 100)
  }, [completedSections])

  const saveProgress = useCallback(() => {
    localStorage.setItem('cvBuilderData', JSON.stringify(resumeData))
    // Show toast notification
    const event = new CustomEvent('showToast', { 
      detail: { message: 'Progress saved successfully!', type: 'success' } 
    })
    window.dispatchEvent(event)
  }, [resumeData])

  const handleStartOver = useCallback(() => {
    setResumeData(initialResumeData)
    setCurrentSection('personal')
    localStorage.removeItem('cvBuilderData')
  }, [])

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'personal':
        return (
          <PersonalDetailsForm 
            data={resumeData.personal} 
            onChange={(data) => updateResumeData('personal', data)}
            onNext={() => setCurrentSection('summary')}
          />
        )
      case 'summary':
        return (
          <SummaryForm 
            data={resumeData.summary} 
            onChange={(data) => updateResumeData('summary', data)}
            onNext={() => setCurrentSection('experience')}
            onPrevious={() => setCurrentSection('personal')}
          />
        )
      case 'experience':
        return (
          <ExperienceForm 
            data={resumeData.experiences} 
            onChange={(data) => updateResumeData('experiences', data)}
            onNext={() => setCurrentSection('education')}
            onPrevious={() => setCurrentSection('summary')}
          />
        )
      case 'education':
        return (
          <EducationForm 
            data={resumeData.educations} 
            onChange={(data) => updateResumeData('educations', data)}
            onNext={() => setCurrentSection('skills')}
            onPrevious={() => setCurrentSection('experience')}
          />
        )
      case 'skills':
        return (
          <SkillsForm 
            data={resumeData.skills} 
            onChange={(data) => updateResumeData('skills', data)}
            onNext={() => setCurrentSection('languages')}
            onPrevious={() => setCurrentSection('education')}
          />
        )
      case 'languages':
        return (
          <LanguagesForm 
            data={resumeData.languages} 
            onChange={(data) => updateResumeData('languages', data)}
            onNext={() => setCurrentSection('certifications')}
            onPrevious={() => setCurrentSection('skills')}
          />
        )
      case 'certifications':
        return (
          <CertificationsForm 
            data={resumeData.certifications} 
            onChange={(data) => updateResumeData('certifications', data)}
            onNext={() => setCurrentSection('template')}
            onPrevious={() => setCurrentSection('languages')}
          />
        )
      case 'template':
        return (
          <TemplateSelector 
            selectedTemplate={resumeData.template} 
            onChange={(template) => updateResumeData('template', template)}
            onNext={() => setCurrentSection('download')}
            onPrevious={() => setCurrentSection('certifications')}
          />
        )
      case 'download':
        return (
          <DownloadSection 
            resumeData={resumeData}
            onPrevious={() => setCurrentSection('template')}
            onStartOver={handleStartOver}
          />
        )
      default:
        return null
    }
  }

  const currentSectionData = sections.find(s => s.id === currentSection)

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Mobile Menu Button */}
      <Button
        variant="outline"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <Menu className="h-4 w-4" />
      </Button>

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-40 w-80 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-lg">
                CV
              </div>
              <div>
                <h1 className="text-xl font-bold">CVWizard</h1>
                <p className="text-slate-400 text-sm">Professional Resume Builder</p>
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="p-6 border-b border-slate-700">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-300">Profile Completion</span>
              <span className="text-sm font-semibold text-green-400">{getCompletionPercentage()}%</span>
            </div>
            <Progress value={getCompletionPercentage()} className="h-2" />
          </div>

          {/* AI Assistant */}
          <div className="p-6 border-b border-slate-700">
            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 text-white">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">AI Assistant</p>
                    <p className="text-xs opacity-90">Get help writing content</p>
                  </div>
                  <Button size="sm" variant="secondary" className="text-blue-600">
                    Try
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4">
              <h3 className="text-xs uppercase tracking-wider text-slate-400 mb-4">Resume Sections</h3>
              <nav className="space-y-1">
                {sections.map((section) => {
                  const Icon = section.icon
                  const isCompleted = completedSections.has(section.id)
                  const isCurrent = currentSection === section.id
                  
                  return (
                    <button
                      key={section.id}
                      onClick={() => {
                        setCurrentSection(section.id)
                        setSidebarOpen(false)
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        isCurrent 
                          ? 'bg-blue-600 text-white' 
                          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded flex items-center justify-center ${
                        isCompleted ? 'bg-green-500' : 'bg-slate-700'
                      }`}>
                        <Icon className="h-3 w-3" />
                      </div>
                      <span className="flex-1 text-sm">{section.title}</span>
                      {section.required && (
                        <Badge variant={isCompleted ? "default" : "secondary"} className="text-xs">
                          {isCompleted ? '✓' : '○'}
                        </Badge>
                      )}
                    </button>
                  )
                })}
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="ml-12 lg:ml-0">
              <h2 className="text-xl font-semibold text-slate-900">
                {currentSectionData?.title}
              </h2>
              <p className="text-sm text-slate-600">
                Step {sections.findIndex(s => s.id === currentSection) + 1} of {sections.length}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={saveProgress}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button onClick={() => setPreviewOpen(true)} className="lg:hidden">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex">
          <div className="flex-1 p-6">
            <div className="max-w-4xl mx-auto">
              {renderCurrentSection()}
            </div>
          </div>

          {/* Preview Panel - Desktop */}
          <div className="hidden lg:block w-96 border-l border-slate-200 bg-white">
            <div className="sticky top-0 h-screen overflow-y-auto">
              <ResumePreview data={resumeData} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Preview Modal */}
      {previewOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 lg:hidden">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="font-semibold">Resume Preview</h3>
              <Button variant="ghost" size="sm" onClick={() => setPreviewOpen(false)}>
                ✕
              </Button>
            </div>
            <ResumePreview data={resumeData} />
          </div>
        </div>
      )}

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
