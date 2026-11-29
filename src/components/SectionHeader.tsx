import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { PartId } from '../types/algebra';

interface SectionHeaderProps {
  partId: PartId;
  order: number;
  title: string;
  stemContext: string;
  isCompleted: boolean;
  onBackHome: () => void;
}

export function SectionHeader({
  order,
  title,
  stemContext,
  isCompleted,
  onBackHome,
}: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span>Bagian {order} dari 4</span>
          <span aria-hidden="true">·</span>
          <span>Konteks STEM: {stemContext}</span>
          {isCompleted && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Selesai
              </span>
            </>
          )}
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h1>
      </div>

      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap sm:self-auto"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Kembali ke Beranda
      </button>
    </div>
  );
}
