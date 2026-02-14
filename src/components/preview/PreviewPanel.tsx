'use client';
import { useRef, useState, useEffect } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import { ModernTemplate } from '@/components/templates/ModernTemplate';
import { MinimalTemplate } from '@/components/templates/MinimalTemplate';
import { Download, ZoomIn, ZoomOut } from 'lucide-react';

import { createPortal } from 'react-dom';

export function PreviewPanel() {
    const { resume } = useResumeStore();
    const containerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(0.8);
    const [mounted, setMounted] = useState(false);
    const [totalPages, setTotalPages] = useState(1);
    const [sectionMargins, setSectionMargins] = useState<Record<string, number>>({});

    // A4 dimensions in px (approximate at 96 DPI, but we use mm for CSS)
    // 297mm is standard A4 height
    // 1mm = 3.7795px roughly at 96dpi. 
    // We use a specific calculation to match the CSS 'mm' exactly if possible, 
    // but detecting strictly in pixels is safer for DOM measurements.
    const PAGE_HEIGHT_PX = 1122.5; // 297mm * 3.7795 px/mm

    useEffect(() => {
        setMounted(true);
        const handleResize = () => {
            if (containerRef.current) {
                const parent = containerRef.current.parentElement;
                if (parent) {
                    const availableWidth = parent.clientWidth - 64; // padding
                    // 210mm in pixels is approx 794px
                    const a4WidthPx = 794;
                    const newScale = Math.min(availableWidth / a4WidthPx, 1.2);
                    setScale(Math.max(newScale, 0.4));
                }
            }
        };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Reset margins when content changes to avoid "stuck" pages
    useEffect(() => {
        setSectionMargins({});
    }, [resume]);

    // Measure content height and calculate breaks
    useEffect(() => {
        if (!contentRef.current) return;

        // Give the DOM a moment to update styles/layout
        const timer = setTimeout(() => {
            if (contentRef.current) {
                // 1. Calculate Pagination Breaks
                const items = contentRef.current.querySelectorAll('.resume-section-item');
                const newMargins: Record<string, number> = {};
                let currentOffset = 0;

                // Get container text top to normalize
                const containerTop = contentRef.current.getBoundingClientRect().top;

                items.forEach((item) => {
                    const rect = item.getBoundingClientRect();
                    const id = item.id;
                    if (!id) return;

                    // We are measuring the *already styled* element if sectionMargins is applied.
                    const itemTop = rect.top - containerTop;
                    const itemBottom = itemTop + rect.height;

                    const startPage = Math.floor(itemTop / PAGE_HEIGHT_PX);
                    const endPage = Math.floor(itemBottom / PAGE_HEIGHT_PX);

                    // If item crosses a page boundary
                    if (endPage > startPage) {
                        const nextPageStart = (startPage + 1) * PAGE_HEIGHT_PX;
                        // Add a small buffer (e.g. 20px) so it doesn't touch the very top edge
                        const topBuffer = 20;
                        const shift = (nextPageStart - itemTop) + topBuffer;

                        // Avoid infinite loops: only apply if significant
                        if (shift > 5) {
                            // Smart Header Handling:
                            // If this item is the FIRST in its section (e.g. edu-0 or exp-0),
                            // we should move the HEADER instead of just the item.
                            // IDs are like: edu-1738234, exp-12345
                            // We need to know if it's the *first* visible item.
                            // Actually, in the templates, we render them in order.
                            // So if we find 'edu-XXX' and it crosses, check if 'header-education' is just above it?
                            // Or better: The templates logic renders items.
                            // We can't easily know if it's "index 0" from the ID alone (IDs are UUIDs).

                            // BUT, we can look at the DOM.
                            // The header usually comes right before the container of items.
                            // Let's try to find the header ID based on the item type.

                            let targetId = id;

                            if (id.startsWith('edu-')) {
                                // Check if this is the first item in the list?
                                // We can look at previous sibling?
                                // The template structure: Section -> div(space-y-4) -> div(item)
                                // So parent is the list container. 
                                // Previous sibling of the item?
                                const parent = item.parentElement;
                                if (parent && parent.firstElementChild === item) {
                                    // This is the first item!
                                    // We should move 'header-education'
                                    targetId = 'header-education';
                                }
                            } else if (id.startsWith('exp-')) {
                                const parent = item.parentElement;
                                if (parent && parent.firstElementChild === item) {
                                    targetId = 'header-experience';
                                }
                            } else if (id.startsWith('skill-')) {
                                // Skills might be in a list <ul> or just divs.
                                // In ModernTemplate: <ul> -> <li>
                                // In MinimalTemplate: <ul> -> <li>
                                const parent = item.parentElement;
                                if (parent && parent.firstElementChild === item) {
                                    targetId = 'header-skills';
                                }
                            } else if (id.startsWith('lang-')) {
                                const parent = item.parentElement;
                                if (parent && parent.firstElementChild === item) {
                                    targetId = 'header-languages';
                                }
                            } else if (id === 'rodo-clause') {
                                // RODO clause should always be moved to the next page if it crosses.
                                // It doesn't have a header, so we just move the clause itself.
                                targetId = 'rodo-clause';
                            }

                            // Check if we are already moving the header?
                            // If we move the header, the item moves with it naturally.
                            // So we set margin for the header.

                            // WAIT: If we move the header, we need to calculate shift for the *header*.
                            // The item `shift` is calculated based on ITEM position.
                            // The header is above the item.
                            // If the item crosses, the header might be on the previous page (orphan) 
                            // OR the header might be crossing too.

                            // Case A: Header is on Page 1, Item crosses to Page 2.
                            // We want to move Header to Page 2.
                            // New Header Top = nextPageStart + topBuffer.
                            // Current Header Top? We need to measure it.


                            if (targetId !== id) { // If we decided to move a header
                                const headerEl = contentRef.current?.querySelector(`#${targetId}`);
                                if (headerEl) {
                                    const headerRect = headerEl.getBoundingClientRect();
                                    const headerTop = headerRect.top - containerTop;

                                    // We want the header to start at the top of the next page.
                                    // But headerTop is relative to container start.
                                    // nextPageStart is absolute from top of container.
                                    // The shift we need: (New Position) - (Current Position)

                                    const headerShift = (nextPageStart) - headerTop + topBuffer;

                                    // Only apply if the header itself needs to move significantly
                                    if (headerShift > 5) {
                                        newMargins[targetId] = headerShift;
                                        // Don't return, we might need to shift the item too? 
                                        // No, if header moves, item moves with it.
                                        // But we need to ensure we don't double count.
                                    }
                                    return; // Stop processing this item, as its header is being handled.
                                }
                            }

                            // If it's not a header, or header not found, or it's the RODO clause,
                            // apply shift to the item itself.
                            newMargins[targetId] = shift;
                        }
                    }
                });

                // Check if we have new margins that are different from current state
                // We must compare with the *current* state of margins. 
                // However, since we reset margins on resume change, we might be starting fresh.
                // If we found ANY new margins, and they are different, update.

                const hasChanges = Object.keys(newMargins).length > 0 &&
                    (Object.keys(newMargins).length !== Object.keys(sectionMargins).length ||
                        Object.keys(newMargins).some(k => Math.abs(newMargins[k] - (sectionMargins[k] || 0)) > 5));

                // Also check if we need to CLEAR margins (e.g. content reduced)
                // If newMargins is empty but sectionMargins IS NOT, we need to clear.
                // But we handle clear via the separate useEffect on [resume].
                // So here we only care about ADDING/UPDATING margins for layout stability.

                if (hasChanges) {
                    const mergedMargins = { ...sectionMargins };
                    Object.entries(newMargins).forEach(([id, shift]) => {
                        // We always use the FRESHLY calculated shift based on current DOM positions.
                        // But wait, if we already applied a shift, 'itemTop' is shifted.
                        // So the new shift is relative to the shifted position?
                        // If we applied X, and it's now OK layout-wise, newMargins might be empty for that item?
                        // No, if we applied X, it is now on the next page. 
                        // startPage == endPage. So newMargins logic above WON'T find it crossing.
                        // So newMargins will NOT contain ID.
                        // This means if we just setSectionMargins(newMargins), we lose the previous ones!
                        // WE NEED TO KEEP existing margins if they are still valid/needed?
                        // Actually, if we reset on resume change, we only do this once or twice.
                        // If we simply use newMargins, the next render will have NO margins, 
                        // and then it will calculate margins again. This causes a flicker loop.

                        // Correct logic:
                        // 1. Reset margins totally when content changes (done in separate effect).
                        // 2. Calculate margins. If crossing, apply.
                        // 3. Render. Now item is on next page. It doesn't cross.
                        // 4. Measure again. No crossing. newMargins is empty.
                        // 5. If we update state to empty, it jumps back. Loop!

                        // FIX: We need to detect "virtual" crossing? Or just stable stability?
                        // If we use the separate "reset on resume change" effect, we are safe assuming
                        // that for a *given* resume content, the margins should be stable.
                        // So:
                        // - Resume changes -> Margins = {}
                        // - Render -> Measure -> Found items crossing -> Set Margins { A: 100 }
                        // - Render -> Measure -> Item A is now on Page 2. It does NOT cross.
                        // - We see no crossing. But we HAVE margins in state.
                        // - We should NOT clear them if the content hasn't changed.
                        // - So we ONLY update if we find *additional* crossings?

                        mergedMargins[id] = (mergedMargins[id] || 0) + shift;
                    });

                    setSectionMargins(mergedMargins);
                }

                // 2. Measure Total Height (includes margins)
                const totalHeight = contentRef.current.scrollHeight;
                const pages = Math.max(1, Math.ceil((totalHeight - 5) / PAGE_HEIGHT_PX));
                setTotalPages(pages);
            }
        }, 100);

        return () => clearTimeout(timer);
    }, [resume, scale, sectionMargins]); // scales/margins change causes re-measure

    const handlePrint = () => {
        window.print();
    };

    const templates = {
        modern: ModernTemplate,
        minimal: MinimalTemplate,
    };

    const Template = templates[resume.settings.template];

    return (
        <div className="flex flex-col h-full bg-gray-100 dark:bg-gray-900 border-l dark:border-gray-800">
            <header className="p-4 border-b bg-white dark:bg-gray-800 flex justify-between items-center shadow-sm z-10 shrink-0">
                <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                    <button onClick={() => setScale(s => Math.max(0.3, s - 0.1))} className="p-1 hover:bg-gray-100 rounded"><ZoomOut className="w-5 h-5" /></button>
                    <span className="text-sm font-mono w-12 text-center">{Math.round(scale * 100)}%</span>
                    <button onClick={() => setScale(s => Math.min(2, s + 0.1))} className="p-1 hover:bg-gray-100 rounded"><ZoomIn className="w-5 h-5" /></button>
                </div>
                <button
                    onClick={handlePrint}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex gap-2 items-center transition shadow-sm font-medium text-sm"
                >
                    <Download className="w-4 h-4" /> Pobierz PDF
                </button>
            </header>

            <div className="flex-1 overflow-auto bg-gray-200/50 dark:bg-black/20 relative flex flex-col items-center p-8">
                {/* Hidden measurement container */}
                <div style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', width: '210mm', left: '-9999px' }}>
                    <div ref={contentRef}>
                        {/* We use modern/minimal etc, but we really need a unified props interface? 
                            Visual pagination works best if we force the specific template. 
                            We pass sectionMargins only if the template supports it.*/}
                        {/* @ts-ignore - Dynamic component props */}
                        <Template data={resume} sectionMargins={sectionMargins} minHeight={`${totalPages * 297}mm`} />
                    </div>
                </div>

                {/* Visible Pages Container - Scaled as a group */}
                <div
                    ref={containerRef}
                    style={{
                        transform: `scale(${scale})`,
                        transformOrigin: 'top center',
                        // Ensure the container takes up space in the layout matching its scaled size?
                        // Actually, transform doesn't affect flow.
                        // But if we scale down, we want less scrolling.
                        // If we scale up, we want more scrolling.
                        // The common pattern is to let the parent scroll.
                        // If we scale the CHILD, the parent sees the original size? No, browser handles scrollable area for transformed elements usually?
                        // Actually, 'overflow: auto' on parent might not respect scaling reduction well for bottom spacing.
                        // It's better to just transform.
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '32px', // gap-8
                    }}
                    className="transition-transform duration-200 ease-out"
                >
                    {Array.from({ length: totalPages }).map((_, pageIndex) => (
                        <div
                            key={pageIndex}
                            className="bg-white shadow-2xl overflow-hidden relative shrink-0"
                            style={{
                                width: '210mm',
                                height: '297mm',
                                zIndex: 1
                            }}
                        >
                            <div style={{
                                transform: `translateY(-${pageIndex * 297}mm)`,
                                height: '297mm',
                                // We rely on the template to stretch background if needed for page 2+
                            }}>
                                {/* @ts-ignore */}
                                <Template data={resume} sectionMargins={sectionMargins} minHeight={`${totalPages * 297}mm`} />
                            </div>

                            {/* Page Number Indicator */}
                            <div className="absolute bottom-2 right-4 text-xs text-gray-400 pointer-events-none">
                                Strona {pageIndex + 1} z {totalPages}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Render Print Version in Portal to Body */}
            {mounted && createPortal(
                <div id="print-only-portal" className="hidden print:block">
                    {/* @ts-ignore */}
                    <Template data={resume} sectionMargins={sectionMargins} minHeight={`${totalPages * 297}mm`} />
                </div>,
                document.body
            )}
        </div>
    )
}
