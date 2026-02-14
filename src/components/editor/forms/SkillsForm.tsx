'use client';

import { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, X, Wrench } from 'lucide-react';

export function SkillsForm() {
    const { resume, addSkill, removeSkill } = useResumeStore();
    const { skills } = resume;
    const [newSkill, setNewSkill] = useState('');

    const handleAdd = () => {
        if (newSkill.trim()) {
            addSkill(newSkill.trim());
            setNewSkill('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAdd();
        }
    };

    return (
        <div className="space-y-4 border p-4 rounded-lg bg-white dark:bg-gray-900 shadow-sm">
            <h3 className="text-lg font-semibold flex items-center gap-2">
                <Wrench className="w-5 h-5" /> Umiejętności
            </h3>

            <div className="flex gap-2">
                <Input
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="np. JavaScript, React, Zarządzanie zespołem"
                />
                <button
                    onClick={handleAdd}
                    className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
                >
                    <Plus className="w-5 h-5" />
                </button>
            </div>

            <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                    <div
                        key={`${skill}-${index}`}
                        className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full text-sm"
                    >
                        <span>{skill}</span>
                        <button
                            onClick={() => removeSkill(skill)}
                            className="text-gray-500 hover:text-red-500"
                        >
                            <X className="w-3 h-3" />
                        </button>
                    </div>
                ))}
                {skills.length === 0 && (
                    <div className="text-gray-500 text-sm">Brak dodanych umiejętności.</div>
                )}
            </div>
        </div>
    );
}
