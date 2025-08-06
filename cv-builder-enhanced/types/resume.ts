export interface PersonalDetails {
  firstName: string
  lastName: string
  jobTitle: string
  email: string
  phone: string
  linkedin: string
  website: string
  city: string
  country: string
}

export interface Experience {
  id: string
  title: string
  company: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}

export interface Education {
  id: string
  degree: string
  field: string
  school: string
  year: string
  gpa: string
}

export interface Skill {
  id: string
  name: string
  level: number
}

export interface Language {
  id: string
  name: string
  level: string
}

export interface Certification {
  id: string
  name: string
  organization: string
  date: string
  credentialId: string
}

export interface ResumeData {
  personal: PersonalDetails
  summary: string
  experiences: Experience[]
  educations: Education[]
  skills: Skill[]
  languages: Language[]
  certifications: Certification[]
  template: string
}

export interface Section {
  id: string
  title: string
  icon: any
  required: boolean
}
