'use client';

import { useResumeStore } from '@/store/useResumeStore';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash, ChevronUp, ChevronDown, GraduationCap } from 'lucide-react';
import { EducationItem } from '@/types/resume';

export function EducationForm() {
    const { resume, addEducation, updateEducation, removeEducation, reorderEducation } = useResumeStore();
    const { education } = resume;

    const handleMove = (index: number, direction: 'up' | 'down') => {
        const newItems = [...education];
        if (direction === 'up' && index > 0) {
            [newItems[index], newItems[index - 1]] = [newItems[index - 1], newItems[index]];
        } else if (direction === 'down' && index < newItems.length - 1) {
            [newItems[index], newItems[index + 1]] = [newItems[index + 1], newItems[index]];
        }
        reorderEducation(newItems);
    };

    const handleChange = (id: string, field: keyof EducationItem, value: any) => {
        updateEducation(id, { [field]: value });
    };

    return (
        <div className="space-y-4 border p-4 rounded-lg bg-white dark:bg-gray-900 shadow-sm">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                    <GraduationCap className="w-5 h-5" /> Edukacja
                </h3>
                <button
                    onClick={addEducation}
                    className="flex items-center gap-1 text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
                >
                    <Plus className="w-4 h-4" /> Dodaj
                </button>
            </div>

            <div className="space-y-6">
                {education.map((item, index) => (
                    <div key={item.id} className="relative border p-4 rounded-md bg-gray-50 dark:bg-gray-800 space-y-3">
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
                                disabled={index === education.length - 1}
                                className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded disabled:opacity-30"
                            >
                                <ChevronDown className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => removeEducation(item.id)}
                                className="p-1 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 rounded"
                            >
                                <Trash className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pr-8">
                            <div className="space-y-1">
                                <Label>Szkoła / Uczelnia</Label>
                                <Input
                                    value={item.school}
                                    onChange={(e) => handleChange(item.id, 'school', e.target.value)}
                                    placeholder="Politechnika Warszawska"
                                />
                            </div>
                            <div className="space-y-1">
                                <Label>Kierunek / Stopień</Label>
                                <Input
                                    value={item.degree}
                                    onChange={(e) => handleChange(item.id, 'degree', e.target.value)}
                                    placeholder="Informatyka, Inżynier"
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
                                <Label>Data zakończenia</Label>
                                <Input
                                    type="month"
                                    value={item.endDate}
                                    onChange={(e) => handleChange(item.id, 'endDate', e.target.value)}
                                    className="block"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <Label>Opis (Osiągnięcia)</Label>
                            <Textarea
                                value={item.description}
                                onChange={(e) => handleChange(item.id, 'description', e.target.value)}
                                rows={2}
                            />
                        </div>
                    </div>
                ))}
                {education.length === 0 && (
                    <div className="text-center text-gray-500 py-4 text-sm">
                        Brak wpisów.
                    </div>
                )}
            </div>
        </div>
    );
}
