"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ResumeData } from "@/types/resume"
import { Mail, Phone, MapPin, Globe, Linkedin } from 'lucide-react'

interface ResumePreviewProps {
  data: ResumeData
}

export default function ResumePreview({ data }: ResumePreviewProps) {
  const formatDate = (dateString: string) => {
    if (!dateString) return ''
    const [year, month] = dateString.split('-')
    const date = new Date(parseInt(year), parseInt(month) - 1)
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  }

  const fullName = `${data.personal.firstName} ${data.personal.lastName}`.trim()

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <div className="text-center">
            <CardTitle className="text-xl font-bold mb-1">
              {fullName || 'Your Name'}
            </CardTitle>
            <p className="text-blue-100">
              {data.personal.jobTitle || 'Your Professional Title'}
            </p>
          </div>
        </CardHeader>
        
        <CardContent className="p-4 space-y-4">
          {/* Contact Information */}
          <div className="space-y-2">
            <h3 className="font-semibold text-sm uppercase tracking-wide text-slate-700 border-b border-slate-200 pb-1">
              Contact
            </h3>
            <div className="space-y-1 text-xs">
              {data.personal.email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-3 w-3 text-slate-500" />
                  <span>{data.personal.email}</span>
                </div>
              )}
              {data.personal.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-3 w-3 text-slate-500" />
                  <span>{data.personal.phone}</span>
                </div>
              )}
              {(data.personal.city || data.personal.country) && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-3 w-3 text-slate-500" />
                  <span>{[data.personal.city, data.personal.country].filter(Boolean).join(', ')}</span>
                </div>
              )}
              {data.personal.linkedin && (
                <div className="flex items-center gap-2">
                  <Linkedin className="h-3 w-3 text-slate-500" />
                  <span className="truncate">{data.personal.linkedin}</span>
                </div>
              )}
              {data.personal.website && (
                <div className="flex items-center gap-2">
                  <Globe className="h-3 w-3 text-slate-500" />
                  <span className="truncate">{data.personal.website}</span>
                </div>
              )}
            </div>
          </div>

          {/* Professional Summary */}
          {data.summary && (
            <div className="space-y-2">
              <h3 className="font-semibold text-sm uppercase tracking-wide text-slate-700 border-b border-slate-200 pb-1">
                Summary
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {data.summary}
              </p>
            </div>
          )}

          {/* Experience */}
          {data.experiences.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-semibold text-sm uppercase tracking-wide text-slate-700 border-b border-slate-200 pb-1">
                Experience
              </h3>
              <div className="space-y-3">
                {data.experiences.map((exp) => (
                  <div key={exp.id} className="text-xs">
                    <div className="flex justify-between items-start mb-1">
                      <div className="font-medium text-slate-800">{exp.title}</div>
                      <div className="text-blue-600 text-xs">
                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </div>
                    </div>
                    <div className="text-slate-600 mb-1">{exp.company}</div>
                    {exp.description && (
                      <div className="text-slate-600 text-xs leading-relaxed">
                        {exp.description.split('\n').map((line, index) => (
                          <div key={index}>{line}</div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {data.educations.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-semibold text-sm uppercase tracking-wide text-slate-700 border-b border-slate-200 pb-1">
                Education
              </h3>
              <div className="space-y-2">
                {data.educations.map((edu) => (
                  <div key={edu.id} className="text-xs">
                    <div className="flex justify-between items-start mb-1">
                      <div className="font-medium text-slate-800">
                        {edu.degree} {edu.field && `in ${edu.field}`}
                      </div>
                      <div className="text-blue-600 text-xs">{edu.year}</div>
                    </div>
                    <div className="text-slate-600">{edu.school}</div>
                    {edu.gpa && (
                      <div className="text-slate-600 text-xs">GPA: {edu.gpa}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {data.skills.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-semibold text-sm uppercase tracking-wide text-slate-700 border-b border-slate-200 pb-1">
                Skills
              </h3>
              <div className="flex flex-wrap gap-1">
                {data.skills.map((skill) => (
                  <Badge key={skill.id} variant="secondary" className="text-xs">
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {data.languages.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-semibold text-sm uppercase tracking-wide text-slate-700 border-b border-slate-200 pb-1">
                Languages
              </h3>
              <div className="space-y-1">
                {data.languages.map((lang) => (
                  <div key={lang.id} className="flex justify-between text-xs">
                    <span className="text-slate-800">{lang.name}</span>
                    <span className="text-slate-600 capitalize">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {data.certifications.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-semibold text-sm uppercase tracking-wide text-slate-700 border-b border-slate-200 pb-1">
                Certifications
              </h3>
              <div className="space-y-2">
                {data.certifications.map((cert) => (
                  <div key={cert.id} className="text-xs">
                    <div className="flex justify-between items-start mb-1">
                      <div className="font-medium text-slate-800">{cert.name}</div>
                      <div className="text-blue-600 text-xs">{formatDate(cert.date)}</div>
                    </div>
                    <div className="text-slate-600">{cert.organization}</div>
                    {cert.credentialId && (
                      <div className="text-slate-600 text-xs">ID: {cert.credentialId}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
