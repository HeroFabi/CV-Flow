'use client';

import { useResumeStore } from '@/store/useResumeStore';
import { Label } from '@/components/ui/label';
import { Palette, Type, LayoutTemplate } from 'lucide-react';
import { cn } from '@/lib/utils';



const fonts = [
    { id: 'font-sans', name: 'Sans Serif (Inter/Arial)' },
    { id: 'font-serif', name: 'Serif (Times/Georgia)' },
    { id: 'font-mono', name: 'Monospace (Courier)' },
];

export function SettingsForm() {
    const { resume, setSettings } = useResumeStore();
    const { settings } = resume;

    return (
        <div className="space-y-6 border p-4 rounded-lg bg-white dark:bg-gray-900 shadow-sm">
            <h3 className="text-lg font-semibold flex items-center gap-2">
                <Palette className="w-5 h-5" /> Wygląd
            </h3>

            {/* Templates */}
            <div className="space-y-2">
                <Label className="flex items-center gap-2"><LayoutTemplate className="w-4 h-4" /> Szablon</Label>
                <div className="grid grid-cols-2 gap-2">
                    {[
                        { id: 'modern', name: 'Nowoczesny' },
                        { id: 'minimal', name: 'Minimal' },
                    ].map(t => (
                        <button
                            key={t.id}
                            //@ts-ignore
                            onClick={() => setSettings({ template: t.id })}
                            className={cn(
                                "p-2 text-sm border rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition",
                                settings.template === t.id ? "ring-2 ring-blue-500 border-transparent" : "border-gray-200 dark:border-gray-700"
                            )}
                        >
                            {t.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Section Order */}
            <div className="flex items-center justify-between border p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                <div className="space-y-0.5">
                    <Label className="text-base">Najpierw Edukacja</Label>
                    <div className="text-xs text-gray-500">Zamień kolejność sekcji</div>
                </div>
                <input
                    type="checkbox"
                    checked={settings.educationFirst ?? false}
                    onChange={(e) => setSettings({ educationFirst: e.target.checked })}
                    className="w-5 h-5 accent-blue-600 cursor-pointer"
                />
            </div>

            {/* Color */}
            <div className="space-y-2">
                <Label>Kolor akcentu</Label>
                <div className="flex items-center gap-2">
                    <input
                        type="color"
                        value={settings.themeColor}
                        onChange={(e) => setSettings({ themeColor: e.target.value })}
                        className="h-10 w-20 p-1 border rounded cursor-pointer"
                    />
                    <span className="text-sm text-gray-500">{settings.themeColor}</span>
                </div>
            </div>

            {/* Font */}
            <div className="space-y-2">
                <Label className="flex items-center gap-2"><Type className="w-4 h-4" /> Czcionka</Label>
                <select
                    value={settings.font}
                    onChange={(e) => setSettings({ font: e.target.value as any })}
                    className="w-full p-2 border rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
                >
                    {fonts.map(f => (
                        <option key={f.id} value={f.id}>{f.name}</option>
                    ))}
                </select>
            </div>
        </div>
    );
}
