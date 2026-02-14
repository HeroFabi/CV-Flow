'use client';

import { PersonalForm } from './forms/PersonalForm';
import { ExperienceForm } from './forms/ExperienceForm';
import { EducationForm } from './forms/EducationForm';
import { SkillsForm } from './forms/SkillsForm';
import { LanguagesForm } from './forms/LanguagesForm';
import { SettingsForm } from './forms/SettingsForm';
import { ClauseForm } from './forms/ClauseForm';
import { RotateCcw, Pencil } from 'lucide-react';
import { useResumeStore } from '@/store/useResumeStore';
import { ResumeManager } from './ResumeManager';

export function EditorPanel() {
    const { resetResume, resume, updateResumeName, saveCurrentResume } = useResumeStore();

    const handleReset = () => {
        if (confirm('Czy na pewno chcesz zresetować obecne CV? Wszystkie dane zostaną utracone.')) {
            resetResume();
        }
    };

    return (
        <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-950 border-r dark:border-gray-800">
            <header className="p-4 border-b bg-white dark:bg-gray-900 sticky top-0 z-10 flex flex-col gap-4 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <div className="h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold px-3 shrink-0">CV Flow</div>
                        <div className="relative flex items-center group flex-1 max-w-md">
                            <input
                                value={resume.name || 'Moje CV'}
                                onChange={(e) => updateResumeName(e.target.value)}
                                onBlur={() => saveCurrentResume()}
                                className="w-full text-lg font-bold bg-transparent border border-gray-300 dark:border-gray-700 rounded px-3 py-1 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-blue-400 transition-colors text-gray-800 dark:text-gray-100"
                                title="Kliknij by zmienić nazwę"
                            />
                            <Pencil className="w-4 h-4 text-gray-400 absolute right-2 pointer-events-none group-hover:text-blue-500 transition-colors" />
                        </div>
                    </div>
                    <div>
                        <button
                            onClick={handleReset}
                            className="text-gray-500 hover:text-red-600 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                            title="Zresetuj obecne CV"
                        >
                            <RotateCcw className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <ResumeManager />
            </header>

            <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-gray-700">
                <SettingsForm />
                <PersonalForm />
                <ExperienceForm />
                <EducationForm />
                <SkillsForm />
                <SkillsForm />
                <LanguagesForm />
                <ClauseForm />


            </div>
        </div>
    );
}
