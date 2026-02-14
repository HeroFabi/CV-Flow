'use client';

import { useResumeStore } from '@/store/useResumeStore';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Plus, Trash, ChevronUp, ChevronDown, Briefcase } from 'lucide-react';
import { ExperienceItem } from '@/types/resume';

// I need a Button component. I'll mock it or create it quickly. 
// I'll create a simple button component inline or separate file if I want to reuse.
// I'll assume I'll create components/ui/button.tsx next. 
// For now I'll use standard HTML button with classes in this file if button.tsx is not there, 
// but better to create button.tsx first.

// Let's rely on creating Button.tsx next.

export function ExperienceForm() {
    const { resume, addExperience, updateExperience, removeExperience, reorderExperience } = useResumeStore();
    const { experience } = resume;

    const handleMove = (index: number, direction: 'up' | 'down') => {
        const newExp = [...experience];
        if (direction === 'up' && index > 0) {
            [newExp[index], newExp[index - 1]] = [newExp[index - 1], newExp[index]];
        } else if (direction === 'down' && index < newExp.length - 1) {
            [newExp[index], newExp[index + 1]] = [newExp[index + 1], newExp[index]];
        }
        reorderExperience(newExp);
    };

    const handleChange = (id: string, field: keyof ExperienceItem, value: any) => {
        updateExperience(id, { [field]: value });
    };

    return (
        <div className="space-y-4 border p-4 rounded-lg bg-white dark:bg-gray-900 shadow-sm">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Briefcase className="w-5 h-5" /> Doświadczenie
                </h3>
                <button
                    onClick={addExperience}
                    className="flex items-center gap-1 text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
                >
                    <Plus className="w-4 h-4" /> Dodaj
                </button>
            </div>

            <div className="space-y-6">
                {experience.map((item, index) => (
                    <div key={item.id} className="relative border p-4 rounded-md bg-gray-50 dark:bg-gray-800 space-y-3">
                        {/* Header with actions */}
                        <div className="absolute right-2 top-2 flex gap-1">
                            <button
                                onClick={() => handleMove(index, 'up')}
                                disabled={index === 0}
                                className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded disabled:opacity-30"
                            >
                                <ChevronUp className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => handleMove(index, 'down')}
                                disabled={index === experience.length - 1}
                                className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded disabled:opacity-30"
                            >
                                <ChevronDown className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => removeExperience(item.id)}
                                className="p-1 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 rounded"
                            >
                                <Trash className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pr-8">
                            <div className="space-y-1">
                                <Label>Stanowisko</Label>
                                <Input
                                    value={item.position}
                                    onChange={(e) => handleChange(item.id, 'position', e.target.value)}
                                    placeholder="Starszy Programista"
                                />
                            </div>
                            <div className="space-y-1">
                                <Label>Firma</Label>
                                <Input
                                    value={item.company}
                                    onChange={(e) => handleChange(item.id, 'company', e.target.value)}
                                    placeholder="Nazwa firmy"
                                />
                            </div>
                            <div className="space-y-1">
                                <Label>Data rozpoczęcia</Label>
                                <Input
                                    type="month"
                                    value={item.startDate}
                                    onChange={(e) => handleChange(item.id, 'startDate', e.target.value)}
                                    className="block"
                                />
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center justify-between">
                                    <Label>Data zakończenia</Label>
                                    <label className="text-xs flex items-center gap-1 cursor-pointer select-none">
                                        <input
                                            type="checkbox"
                                            checked={item.current}
                                            onChange={(e) => handleChange(item.id, 'current', e.target.checked)}
                                            className="accent-blue-600 w-3 h-3"
                                        />
                                        Obecnie
                                    </label>
                                </div>
                                <Input
                                    type="month"
                                    value={item.endDate}
                                    disabled={item.current}
                                    onChange={(e) => handleChange(item.id, 'endDate', e.target.value)}
                                    className={item.current ? "opacity-50 cursor-not-allowed" : ""}
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <Label>Opis obowiązów</Label>
                            <Textarea
                                value={item.description}
                                onChange={(e) => handleChange(item.id, 'description', e.target.value)}
                                rows={3}
                            />
                        </div>
                    </div>
                ))}
                {experience.length === 0 && (
                    <div className="text-center text-gray-500 py-4 text-sm">
                        Brak wpisów. Kliknij "Dodaj" aby uzupełnić doświadczenie.
                    </div>
                )}
            </div>
        </div>
    );
}
