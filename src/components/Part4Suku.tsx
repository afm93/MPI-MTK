import { useState } from 'react';
import { Layers, CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';
import { PARTS_META, PART_QUIZZES } from '../data/stemContent';
import { SectionHeader } from './SectionHeader';
import { QuizSection } from './QuizSection';

interface Part4SukuProps {
  isCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
}

type CategoryKey = 'x' | 'y' | 'const';

interface TermToken {
  id: string;
  label: string;
  coeff: number;
  category: CategoryKey;
}

interface PresetScenario {
  id: string;
  title: string;
  expression: string;
  tokens: TermToken[];
}

const SCENARIOS: PresetScenario[] = [
  {
    id: 's1',
    title: 'Material Rangka Jembatan Mini',
    expression: '4x + 3y - 2x + 5 - y',
    tokens: [
      { id: 's1-1', label: '4x', coeff: 4, category: 'x' },
      { id: 's1-2', label: '+3y', coeff: 3, category: 'y' },
      { id: 's1-3', label: '-2x', coeff: -2, category: 'x' },
      { id: 's1-4', label: '+5', coeff: 5, category: 'const' },
      { id: 's1-5', label: '-y', coeff: -1, category: 'y' },
    ],
  },
  {
    id: 's2',
    title: 'Komponen Panel & Baterai',
    expression: '5x - x + 2y + 8 - 3',
    tokens: [
      { id: 's2-1', label: '5x', coeff: 5, category: 'x' },
      { id: 's2-2', label: '-x', coeff: -1, category: 'x' },
      { id: 's2-3', label: '+2y', coeff: 2, category: 'y' },
      { id: 's2-4', label: '+8', coeff: 8, category: 'const' },
      { id: 's2-5', label: '-3', coeff: -3, category: 'const' },
    ],
  },
];

const BIN_DEFINITIONS: { key: CategoryKey; title: string; subtitle: string }[] = [
  { key: 'x', title: 'Suku Sejenis: Variabel x', subtitle: 'Memuat huruf x pangkat 1' },
  { key: 'y', title: 'Suku Sejenis: Variabel y', subtitle: 'Memuat huruf y pangkat 1' },
  { key: 'const', title: 'Suku Konstanta', subtitle: 'Bilangan tetap tanpa variabel' },
];

export function Part4Suku({
  isCompleted,
  onComplete,
  onBackHome,
}: Part4SukuProps) {
  const meta = PARTS_META[3];
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [selectedTokenId, setSelectedTokenId] = useState<string | null>(null);
  const [assignments, setAssignments] = useState<Record<string, CategoryKey>>({});
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  const scenario = SCENARIOS[scenarioIdx];

  const handleSelectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setSelectedTokenId(null);
    setAssignments({});
    setFeedbackMsg(null);
  };

  const handleAssignToBin = (binKey: CategoryKey) => {
    if (!selectedTokenId) return;
    const token = scenario.tokens.find((t) => t.id === selectedTokenId);
    if (!token) return;

    if (token.category === binKey) {
      setAssignments((prev) => ({ ...prev, [token.id]: binKey }));
      setSelectedTokenId(null);
      setFeedbackMsg({
        type: 'ok',
        text: `Tepat! Suku ${token.label} masuk ke kelompok yang sejenis.`,
      });
    } else {
      setFeedbackMsg({
        type: 'err',
        text: `Kurang tepat: perhatikan huruf variabel pada ${token.label} sebelum memilih kelompok.`,
      });
    }
  };

  const handleResetSorter = () => {
    setSelectedTokenId(null);
    setAssignments({});
    setFeedbackMsg(null);
  };

  const allSorted = scenario.tokens.every((t) => assignments[t.id] === t.category);

  // Compute simplified expression
  const sumByCategory = (cat: CategoryKey) =>
    scenario.tokens
      .filter((t) => t.category === cat)
      .reduce((acc, item) => acc + item.coeff, 0);

  const sumX = sumByCategory('x');
  const sumY = sumByCategory('y');
  const sumConst = sumByCategory('const');

  const simplifiedParts: string[] = [];
  if (sumX !== 0) {
    simplifiedParts.push(sumX === 1 ? 'x' : sumX === -1 ? '-x' : `${sumX}x`);
  }
  if (sumY !== 0) {
    const absY = Math.abs(sumY);
    const yStr = absY === 1 ? 'y' : `${absY}y`;
    simplifiedParts.push(
      simplifiedParts.length === 0 ? (sumY < 0 ? `-${yStr}` : yStr) : sumY > 0 ? `+ ${yStr}` : `- ${yStr}`
    );
  }
  if (sumConst !== 0) {
    simplifiedParts.push(
      simplifiedParts.length === 0
        ? `${sumConst}`
        : sumConst > 0
        ? `+ ${sumConst}`
        : `- ${Math.abs(sumConst)}`
    );
  }
  const simplifiedText = simplifiedParts.join(' ') || '0';
  const simplifiedCount = [sumX !== 0, sumY !== 0, sumConst !== 0].filter(Boolean).length;
  const polyName =
    simplifiedCount === 1
      ? 'Monomial (Suku Satu)'
      : simplifiedCount === 2
      ? 'Binomial (Suku Dua)'
      : simplifiedCount === 3
      ? 'Trinomial (Suku Tiga)'
      : 'Polinomial';

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <SectionHeader
        partId="suku"
        order={meta.order}
        title={meta.title}
        stemContext={meta.stemContext}
        isCompleted={isCompleted}
        onBackHome={onBackHome}
      />

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Zone: Interactive Sorter Lab */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Lab Pemilah Suku & Penyederhanaan
              </h2>
              <p className="text-sm text-slate-600">
                Klik satu kartu suku di bawah, lalu klik wadah suku sejenis yang cocok untuk menyederhanakannya.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetSorter}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          {/* Scenario switcher */}
          <div className="mb-4 flex flex-wrap gap-2">
            {SCENARIOS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectScenario(idx)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  scenarioIdx === idx
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Proyek {idx + 1}: {s.title}
              </button>
            ))}
          </div>

          {/* Unsorted Expression Tokens */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600">
                Ekspresi Awal ({scenario.tokens.length} suku):
              </span>
              <span className="math-expr text-base font-bold text-slate-900">
                {scenario.expression}
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {scenario.tokens.map((tok) => {
                const isDone = Boolean(assignments[tok.id]);
                const isSelected = selectedTokenId === tok.id;
                return (
                  <button
                    key={tok.id}
                    type="button"
                    disabled={isDone}
                    onClick={() => setSelectedTokenId(tok.id)}
                    className={`math-expr min-h-[44px] rounded-lg border px-4 py-2 text-lg font-bold transition-colors ${
                      isDone
                        ? 'cursor-default border-emerald-200 bg-emerald-50 text-emerald-700 opacity-65'
                        : isSelected
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-slate-300 bg-white text-slate-900 hover:border-indigo-400'
                    }`}
                  >
                    {tok.label}
                  </button>
                );
              })}
            </div>

            {feedbackMsg && (
              <div
                role="status"
                className={`mt-4 flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm ${
                  feedbackMsg.type === 'ok'
                    ? 'bg-emerald-50 text-emerald-900'
                    : 'bg-amber-50 text-amber-950'
                }`}
              >
                {feedbackMsg.type === 'ok' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                )}
                <span>{feedbackMsg.text}</span>
              </div>
            )}

            {/* Sorting Bins */}
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {BIN_DEFINITIONS.map((bin) => {
                const placedTokens = scenario.tokens.filter((t) => assignments[t.id] === bin.key);
                return (
                  <button
                    key={bin.key}
                    type="button"
                    onClick={() => handleAssignToBin(bin.key)}
                    className={`flex min-h-[126px] flex-col items-start justify-between rounded-xl border p-3.5 text-left transition-colors ${
                      selectedTokenId
                        ? 'border-indigo-300 bg-white hover:border-indigo-600 hover:bg-indigo-50/40'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-900">{bin.title}</p>
                      <p className="text-[11px] text-slate-500">{bin.subtitle}</p>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {placedTokens.length === 0 ? (
                        <span className="text-xs italic text-slate-400">
                          {selectedTokenId ? 'Klik untuk taruh di sini' : 'Kosong'}
                        </span>
                      ) : (
                        placedTokens.map((pt) => (
                          <span
                            key={pt.id}
                            className="math-expr rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-sm font-bold text-indigo-900"
                          >
                            {pt.label}
                          </span>
                        ))
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Simplification Result */}
            <div className="mt-5 border-t border-slate-200 pt-4">
              {allSorted ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                  <div>
                    <p className="text-xs font-semibold text-emerald-800">
                      Bentuk Sederhana Hasil Penggabungan Suku Sejenis:
                    </p>
                    <p className="math-expr mt-1 text-2xl font-bold text-emerald-950">
                      {simplifiedText}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-emerald-800">Klasifikasi Akhir:</p>
                    <p className="text-sm font-bold text-emerald-950">{polyName}</p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-600">
                  Selesaikan pengelompokan semua {scenario.tokens.length} kartu suku di atas untuk
                  melihat hasil penyederhanaan otomatis.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Zone: Concept Reference */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-3 flex items-center gap-2">
              <Layers className="h-5 w-5 text-indigo-600" aria-hidden="true" />
              <h2 className="text-lg font-bold text-slate-900">Mengenal Suku Aljabar</h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-700">
              <strong>Suku</strong> adalah bagian dari bentuk aljabar yang dipisahkan oleh tanda
              operasi tambah (<span className="math-expr font-bold">+</span>) atau kurang (
              <span className="math-expr font-bold">-</span>).
            </p>

            <div className="mt-4 divide-y divide-slate-100 border-t border-slate-100 text-sm">
              <div className="py-2.5">
                <span className="font-semibold text-slate-900">Suku Satu (Monomial):</span>{' '}
                <span className="math-expr text-slate-700">4x</span> atau{' '}
                <span className="math-expr text-slate-700">-7y</span>
              </div>
              <div className="py-2.5">
                <span className="font-semibold text-slate-900">Suku Dua (Binomial):</span>{' '}
                <span className="math-expr text-slate-700">3x + 5</span>
              </div>
              <div className="py-2.5">
                <span className="font-semibold text-slate-900">Suku Tiga (Trinomial):</span>{' '}
                <span className="math-expr text-slate-700">2x + 3y - 8</span>
              </div>
              <div className="py-2.5">
                <span className="font-semibold text-slate-900">Suku Banyak (Polinomial):</span>{' '}
                Memiliki lebih dari 3 suku.
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-base font-bold text-slate-900">Suku Sejenis vs Tak Sejenis</h3>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
              <li>
                <strong>Suku Sejenis:</strong> memiliki variabel dan pangkat variabel yang sama.
                Contoh: <span className="math-expr font-semibold text-indigo-700">4x</span> dan{' '}
                <span className="math-expr font-semibold text-indigo-700">-2x</span> dapat dijumlah/dikurang menjadi{' '}
                <span className="math-expr font-semibold">2x</span>.
              </li>
              <li>
                <strong>Suku Tak Sejenis:</strong> variabel atau pangkatnya berbeda. Contoh:{' '}
                <span className="math-expr font-semibold">4x</span> dan{' '}
                <span className="math-expr font-semibold">3y</span> tidak bisa digabung menjadi{' '}
                <span className="math-expr">7xy</span>!
              </li>
            </ul>
          </div>
        </div>
      </div>

      <QuizSection
        partTitle="4) Suku"
        questions={PART_QUIZZES.suku}
        isAlreadyCompleted={isCompleted}
        onComplete={onComplete}
        onBackHome={onBackHome}
      />
    </div>
  );
}
