import { useState } from 'react';
import { Droplets, RotateCcw, CheckCircle2 } from 'lucide-react';
import { PartId } from '../types/algebra';
import { PARTS_META, PART_QUIZZES } from '../data/stemContent';
import { SectionHeader } from './SectionHeader';
import { QuizSection } from './QuizSection';

interface Part3KonstantaProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  onGoToPart: (part: PartId) => void;
}

interface ConstantHuntItem {
  id: string;
  label: string;
  parts: string[];
  constantPart: string;
  explanation: string;
}

const CONSTANT_HUNTS: ConstantHuntItem[] = [
  {
    id: 'h1',
    label: 'Volume Tangki Nutrisi',
    parts: ['3t', '+8'],
    constantPart: '+8',
    explanation: '8 berdiri sendiri tanpa variabel t, jadi konstantanya adalah 8.',
  },
  {
    id: 'h2',
    label: 'Selisih Suhu Pengering',
    parts: ['5x', '-2y', '-7'],
    constantPart: '-7',
    explanation: 'Tanda kurang (-) melekat pada 7, sehingga konstantanya adalah -7.',
  },
  {
    id: 'h3',
    label: 'Anggaran Sensor Tanpa Biaya Tetap',
    parts: ['4p', '+6q'],
    constantPart: 'Tidak tertulis (0)',
    explanation: 'Tidak ada bilangan bebas tanpa variabel, artinya konstantanya bernilai 0.',
  },
];

export function Part3Konstanta({
  isCompleted,
  onComplete,
  onBackHome,
  onGoToPart,
}: Part3KonstantaProps) {
  const meta = PARTS_META[2];
  const [rateA, setRateA] = useState<number>(2);
  const [constantC, setConstantC] = useState<number>(6);
  const [timeT, setTimeT] = useState<number>(3);
  const [huntIdx, setHuntIdx] = useState<number>(0);
  const [pickedHuntPart, setPickedHuntPart] = useState<string | null>(null);

  const totalVolume = rateA * timeT + constantC;
  const maxTankCapacity = 30;
  const tankPercent = Math.max(0, Math.min(100, (totalVolume / maxTankCapacity) * 100));
  const constantPercent = Math.max(0, Math.min(100, (constantC / maxTankCapacity) * 100));

  const formatConst = (c: number) => {
    if (c === 0) return '';
    return c > 0 ? ` + ${c}` : ` - ${Math.abs(c)}`;
  };

  // SVG Coordinate Graph mapping: t from 0..6, V from -6..30
  const svgW = 360;
  const svgH = 220;
  const padL = 40;
  const padR = 16;
  const padT = 16;
  const padB = 30;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const mapX = (t: number) => padL + (t / 6) * plotW;
  const mapY = (v: number) => {
    const clamped = Math.max(-6, Math.min(30, v));
    return padT + ((30 - clamped) / 36) * plotH;
  };

  const yZero = mapY(0);
  const xStart = mapX(0);
  const yStart = mapY(constantC);
  const xEnd = mapX(6);
  const yEnd = mapY(rateA * 6 + constantC);
  const xCur = mapX(timeT);
  const yCur = mapY(totalVolume);

  const currentHunt = CONSTANT_HUNTS[huntIdx];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <SectionHeader
        partId="konstanta"
        order={meta.order}
        title={meta.title}
        stemContext={meta.stemContext}
        isCompleted={isCompleted}
        onBackHome={onBackHome}
      />

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Zone: Tank + Coordinate Graph */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Kalibrasi Tangki Cadangan Air (V = a·t + c)
                </h2>
                <p className="text-sm text-slate-600">
                  Coba atur waktu <span className="math-expr font-semibold">t = 0</span> untuk membuktikan bahwa konstanta <span className="math-expr font-semibold text-emerald-700">c</span> tetap ada.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setRateA(2);
                  setConstantC(6);
                  setTimeT(3);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            {/* Dual Visual: Tank Gauge + Linear Graph */}
            <div className="grid gap-5 rounded-xl border border-slate-200 bg-slate-50 p-5 md:grid-cols-5">
              {/* Tank Gauge (2 cols) */}
              <div className="flex flex-col items-center justify-between md:col-span-2">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <Droplets className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  <span>Tangki (Maks 30 L)</span>
                </div>

                <div className="relative h-48 w-32 overflow-hidden rounded-xl border-2 border-slate-300 bg-white">
                  {/* Added Flow Volume */}
                  <div
                    className="absolute inset-x-0 bottom-0 bg-sky-200/80 transition-all duration-200"
                    style={{ height: `${tankPercent}%` }}
                  />
                  {/* Fixed Constant Base Level */}
                  {constantC > 0 && (
                    <div
                      className="absolute inset-x-0 bottom-0 border-t-2 border-dashed border-emerald-700 bg-emerald-200/75 transition-all duration-200"
                      style={{ height: `${constantPercent}%` }}
                    />
                  )}
                  <div className="relative z-10 flex h-full flex-col justify-between p-2 text-center">
                    <span className="math-expr rounded bg-white/85 px-1.5 py-0.5 text-xs font-bold text-slate-900">
                      Total: {totalVolume} L
                    </span>
                    {constantC > 0 && (
                      <span className="math-expr rounded bg-emerald-900/85 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                        Awal c = {constantC} L
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-2 text-center text-xs text-slate-600">
                  Hijau: volume awal tetap (<span className="math-expr font-semibold">c</span>)
                </p>
              </div>

              {/* SVG Coordinate Graph (3 cols) */}
              <div className="flex flex-col justify-between md:col-span-3">
                <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate-600">
                  <span>Grafik Volume (V) terhadap Waktu (t)</span>
                  <span className="math-expr text-emerald-700">Titik potong sumbu-V = {constantC}</span>
                </div>
                <svg
                  viewBox={`0 0 ${svgW} ${svgH}`}
                  className="w-full rounded-lg border border-slate-200 bg-white"
                  role="img"
                  aria-label="Grafik hubungan waktu dan volume tangki"
                >
                  {/* Grid lines */}
                  {[0, 10, 20, 30].map((v) => (
                    <g key={v}>
                      <line
                        x1={padL}
                        y1={mapY(v)}
                        x2={svgW - padR}
                        y2={mapY(v)}
                        stroke="#e2e8f0"
                        strokeDasharray={v === 0 ? undefined : '3 3'}
                      />
                      <text
                        x={padL - 6}
                        y={mapY(v) + 4}
                        textAnchor="end"
                        fontSize="10"
                        fill="#64748b"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {v}
                      </text>
                    </g>
                  ))}

                  {[0, 1, 2, 3, 4, 5, 6].map((t) => (
                    <g key={t}>
                      <line
                        x1={mapX(t)}
                        y1={padT}
                        x2={mapX(t)}
                        y2={svgH - padB}
                        stroke="#f1f5f9"
                      />
                      <text
                        x={mapX(t)}
                        y={svgH - 12}
                        textAnchor="middle"
                        fontSize="10"
                        fill="#64748b"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {t}j
                      </text>
                    </g>
                  ))}

                  {/* Axes */}
                  <line x1={padL} y1={padT} x2={padL} y2={svgH - padB} stroke="#94a3b8" strokeWidth="1.5" />
                  <line x1={padL} y1={yZero} x2={svgW - padR} y2={yZero} stroke="#94a3b8" strokeWidth="1.5" />

                  {/* Line V = a*t + c */}
                  <line
                    x1={xStart}
                    y1={yStart}
                    x2={xEnd}
                    y2={yEnd}
                    stroke="#0284c7"
                    strokeWidth="2.5"
                  />

                  {/* Constant c intercept marker at t=0 */}
                  <circle cx={xStart} cy={yStart} r="5.5" fill="#059669" stroke="#ffffff" strokeWidth="1.5" />
                  <text
                    x={xStart + 8}
                    y={yStart - 6}
                    fontSize="10.5"
                    fontWeight="600"
                    fill="#047857"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    c={constantC}
                  </text>

                  {/* Current point (t, V) */}
                  <circle cx={xCur} cy={yCur} r="5.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
                </svg>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                  <div>
                    <span className="text-xs text-slate-500">Persamaan: </span>
                    <span className="math-expr font-bold text-slate-900">
                      V = {rateA}t
                      <span className="text-emerald-700">{formatConst(constantC)}</span>
                    </span>
                  </div>
                  <div className="math-expr text-xs font-semibold text-sky-700">
                    Saat t = {timeT} → V = {totalVolume} L
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Constant Spotter */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">
                Latihan Cepat: Temukan Konstantanya
              </h3>
              <div className="flex gap-1.5">
                {CONSTANT_HUNTS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setHuntIdx(idx);
                      setPickedHuntPart(null);
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                      huntIdx === idx
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Contoh {idx + 1}
                  </button>
                ))}
              </div>
            </div>
            <p className="mb-3 text-sm text-slate-600">
              Konteks: <strong>{currentHunt.label}</strong>. Klik mana yang merupakan konstanta:
            </p>
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
              {currentHunt.parts.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPickedHuntPart(p)}
                  className={`math-expr min-h-[42px] rounded-lg border px-4 py-2 text-lg font-bold transition-colors ${
                    pickedHuntPart === p
                      ? p === currentHunt.constantPart
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                        : 'border-rose-500 bg-rose-50 text-rose-900'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-400'
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPickedHuntPart('Tidak tertulis (0)')}
                className={`min-h-[42px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  pickedHuntPart === 'Tidak tertulis (0)'
                    ? 'Tidak tertulis (0)' === currentHunt.constantPart
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                      : 'border-rose-500 bg-rose-50 text-rose-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-400'
                }`}
              >
                Tidak tertulis (0)
              </button>
            </div>
            {pickedHuntPart && (
              <div className="mt-3 flex items-start gap-2 rounded-lg bg-slate-100 px-3.5 py-2.5 text-sm text-slate-800">
                <CheckCircle2
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    pickedHuntPart === currentHunt.constantPart
                      ? 'text-emerald-600'
                      : 'text-amber-600'
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {pickedHuntPart === currentHunt.constantPart ? (
                    <>
                      <strong>Benar!</strong> {currentHunt.explanation}
                    </>
                  ) : (
                    'Belum tepat — cari bilangan yang tidak memiliki variabel di belakangnya.'
                  )}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right Zone: Control & Concept Deck */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-lg font-bold text-slate-900">Panel Kalibrasi Tangki</h2>

            <div className="space-y-5">
              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Konstanta c (Volume Cadangan Awal)</span>
                  <span className="math-expr font-bold text-emerald-700">c = {constantC} L</span>
                </div>
                <input
                  type="range"
                  min={-4}
                  max={12}
                  value={constantC}
                  onChange={(e) => setConstantC(Number(e.target.value))}
                  aria-label="Nilai konstanta c"
                  className="h-2 w-full cursor-pointer accent-emerald-600"
                />
                <div className="mt-1 flex justify-between math-expr text-[11px] text-slate-400">
                  <span>-4 (kurang)</span>
                  <span>0</span>
                  <span>12 L</span>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Koefisien a (Laju Pompa per Jam)</span>
                  <span className="math-expr font-bold text-amber-700">a = {rateA} L/jam</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={rateA}
                  onChange={(e) => setRateA(Number(e.target.value))}
                  aria-label="Laju pompa per jam"
                  className="h-2 w-full cursor-pointer accent-amber-600"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Variabel t (Lama Pompa Menyala)</span>
                  <span className="math-expr font-bold text-sky-700">t = {timeT} jam</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={6}
                  value={timeT}
                  onChange={(e) => setTimeT(Number(e.target.value))}
                  aria-label="Variabel waktu dalam jam"
                  className="h-2 w-full cursor-pointer accent-sky-600"
                />
                <div className="mt-1 flex justify-between math-expr text-[11px] text-slate-400">
                  <span>0 jam</span>
                  <span>3 jam</span>
                  <span>6 jam</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-base font-bold text-slate-900">Konsep Inti: Konstanta</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              <strong>Konstanta</strong> adalah suku dari suatu bentuk aljabar yang berupa bilangan
              tetap dan <strong>tidak memuat variabel</strong>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Saat pompa belum dinyalakan (<span className="math-expr font-semibold">t = 0</span>), bagian
              variabel bernilai nol (<span className="math-expr">{rateA}·0 = 0</span>), tetapi
              nilai konstanta <span className="math-expr font-bold text-emerald-700">c = {constantC}</span>{' '}
              tetap bertahan. Jika ekspresi memuat tanda kurang seperti{' '}
              <span className="math-expr font-semibold">3x - 5</span>, maka konstantanya adalah{' '}
              <span className="math-expr font-bold text-emerald-700">-5</span>.
            </p>
          </div>
        </div>
      </div>

      <QuizSection
        partTitle="3) Konstanta"
        questions={PART_QUIZZES.konstanta}
        isAlreadyCompleted={isCompleted}
        onComplete={onComplete}
        onBackHome={onBackHome}
        nextPartLabel="4) Suku"
        onNextPart={() => onGoToPart('suku')}
      />
    </div>
  );
}
