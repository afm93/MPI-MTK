import { useState } from 'react';
import { Package, Plus, Minus, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { PartId } from '../types/algebra';
import { PARTS_META, PART_QUIZZES } from '../data/stemContent';
import { SectionHeader } from './SectionHeader';
import { QuizSection } from './QuizSection';

interface Part1VariabelProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onGoToPart: (part: PartId) => void;
}

const VARIABLE_CHOICES = [
  { symbol: 'x', label: 'Sensor Kelembapan (x)' },
  { symbol: 'y', label: 'Baki Bibit (y)' },
  { symbol: 'a', label: 'Kabel Jumper (a)' },
  { symbol: 'n', label: 'Modul LED (n)' },
] as const;

export function Part1Variabel({
  isCompleted,
  onComplete,
  onBackHome,
  onGoToPart,
}: Part1VariabelProps) {
  const meta = PARTS_META[0];
  const [symbol, setSymbol] = useState<'x' | 'y' | 'a' | 'n'>('x');
  const [boxCount, setBoxCount] = useState<number>(3);
  const [looseCount, setLooseCount] = useState<number>(2);
  const [hiddenValue, setHiddenValue] = useState<number>(4);
  const [revealContents, setRevealContents] = useState<boolean>(false);

  const totalComponents = boxCount * hiddenValue + looseCount;
  const currentChoice = VARIABLE_CHOICES.find((c) => c.symbol === symbol)!;

  const expressionDisplay =
    looseCount > 0 ? `${boxCount}${symbol} + ${looseCount}` : `${boxCount}${symbol}`;

  const handleReset = () => {
    setSymbol('x');
    setBoxCount(3);
    setLooseCount(2);
    setHiddenValue(4);
    setRevealContents(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <SectionHeader
        partId="variabel"
        order={meta.order}
        title={meta.title}
        stemContext={meta.stemContext}
        isCompleted={isCompleted}
        onBackHome={onBackHome}
      />

      {/* Two-Zone Sandbox Layout */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Zone: Interactive Stage (7 cols) */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Lab Kotak Misteri Komponen IoT
              </h2>
              <p className="text-sm text-slate-600">
                Ubah jumlah kotak tertutup dan lihat bagaimana huruf variabel mewakili isi yang dapat berubah.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRevealContents((prev) => !prev)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              {revealContents ? (
                <>
                  <EyeOff className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  Tutup Isi Kotak
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  Intip Isi Kotak ({symbol} = {hiddenValue})
                </>
              )}
            </button>
          </div>

          {/* Visual Workbench Stage */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="mb-4 flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Rak Perakitan: {currentChoice.label}</span>
              <span className="math-expr text-slate-700">
                {boxCount} kotak + {looseCount} satuan lepas
              </span>
            </div>

            {/* Mystery Boxes + Loose Units Grid */}
            <div className="min-h-[190px] space-y-5">
              <div>
                <p className="mb-2.5 text-xs font-semibold text-slate-700">
                  Kotak Tertutup (masing-masing berisi{' '}
                  <span className="math-expr font-bold text-sky-700">{symbol}</span> unit)
                </p>
                <div className="flex flex-wrap gap-3">
                  {Array.from({ length: boxCount }).map((_, idx) => (
                    <div
                      key={idx}
                      className="flex h-24 w-24 flex-col items-center justify-center rounded-xl border border-sky-300 bg-sky-50 text-sky-900 transition-transform duration-150"
                    >
                      <Package className="h-6 w-6 text-sky-600" aria-hidden="true" />
                      <span className="math-expr mt-1 text-lg font-bold text-sky-800">
                        {symbol}
                      </span>
                      <span className="math-expr text-[11px] text-sky-700">
                        {revealContents ? `= ${hiddenValue} unit` : 'belum dibuka'}
                      </span>
                    </div>
                  ))}
                  {boxCount === 0 && (
                    <p className="text-sm italic text-slate-500">
                      Tidak ada kotak tertutup di rak.
                    </p>
                  )}
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-xs font-semibold text-slate-700">
                  Komponen Lepas (jumlah sudah diketahui pasti)
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {Array.from({ length: looseCount }).map((_, idx) => (
                    <div
                      key={idx}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-300 bg-emerald-50 math-expr text-xs font-bold text-emerald-800"
                      title="1 komponen lepas"
                    >
                      +1
                    </div>
                  ))}
                  {looseCount === 0 && (
                    <span className="text-sm italic text-slate-500">
                      0 komponen lepas
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Live Algebraic Readout */}
            <div className="mt-6 grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Bentuk Aljabar Model
                </p>
                <p className="math-expr mt-1 text-2xl font-bold text-slate-900">
                  {boxCount}
                  <span className="text-sky-600 underline decoration-sky-300 underline-offset-4">
                    {symbol}
                  </span>
                  {looseCount > 0 ? ` + ${looseCount}` : ''}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Variabel yang digunakan: <strong className="math-expr text-sky-700">{symbol}</strong>
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Total Komponen Saat {symbol} = {hiddenValue}
                </p>
                <p className="math-expr mt-1 text-2xl font-bold text-slate-900">
                  {totalComponents} unit
                </p>
                <p className="math-expr mt-1 text-xs text-slate-600">
                  = ({boxCount} × {hiddenValue}) + {looseCount}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Zone: Control & Concept Deck (5 cols) */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Panel Kendali Simulasi</h2>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="space-y-5">
              {/* Symbol selector */}
              <div>
                <span className="mb-2 block text-xs font-semibold text-slate-700">
                  1. Pilih Huruf Variabel
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {VARIABLE_CHOICES.map((item) => (
                    <button
                      key={item.symbol}
                      type="button"
                      onClick={() => setSymbol(item.symbol)}
                      className={`math-expr min-h-[42px] rounded-lg border text-base font-bold transition-colors ${
                        symbol === item.symbol
                          ? 'border-sky-600 bg-sky-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-300'
                      }`}
                    >
                      {item.symbol}
                    </button>
                  ))}
                </div>
              </div>

              {/* Box Count Stepper */}
              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>2. Banyaknya Kotak Variabel</span>
                  <span className="math-expr text-slate-900">{boxCount} kotak</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Kurangi kotak variabel"
                    onClick={() => setBoxCount((v) => Math.max(1, v - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    value={boxCount}
                    onChange={(e) => setBoxCount(Number(e.target.value))}
                    aria-label="Jumlah kotak variabel"
                    className="h-2 flex-1 cursor-pointer accent-sky-600"
                  />
                  <button
                    type="button"
                    aria-label="Tambah kotak variabel"
                    onClick={() => setBoxCount((v) => Math.min(6, v + 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Loose Count Stepper */}
              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>3. Komponen Lepas Tambahan</span>
                  <span className="math-expr text-slate-900">{looseCount} unit</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Kurangi komponen lepas"
                    onClick={() => setLooseCount((v) => Math.max(0, v - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={8}
                    value={looseCount}
                    onChange={(e) => setLooseCount(Number(e.target.value))}
                    aria-label="Jumlah komponen lepas"
                    className="h-2 flex-1 cursor-pointer accent-emerald-600"
                  />
                  <button
                    type="button"
                    aria-label="Tambah komponen lepas"
                    onClick={() => setLooseCount((v) => Math.min(8, v + 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Hidden Value Slider */}
              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>
                    4. Simulasi Isi Sebenarnya (<span className="math-expr">{symbol}</span>)
                  </span>
                  <span className="math-expr text-sky-700">
                    {symbol} = {hiddenValue} unit/kotak
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={hiddenValue}
                  onChange={(e) => setHiddenValue(Number(e.target.value))}
                  aria-label="Nilai isi per kotak variabel"
                  className="h-2 w-full cursor-pointer accent-sky-600"
                />
                <div className="mt-1 flex justify-between math-expr text-[11px] text-slate-400">
                  <span>1</span>
                  <span>5</span>
                  <span>10</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bite-sized Concept Box */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-base font-bold text-slate-900">Konsep Inti: Variabel</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              <strong>Variabel</strong> (peubah) adalah lambang pengganti suatu bilangan yang
              belum diketahui nilainya dengan jelas atau nilainya dapat berubah-ubah. Variabel
              biasanya ditulis dengan huruf kecil seperti{' '}
              <span className="math-expr font-semibold text-sky-700">a, b, p, x, y</span>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Pada simulasi di samping (<span className="math-expr font-semibold">{expressionDisplay}</span>),
              meskipun isi tiap kotak diubah dari {hiddenValue} menjadi nilai lain, bentuk aljabarnya tetap menggunakan huruf{' '}
              <span className="math-expr font-semibold text-sky-700">{symbol}</span>.
            </p>
          </div>
        </div>
      </div>

      <QuizSection
        partTitle="1) Variabel"
        questions={PART_QUIZZES.variabel}
        isAlreadyCompleted={isCompleted}
        onComplete={onComplete}
        onBackHome={onBackHome}
        nextPartLabel="2) Koefisien"
        onNextPart={() => onGoToPart('koefisien')}
      />
    </div>
  );
}
