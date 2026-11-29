import { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PartId, ViewState } from './types/algebra';
import { PARTS_META } from './data/stemContent';
import { HomeView } from './components/HomeView';
import { Part1Variabel } from './components/Part1Variabel';
import { Part2Koefisien } from './components/Part2Koefisien';
import { Part3Konstanta } from './components/Part3Konstanta';
import { Part4Suku } from './components/Part4Suku';

const STORAGE_KEY = 'mpi_stem_aljabar_progress_v1';

const INITIAL_PROGRESS: Record<PartId, boolean> = {
  variabel: false,
  koefisien: false,
  konstanta: false,
  suku: false,
};

export default function App() {
  const [view, setView] = useState<ViewState>('home');
  const [completedParts, setCompletedParts] = useState<Record<PartId, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...INITIAL_PROGRESS, ...parsed };
      }
    } catch {
      // Ignore storage errors in sandboxed iframes
    }
    return INITIAL_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedParts));
    } catch {
      // Ignore storage errors
    }
  }, [completedParts]);

  const navigateTo = (nextView: ViewState) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkComplete = (partId: PartId) => {
    setCompletedParts((prev) => ({ ...prev, [partId]: true }));
  };

  const handleResetProgress = () => {
    setCompletedParts(INITIAL_PROGRESS);
  };

  const nextIncomplete =
    PARTS_META.find((p) => !completedParts[p.id]) ?? PARTS_META[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Three-zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-display text-left text-base font-bold tracking-tight text-slate-900 transition-colors hover:text-sky-700 whitespace-nowrap shrink-0 sm:text-lg"
          >
            Unsur-unsur Bentuk Aljabar
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Navigasi 4 bagian aljabar"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {PARTS_META.map((part) => {
              const isActive = view === part.id;
              const isDone = completedParts[part.id];
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => navigateTo(part.id)}
                  className={`inline-flex items-center gap-1.5 border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-sky-600 font-semibold text-slate-900'
                      : 'border-transparent hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  <span>
                    {part.order}. {part.shortTitle}
                  </span>
                  {isDone && (
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-emerald-600"
                      aria-label="Selesai"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            {view === 'home' ? (
              <button
                type="button"
                onClick={() => navigateTo(nextIncomplete.id)}
                className="min-h-[40px] rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                {`Bagian ${nextIncomplete.order}`}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="min-h-[40px] rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                Beranda
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content View */}
      {view === 'home' && (
        <HomeView
          completedParts={completedParts}
          onSelectPart={(p) => navigateTo(p)}
          onResetProgress={handleResetProgress}
        />
      )}
      {view === 'variabel' && (
        <Part1Variabel
          isCompleted={completedParts.variabel}
          onComplete={() => handleMarkComplete('variabel')}
          onBackHome={() => navigateTo('home')}
          onGoToPart={(p) => navigateTo(p)}
        />
      )}
      {view === 'koefisien' && (
        <Part2Koefisien
          isCompleted={completedParts.koefisien}
          onComplete={() => handleMarkComplete('koefisien')}
          onBackHome={() => navigateTo('home')}
          onGoToPart={(p) => navigateTo(p)}
        />
      )}
      {view === 'konstanta' && (
        <Part3Konstanta
          isCompleted={completedParts.konstanta}
          onComplete={() => handleMarkComplete('konstanta')}
          onBackHome={() => navigateTo('home')}
          onGoToPart={(p) => navigateTo(p)}
        />
      )}
      {view === 'suku' && (
        <Part4Suku
          isCompleted={completedParts.suku}
          onComplete={() => handleMarkComplete('suku')}
          onBackHome={() => navigateTo('home')}
        />
      )}

      {/* Clean Quiet Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <span>MPI STEM Matematika SMP Kelas VII · Unsur-unsur Bentuk Aljabar</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="hover:text-slate-900 hover:underline"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => navigateTo('variabel')}
              className="hover:text-slate-900 hover:underline"
            >
              Variabel
            </button>
            <button
              type="button"
              onClick={() => navigateTo('koefisien')}
              className="hover:text-slate-900 hover:underline"
            >
              Koefisien
            </button>
            <button
              type="button"
              onClick={() => navigateTo('konstanta')}
              className="hover:text-slate-900 hover:underline"
            >
              Konstanta
            </button>
            <button
              type="button"
              onClick={() => navigateTo('suku')}
              className="hover:text-slate-900 hover:underline"
            >
              Suku
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
