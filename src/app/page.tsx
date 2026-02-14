import { EditorPanel } from '@/components/editor/EditorPanel';
import { PreviewPanel } from '@/components/preview/PreviewPanel';

export default function Home() {
  return (
    <main className="flex h-screen w-full overflow-hidden flex-col md:flex-row text-slate-900 dark:text-slate-50">
      {/* Editor Side */}
      <div className="w-full md:w-1/2 lg:w-5/12 xl:w-4/12 h-1/2 md:h-full overflow-hidden relative z-20">
        <EditorPanel />
      </div>
      {/* Preview Side */}
      <div className="flex-1 h-1/2 md:h-full overflow-hidden relative z-10 bg-gray-100 dark:bg-gray-900">
        <PreviewPanel />
      </div>
    </main>
  );
}
