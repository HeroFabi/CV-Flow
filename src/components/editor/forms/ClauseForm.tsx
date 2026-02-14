'use client';

import { useResumeStore } from '@/store/useResumeStore';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FileText } from 'lucide-react';

export function ClauseForm() {
    const { resume, updateClause } = useResumeStore();
    const { customClause } = resume;

    return (
        <div className="space-y-4 border p-4 rounded-lg bg-white dark:bg-gray-900 shadow-sm">
            <h3 className="text-lg font-semibold flex items-center gap-2">
                <FileText className="w-5 h-5" /> Klauzula RODO
            </h3>
            <div className="space-y-2">
                <Label>Treść klauzuli</Label>
                <Textarea
                    value={customClause}
                    onChange={(e) => updateClause(e.target.value)}
                    rows={6}
                    className="text-sm leading-relaxed"
                />
                <p className="text-xs text-gray-500">
                    Ta klauzula pojawi się na samym dole Twojego CV.
                </p>
            </div>
        </div>
    );
}
