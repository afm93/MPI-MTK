import { useState } from 'react';
import { Zap, Plus, Minus, RotateCcw, MousePointerClick } from 'lucide-react';
import { PartId } from '../types/algebra';
import { PARTS_META, PART_QUIZZES } from '../data/stemContent';
import { SectionHeader } from './SectionHeader';
import { QuizSection } from './QuizSection';

interface Part2KoefisienProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onGoToPart: (part: PartId) => void;
}

interface ScannerTerm {
  id: string;
  termText: string;
  variable: string | null;
  coefficient: number | null;
  note: string;
}

const SCANNER_TERMS: ScannerTerm[] = [
  {
    id: 't1',
    termText: '4x',
    variable: 'x',
    coefficient: 4,
    note: 'Bilangan di depan x adalah 4. Jadi koefisien x = 4.',
  },
  {
    id: 't2',
    termText: '-y',
    variable: 'y',
    coefficient: -1,
    note: 'Angka 1 tidak ditulis, dan tanda negatif ikut terbawa. Jadi -y = -1y, koefisien y = -1.',
  },
  {
    id: 't3',
    termText: '+3p',
    variable: 'p',
    coefficient: 3,
    note: 'Bilangan pengali di depan p adalah +3. Jadi koefisien p = 3.',
  },
  {
    id: 't4',
    termText: '+k',
    variable: 'k',
    coefficient: 1,
    note: 'Jika tidak ada angka tertulis di depan variabel positif, koefisiennya bernilai 1.',
  },
  {
    id: 't5',
    termText: '-8',
    variable: null,
    coefficient: null,
    note: 'Hati-hati! -8 tidak memiliki variabel, jadi -8 adalah Konstanta (bukan koefisien).',
  },
];

export function Part2Koefisien({
  isCompleted,
  onComplete,
  onBackHome,
  onGoToPart,
}: Part2KoefisienProps) {
  const meta = PARTS_META[1];
  const [coeff, setCoeff] = useState<number>(3);
  const [wattPerPanel, setWattPerPanel] = useState<number>(20);
  const [selectedScannerId, setSelectedScannerId] = useState<string>('t2');

  const formatAlgebraicTerm = (k: number): string => {
    if (k === 0) return '0 (tidak ada modul aktif)';
    if (k === 1) return 'w  (sama dengan 1w, angka 1 tidak ditulis)';
    if (k === -1) return '-w  (sama dengan -1w, angka 1 tidak ditulis)';
    return `${k}w`;
  };

  const selectedTerm = SCANNER_TERMS.find((t) => t.id === selectedScannerId)!;
  const totalPower = coeff * wattPerPanel;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <SectionHeader
        partId="koefisien"
        order={meta.order}
        title={meta.title}
        stemContext={meta.stemContext}
        isCompleted={isCompleted}
        onBackHome={onBackHome}
      />

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Zone: Interactive Solar & Pump Multiplier Simulator */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Simulator Pengali Daya Panel Surya (k · w)
                </h2>
                <p className="text-sm text-slate-600">
                  Ubah koefisien pengali dari negatif ke positif untuk melihat perubahan daya sistem.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCoeff(3);
                  setWattPerPanel(20);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            {/* Visual Panels Grid */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-600">
                <span>
                  {coeff > 0
                    ? 'Panel Surya Penghasil Daya (+)'
                    : coeff < 0
                    ? 'Beban Pompa Penguras Daya (-)'
                    : 'Sistem Netral (0 modul aktif)'}
                </span>
                <span className="math-expr font-semibold text-slate-800">
                  1 unit w = {wattPerPanel} Watt
                </span>
              </div>

              <div className="flex min-h-[120px] flex-wrap items-center gap-3">
                {coeff === 0 ? (
                  <div className="w-full rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
                    Koefisien = 0, sehingga <span className="math-expr font-semibold">0 · w = 0</span> Watt.
                  </div>
                ) : (
                  Array.from({ length: Math.abs(coeff) }).map((_, idx) => (
                    <div
                      key={idx}
                      className={`flex h-24 w-24 flex-col items-center justify-center rounded-xl border p-2 transition-colors ${
                        coeff > 0
                          ? 'border-amber-300 bg-amber-50 text-amber-950'
                          : 'border-rose-300 bg-rose-50 text-rose-950'
                      }`}
                    >
                      <Zap
                        className={`h-5 w-5 ${
                          coeff > 0 ? 'text-amber-600' : 'text-rose-600'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="math-expr mt-1 text-sm font-bold">
                        {coeff > 0 ? '+w' : '-w'}
                      </span>
                      <span className="math-expr text-[11px] opacity-80">
                        {coeff > 0 ? `+${wattPerPanel}W` : `-${wattPerPanel}W`}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {/* Expression & Power Readout */}
              <div className="mt-5 grid gap-4 border-t border-slate-200 pt-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Penulisan Bentuk Aljabar
                  </p>
                  <p className="math-expr mt-1 text-lg font-bold text-slate-900">
                    {formatAlgebraicTerm(coeff)}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Koefisien <span className="math-expr font-semibold">w</span> adalah{' '}
                    <span className="math-expr font-bold text-amber-700">{coeff}</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Total Daya Bersih
                  </p>
                  <p
                    className={`math-expr mt-1 text-2xl font-bold ${
                      totalPower > 0
                        ? 'text-emerald-700'
                        : totalPower < 0
                        ? 'text-rose-700'
                        : 'text-slate-700'
                    }`}
                  >
                    {totalPower > 0 ? `+${totalPower}` : totalPower} Watt
                  </p>
                  <p className="math-expr mt-1 text-xs text-slate-600">
                    = {coeff} × {wattPerPanel}W
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Coefficient Detector */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-3 flex items-center gap-2">
              <MousePointerClick className="h-4 w-4 text-sky-600" aria-hidden="true" />
              <h3 className="text-base font-bold text-slate-900">
                Detektor Koefisien Interaktif
              </h3>
            </div>
            <p className="mb-4 text-sm text-slate-600">
              Klik setiap suku pada ekspresi berikut untuk memeriksa nilai koefisiennya:
            </p>

            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
              {SCANNER_TERMS.map((item) => {
                const active = item.id === selectedScannerId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedScannerId(item.id)}
                    className={`math-expr min-h-[44px] rounded-lg border px-4 py-2 text-lg font-bold transition-colors ${
                      active
                        ? 'border-amber-600 bg-amber-50 text-amber-950'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-amber-400'
                    }`}
                  >
                    {item.termText}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <span>
                  Suku dipilih:{' '}
                  <strong className="math-expr text-slate-900">{selectedTerm.termText}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Koefisien:{' '}
                  <strong className="math-expr text-amber-700">
                    {selectedTerm.coefficient !== null
                      ? selectedTerm.coefficient
                      : 'Tidak ada (Konstanta)'}
                  </strong>
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-700">{selectedTerm.note}</p>
            </div>
          </div>
        </div>

        {/* Right Zone: Control & Concept Deck */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-lg font-bold text-slate-900">Atur Parameter Daya</h2>

            <div className="space-y-5">
              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Nilai Koefisien (Pengali)</span>
                  <span className="math-expr font-bold text-amber-700">k = {coeff}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Kurangi koefisien"
                    onClick={() => setCoeff((v) => Math.max(-4, v - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <input
                    type="range"
                    min={-4}
                    max={6}
                    value={coeff}
                    onChange={(e) => setCoeff(Number(e.target.value))}
                    aria-label="Koefisien pengali"
                    className="h-2 flex-1 cursor-pointer accent-amber-600"
                  />
                  <button
                    type="button"
                    aria-label="Tambah koefisien"
                    onClick={() => setCoeff((v) => Math.min(6, v + 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[-2, -1, 0, 1, 3].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCoeff(preset)}
                      className={`math-expr rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                        coeff === preset
                          ? 'border-amber-600 bg-amber-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      k = {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Kapasitas per Modul (Variabel w)</span>
                  <span className="math-expr font-bold text-sky-700">{wattPerPanel} Watt</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={wattPerPanel}
                  onChange={(e) => setWattPerPanel(Number(e.target.value))}
                  aria-label="Kapasitas watt per modul"
                  className="h-2 w-full cursor-pointer accent-sky-600"
                />
                <div className="mt-1 flex justify-between math-expr text-[11px] text-slate-400">
                  <span>10W</span>
                  <span>30W</span>
                  <span>50W</span>
                </div>
              </div>
            </div>
          </div>

          {/* Concept Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-base font-bold text-slate-900">Aturan Penting Koefisien</h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
              <li>
                <strong>1. Pengali variabel:</strong> Pada <span className="math-expr font-semibold">3w</span>,
                bilangan <span className="math-expr font-bold text-amber-700">3</span> adalah koefisien dari{' '}
                <span className="math-expr font-semibold">w</span>.
              </li>
              <li>
                <strong>2. Koefisien 1 dan -1:</strong> Angka 1 di depan variabel tidak ditulis.{' '}
                <span className="math-expr font-semibold">1w</span> cukup ditulis{' '}
                <span className="math-expr font-semibold">w</span>, dan{' '}
                <span className="math-expr font-semibold">-1w</span> ditulis{' '}
                <span className="math-expr font-semibold">-w</span>.
              </li>
              <li>
                <strong>3. Tanda negatif ikut:</strong> Pada <span className="math-expr font-semibold">5x - 2y</span>,
                koefisien dari <span className="math-expr font-semibold">y</span> adalah{' '}
                <span className="math-expr font-bold text-amber-700">-2</span> (bukan 2).
              </li>
            </ul>
          </div>
        </div>
      </div>

      <QuizSection
        partTitle="2) Koefisien"
        questions={PART_QUIZZES.koefisien}
        isAlreadyCompleted={isCompleted}
        onComplete={onComplete}
        onBackHome={onBackHome}
        nextPartLabel="3) Konstanta"
        onNextPart={() => onGoToPart('konstanta')}
      />
    </div>
  );
}
