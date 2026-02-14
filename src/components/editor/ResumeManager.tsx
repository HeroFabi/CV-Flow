'use client';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useResumeStore } from '@/store/useResumeStore';
import { FolderOpen, Plus, Trash, FileText as FileIcon, Copy, Download, Upload } from 'lucide-react';
import { useState } from 'react';

// Simplified Button since I didn't create it yet
function SimpleButton({ children, onClick, className, variant = 'primary' }: any) {
    const base = "px-3 py-2 rounded text-sm font-medium transition flex items-center justify-center gap-2";
    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700",
        outline: "border border-gray-300 text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800",
        destructive: "text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20",
        ghost: "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
    };
    return <button onClick={onClick} className={`${base} ${variants[variant as keyof typeof variants]} ${className}`}>{children}</button>
}

export function ResumeManager() {
    const { savedResumes, resume, loadResume, deleteResume, duplicateResume, createNewResume, saveCurrentResume, setResume } = useResumeStore();
    const [open, setOpen] = useState(false);

    const handleLoad = (id: string) => {
        saveCurrentResume(); // Auto-save current before switching? Or ask?
        loadResume(id);
        setOpen(false);
    };

    const handleDelete = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        if (confirm('Na pewno usunąć?')) {
            deleteResume(id);
        }
    };

    const handleCreate = () => {
        saveCurrentResume();
        createNewResume();
        setOpen(false);
    };

    const handleExport = () => {
        const json = JSON.stringify(resume, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${resume.personalInfo.fullName || 'cv'}_resume.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target?.result as string);
                    // Minimal validation
                    if (data.personalInfo && data.experience) {
                        setResume({ ...data, id: crypto.randomUUID() }); // New ID to avoid collision
                        alert('Zaimportowano pomyślnie!');
                    } else {
                        alert('Nieprawidłowy format pliku JSON.');
                    }
                } catch (err) {
                    alert('Błąd odczytu pliku.');
                }
            };
            reader.readAsText(file);
        }
    };

    return (
        <div className="flex items-center gap-4">


            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border rounded hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700">
                        <FolderOpen className="w-4 h-4" /> Moje CV
                    </button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Zapisane wersje CV</DialogTitle>
                        <DialogDescription>
                            Zarządzaj swoimi życiorysami. Możesz też eksportować i importować CV z pliku JSON.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4 my-4">
                        <div className="grid grid-cols-2 gap-2">
                            <button onClick={handleExport} className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border rounded hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 transition" title="Eksportuj JSON">
                                <Download className="w-4 h-4" /> Eksportuj
                            </button>

                            <label className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border rounded hover:bg-gray-50 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 cursor-pointer transition" title="Importuj JSON">
                                <Upload className="w-4 h-4" /> Importuj
                                <input type="file" accept=".json" onChange={handleImport} className="hidden" />
                            </label>
                        </div>

                        <div className="border-t pt-4"></div>

                        <SimpleButton onClick={handleCreate} className="w-full">
                            <Plus className="w-4 h-4" /> Stwórz nowe CV
                        </SimpleButton>

                        <div className="max-h-[40vh] overflow-y-auto space-y-2">
                            {savedResumes.length === 0 && (
                                <p className="text-center text-gray-500 py-4">Brak zapisanych CV.</p>
                            )}

                            {savedResumes.map(r => (
                                <div key={r.id} className="flex items-center justify-between p-3 border rounded hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer group" onClick={() => handleLoad(r.id)}>
                                    <div className="flex items-center gap-3">
                                        <FileIcon className="w-5 h-5 text-blue-500" />
                                        <div>
                                            <div className="font-medium">{r.name || 'Bez nazwy'}</div>
                                            <div className="text-xs text-gray-400">{r.personalInfo.fullName}</div>
                                        </div>
                                    </div>
                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                saveCurrentResume();
                                                duplicateResume(r.id);
                                            }}
                                            className="p-2 text-blue-500 hover:bg-blue-100 rounded"
                                            title="Duplikuj"
                                        >
                                            <Copy className="w-4 h-4" />
                                        </button>
                                        <button onClick={(e) => handleDelete(e, r.id)} className="p-2 text-red-500 hover:bg-red-100 rounded">
                                            <Trash className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
