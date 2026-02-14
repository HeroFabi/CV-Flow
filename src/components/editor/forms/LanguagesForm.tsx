'use client';

import { useResumeStore } from '@/store/useResumeStore';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Trash, Globe } from 'lucide-react';
import { LanguageItem } from '@/types/resume';

export function LanguagesForm() {
    const { resume, addLanguage, updateLanguage, removeLanguage } = useResumeStore();
    const { languages } = resume;

    const handleChange = (id: string, field: keyof LanguageItem, value: string) => {
        updateLanguage(id, { [field]: value });
    };

    return (
        <div className="space-y-4 border p-4 rounded-lg bg-white dark:bg-gray-900 shadow-sm">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Globe className="w-5 h-5" /> Języki
                </h3>
                <button
                    onClick={addLanguage}
                    className="flex items-center gap-1 text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
                >
                    <Plus className="w-4 h-4" /> Dodaj
                </button>
            </div>

            <div className="space-y-3">
                {languages.map((item) => (
                    <div key={item.id} className="flex gap-2 items-end">
                        <div className="flex-1 space-y-1">
                            <Label className="text-xs">Język</Label>
                            <Input
                                value={item.language}
                                onChange={(e) => handleChange(item.id, 'language', e.target.value)}
                                placeholder="Angielski"
                            />
                        </div>
                        <div className="flex-1 space-y-1">
                            <Label className="text-xs">Poziom</Label>
                            <Input
                                value={item.level}
                                onChange={(e) => handleChange(item.id, 'level', e.target.value)}
                                placeholder="C1 / Zaawansowany"
                            />
                        </div>
                        <button
                            onClick={() => removeLanguage(item.id)}
                            className="mb-1 p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 rounded"
                        >
                            <Trash className="w-4 h-4" />
                        </button>
                    </div>
                ))}
                {languages.length === 0 && (
                    <div className="text-gray-500 text-sm">Brak dodanych języków.</div>
                )}
            </div>
        </div>
    );
}
