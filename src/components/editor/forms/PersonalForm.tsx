'use client';

import { useResumeStore } from '@/store/useResumeStore';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { validators, formatters } from '@/lib/validation';
import { Camera, Upload, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { ImageCropper } from '@/components/common/ImageCropper';

export function PersonalForm() {
    // ... existing setup ...
    const { resume, updatePersonalInfo } = useResumeStore();
    const { personalInfo } = resume;
    const [cropperOpen, setCropperOpen] = useState(false);
    const [tempImage, setTempImage] = useState<string | null>(null);

    const handleChange = (field: keyof typeof personalInfo, value: string) => {
        let finalValue = value;
        if (field === 'phone') {
            finalValue = formatters.phone(value);
        }
        updatePersonalInfo({ [field]: finalValue });
    };

    // Validation States
    const isEmailValid = validators.email(personalInfo.email);
    const isWebsiteValid = validators.url(personalInfo.website);

    return (
        <div className="space-y-4 border p-4 rounded-lg bg-white dark:bg-gray-900 shadow-sm">
            {/* ... existing header ... */}
            <h3 className="text-lg font-semibold flex items-center gap-2">
                👤 Dane Osobowe
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* ... photo upload ... */}
                {/* Modern Photo Upload code block from 24-109 goes here, keeping it unchanged or collapsed */}
                <div className="md:col-span-2 space-y-6 border-b pb-6 mb-2">
                    <Label className="text-base">Zdjęcie profilowe</Label>
                    <div className="flex items-center gap-6">
                        <div className="relative group w-24 h-24 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden border-2 border-dashed border-gray-300 dark:border-gray-700 hover:border-blue-500 transition-colors">
                            {personalInfo.photoUrl ? (
                                <>
                                    <img
                                        src={personalInfo.photoUrl}
                                        alt="Profilowe"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/40 hidden group-hover:flex items-center justify-center transition-opacity">
                                        <button
                                            onClick={() => handleChange('photoUrl', '')}
                                            className="text-white bg-red-500/80 p-1.5 rounded-full hover:bg-red-600"
                                            title="Usuń zdjęcie"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <Camera className="w-8 h-8 text-gray-400" />
                            )}

                            {!personalInfo.photoUrl && (
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                    title="Kliknij, aby dodać zdjęcie"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) {
                                            if (file.size > 3 * 1024 * 1024) {
                                                alert("Maksymalny rozmiar zdjęcia to 3MB");
                                                return;
                                            }
                                            const reader = new FileReader();
                                            reader.onload = (ev) => {
                                                setTempImage(ev.target?.result as string);
                                                setCropperOpen(true);
                                                // Reset input value to allow selecting same file again
                                                e.target.value = '';
                                            };
                                            reader.readAsDataURL(file);
                                        }
                                    }}
                                />
                            )}
                        </div>

                        <div className="flex-1 space-y-1">
                            <h4 className="font-medium text-sm">Dodaj swoje zdjęcie</h4>
                            <p className="text-xs text-gray-500">
                                Obsługiwane formaty: JPG, PNG. <br />
                                Maksymalny rozmiar: 3MB.
                            </p>

                            {personalInfo.photoUrl && (
                                <label className="inline-block mt-2">
                                    <div className="text-xs text-blue-600 hover:text-blue-700 cursor-pointer font-medium hover:underline flex items-center gap-1">
                                        <Upload className="w-3 h-3" /> Zmień zdjęcie
                                    </div>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                                if (file.size > 3 * 1024 * 1024) {
                                                    alert("Maksymalny rozmiar zdjęcia to 3MB");
                                                    return;
                                                }
                                                const reader = new FileReader();
                                                reader.onload = (ev) => {
                                                    setTempImage(ev.target?.result as string);
                                                    setCropperOpen(true);
                                                    // Reset input value
                                                    e.target.value = '';
                                                };
                                                reader.readAsDataURL(file);
                                            }
                                        }}
                                    />
                                </label>
                            )}
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label>Imię i Nazwisko</Label>
                    <Input
                        value={personalInfo.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="Jan Kowalski"
                    />
                </div>
                <div className="space-y-2">
                    <Label>Stanowisko</Label>
                    <Input
                        value={personalInfo.jobTitle}
                        onChange={(e) => handleChange('jobTitle', e.target.value)}
                        placeholder="Programista Frontend"
                    />
                </div>
                <div className="space-y-2">
                    <Label className={!isEmailValid ? "text-red-500" : ""}>Email</Label>
                    <Input
                        value={personalInfo.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="jan@example.com"
                        className={!isEmailValid ? "border-red-500 focus-visible:ring-red-500" : ""}
                    />
                    {!isEmailValid && <p className="text-xs text-red-500">Wprowadź poprawny adres email</p>}
                </div>
                <div className="space-y-2">
                    <Label>Telefon</Label>
                    <Input
                        value={personalInfo.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="123 456 789"
                        maxLength={15}
                    />
                </div>
                <div className="space-y-2 md:col-span-2">
                    <Label>Adres</Label>
                    <Input
                        value={personalInfo.address}
                        onChange={(e) => handleChange('address', e.target.value)}
                        placeholder="Warszawa, Polska"
                    />
                </div>
                <div className="space-y-2 md:col-span-2">
                    <Label className={!isWebsiteValid ? "text-red-500" : ""}>Strona WWW / LinkedIn</Label>
                    <Input
                        value={personalInfo.website}
                        onChange={(e) => handleChange('website', e.target.value)}
                        placeholder="linkedin.com/in/jan-kowalski"
                        className={!isWebsiteValid ? "border-red-500 focus-visible:ring-red-500" : ""}
                    />
                    {!isWebsiteValid && <p className="text-xs text-red-500">Wprowadź poprawny adres URL</p>}
                </div>
                <div className="space-y-2 md:col-span-2">
                    <Label>Podsumowanie zawodowe</Label>
                    <Textarea
                        value={personalInfo.summary}
                        onChange={(e) => handleChange('summary', e.target.value)}
                        placeholder="Krótki opis Twojego doświadczenia i celów..."
                        rows={4}
                    />
                </div>
            </div>
            <ImageCropper
                open={cropperOpen}
                imageSrc={tempImage}
                onClose={() => setCropperOpen(false)}
                onCropComplete={(croppedImage) => {
                    handleChange('photoUrl', croppedImage);
                    setCropperOpen(false);
                }}
            />
        </div>
    );
}
