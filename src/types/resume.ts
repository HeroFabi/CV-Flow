export interface PersonalInfo {
    fullName: string;
    jobTitle: string;
    email: string;
    phone: string;
    address: string;
    website: string;
    summary: string;
    photoUrl?: string;
}

export interface ExperienceItem {
    id: string;
    position: string;
    company: string;
    startDate: string;
    endDate: string; // or "Present"
    current: boolean;
    description: string;
}

export interface EducationItem {
    id: string;
    degree: string;
    school: string;
    startDate: string;
    endDate: string;
    description: string;
}

export interface LanguageItem {
    id: string;
    language: string;
    level: string; // e.g. "B2", "Native"
}

export type ResumeThemeColor = string;
export type ResumeFont = 'font-sans' | 'font-serif' | 'font-mono';

export interface ResumeSettings {
    themeColor: ResumeThemeColor;
    font: ResumeFont;
    template: 'modern' | 'minimal';
    educationFirst: boolean;
}

export interface ResumeData {
    id: string; // For saving multiple versions
    name: string; // "My CV 1"
    personalInfo: PersonalInfo;
    experience: ExperienceItem[];
    education: EducationItem[];
    skills: string[]; // Simple array for now, can be objects
    languages: LanguageItem[];
    settings: ResumeSettings;
    customClause: string;
}
