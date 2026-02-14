import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ResumeData, ExperienceItem, EducationItem, LanguageItem, ResumeSettings } from '@/types/resume';

const defaultResume: ResumeData = {
    id: 'default',
    name: 'Moje CV',
    personalInfo: {
        fullName: 'Jan Kowalski',
        jobTitle: 'Programista Frontend',
        email: 'jan.kowalski@example.com',
        phone: '+48 123 456 789',
        address: 'Warszawa, Polska',
        website: 'linkedin.com/in/jankowalski',
        summary: 'Doświadczony programista z pasją do tworzenia skalowalnych aplikacji internetowych. Specjalizuję się w React i nowoczesnych technologiach frontendowych.',
        photoUrl: '',
    },
    experience: [
        {
            id: 'exp-1',
            position: 'Programista React',
            company: 'Software House S.A.',
            startDate: '2020-01',
            endDate: 'Obecnie',
            current: true,
            description: 'Rozwój aplikacji webowych przy użyciu React i Next.js. Współpraca z zespołem projektowym i wdrażanie nowych funkcjonalności.',
        },
    ],
    education: [
        {
            id: 'edu-1',
            degree: 'Inżynier Informatyki',
            school: 'Politechnika Warszawska',
            startDate: '2015-09',
            endDate: '2019-06',
            description: 'Specjalizacja: Inżynieria Oprogramowania. Ukończone z wyróżnieniem.',
        },
    ],
    skills: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Git', 'Agile'],
    languages: [
        { id: 'lang-1', language: 'Angielski', level: 'C1' },
        { id: 'lang-2', language: 'Niemiecki', level: 'B2' },
    ],
    settings: {
        themeColor: '#2563eb', // blue-600
        font: 'font-sans',
        template: 'modern',
        educationFirst: false,
    },
    customClause: 'Wyrażam zgodę na przetwarzanie moich danych osobowych dla potrzeb niezbędnych do realizacji procesu rekrutacji (zgodnie z ustawą z dnia 10 maja 2018 roku o ochronie danych osobowych (Dz. Ustaw z 2018, poz. 1000) oraz zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem danych osobowych i w sprawie swobodnego przepływu takich danych oraz uchylenia dyrektywy 95/46/WE (RODO)).',
};

interface ResumeState {
    resume: ResumeData;
    savedResumes: ResumeData[];

    // Actions
    updatePersonalInfo: (data: Partial<ResumeData['personalInfo']>) => void;
    updateResumeName: (name: string) => void;
    updateClause: (clause: string) => void;

    // Experience
    addExperience: () => void;
    updateExperience: (id: string, data: Partial<ExperienceItem>) => void;
    removeExperience: (id: string) => void;
    reorderExperience: (newOrder: ExperienceItem[]) => void;

    // Education
    addEducation: () => void;
    updateEducation: (id: string, data: Partial<EducationItem>) => void;
    removeEducation: (id: string) => void;
    reorderEducation: (newOrder: EducationItem[]) => void;

    // Skills
    addSkill: (skill: string) => void;
    removeSkill: (skill: string) => void;
    updateSkills: (skills: string[]) => void;

    // Languages
    addLanguage: () => void;
    updateLanguage: (id: string, data: Partial<LanguageItem>) => void;
    removeLanguage: (id: string) => void;

    // Settings
    setSettings: (settings: Partial<ResumeSettings>) => void;

    // App State / Management
    resetResume: () => void;
    setResume: (data: ResumeData) => void;
    saveCurrentResume: () => void;
    createNewResume: () => void;
    duplicateResume: (id: string) => void;
    loadResume: (id: string) => void;
    deleteResume: (id: string) => void;
}

export const useResumeStore = create<ResumeState>()(
    persist(
        (set) => ({
            resume: defaultResume,
            savedResumes: [],

            // ... existing actions ...

            duplicateResume: (id) =>
                set((state) => {
                    const toDuplicate = state.savedResumes.find(r => r.id === id);
                    if (!toDuplicate) return {};

                    const newResume = {
                        ...toDuplicate,
                        id: crypto.randomUUID(),
                        name: `${toDuplicate.name} (Kopia)`,
                    };
                    return {
                        resume: newResume,
                        savedResumes: [...state.savedResumes, newResume]
                    };
                }),

            updatePersonalInfo: (data) =>
                set((state) => ({
                    resume: {
                        ...state.resume,
                        personalInfo: { ...state.resume.personalInfo, ...data },
                    },
                })),

            updateResumeName: (name) =>
                set((state) => ({
                    resume: { ...state.resume, name }
                })),

            addExperience: () =>
                set((state) => ({
                    resume: {
                        ...state.resume,
                        experience: [
                            ...state.resume.experience,
                            {
                                id: crypto.randomUUID(),
                                position: '',
                                company: '',
                                startDate: '',
                                endDate: '',
                                current: false,
                                description: '',
                            },
                        ],
                    },
                })),

            updateExperience: (id, data) =>
                set((state) => ({
                    resume: {
                        ...state.resume,
                        experience: state.resume.experience.map((item) =>
                            item.id === id ? { ...item, ...data } : item
                        ),
                    },
                })),

            removeExperience: (id) =>
                set((state) => ({
                    resume: {
                        ...state.resume,
                        experience: state.resume.experience.filter((item) => item.id !== id),
                    },
                })),

            reorderExperience: (newOrder) =>
                set((state) => ({
                    resume: { ...state.resume, experience: newOrder }
                })),

            addEducation: () =>
                set((state) => ({
                    resume: {
                        ...state.resume,
                        education: [
                            ...state.resume.education,
                            {
                                id: crypto.randomUUID(),
                                degree: '',
                                school: '',
                                startDate: '',
                                endDate: '',
                                description: '',
                            },
                        ],
                    },
                })),

            updateEducation: (id, data) =>
                set((state) => ({
                    resume: {
                        ...state.resume,
                        education: state.resume.education.map((item) =>
                            item.id === id ? { ...item, ...data } : item
                        ),
                    },
                })),

            removeEducation: (id) =>
                set((state) => ({
                    resume: {
                        ...state.resume,
                        education: state.resume.education.filter((item) => item.id !== id),
                    },
                })),

            reorderEducation: (newOrder) =>
                set((state) => ({
                    resume: { ...state.resume, education: newOrder }
                })),

            addSkill: (skill) =>
                set((state) => ({
                    resume: {
                        ...state.resume,
                        skills: [...state.resume.skills, skill],
                    },
                })),

            removeSkill: (skill) =>
                set((state) => ({
                    resume: {
                        ...state.resume,
                        skills: state.resume.skills.filter((s) => s !== skill),
                    },
                })),

            updateSkills: (skills) =>
                set((state) => ({
                    resume: { ...state.resume, skills }
                })),

            addLanguage: () =>
                set((state) => ({
                    resume: {
                        ...state.resume,
                        languages: [
                            ...state.resume.languages,
                            { id: crypto.randomUUID(), language: '', level: 'B2' },
                        ],
                    },
                })),

            updateLanguage: (id, data) =>
                set((state) => ({
                    resume: {
                        ...state.resume,
                        languages: state.resume.languages.map((item) =>
                            item.id === id ? { ...item, ...data } : item
                        ),
                    },
                })),

            removeLanguage: (id) =>
                set((state) => ({
                    resume: {
                        ...state.resume,
                        languages: state.resume.languages.filter((item) => item.id !== id),
                    },
                })),

            setSettings: (settings) =>
                set((state) => ({
                    resume: {
                        ...state.resume,
                        settings: { ...state.resume.settings, ...settings },
                    },
                })),

            resetResume: () => set({ resume: defaultResume }),
            setResume: (data) => set({ resume: data }),

            // Management Actions
            saveCurrentResume: () =>
                set((state) => {
                    const existingIndex = state.savedResumes.findIndex(r => r.id === state.resume.id);
                    const newSaved = [...state.savedResumes];
                    if (existingIndex >= 0) {
                        newSaved[existingIndex] = { ...state.resume, name: state.resume.name || 'Bez nazwy' };
                    } else {
                        newSaved.push({ ...state.resume, name: state.resume.name || 'My New Resume' });
                    }
                    return { savedResumes: newSaved };
                }),

            updateClause: (clause) =>
                set((state) => ({
                    resume: { ...state.resume, customClause: clause }
                })),

            createNewResume: () =>
                set((state) => {
                    const newResume = { ...defaultResume, id: crypto.randomUUID(), name: `CV #${state.savedResumes.length + 1}` };
                    return {
                        resume: newResume,
                        savedResumes: [...state.savedResumes, newResume]
                    };
                }),

            loadResume: (id) =>
                set((state) => {
                    const found = state.savedResumes.find(r => r.id === id);
                    if (found) return { resume: found };
                    return {};
                }),

            deleteResume: (id) =>
                set((state) => ({
                    savedResumes: state.savedResumes.filter(r => r.id !== id),
                })),
        }),
        {
            name: 'resume-storage',
        }
    )
);
