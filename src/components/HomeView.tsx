import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Cpu,
  RotateCcw,
} from 'lucide-react';
import { PartId } from '../types/algebra';
import { PARTS_META } from '../data/stemContent';

interface HomeViewProps {
  completedParts: Record<PartId, boolean>;
  onSelectPart: (part: PartId) => void;
  onResetProgress: () => void;
}

type InspectFocus = 'variabel' | 'koefisien' | 'konstanta' | 'suku';

const INSPECT_DETAILS: Record<
  InspectFocus,
  { title: string; detail: string; highlightText: string }
> = {
  variabel: {
    title: 'Variabel: x dan y',
    detail:
      'Huruf x mewakili jumlah bibit per baki, dan y mewakili daya tiap modul panel surya (nilainya dapat berubah).',
    highlightText: 'x, y',
  },
  koefisien: {
    title: 'Koefisien: 3 dan 2',
    detail:
      'Bilangan 3 mengalikan variabel x (3 baki), sedangkan 2 mengalikan variabel y (2 panel surya).',
    highlightText: '3 dan 2',
  },
  konstanta: {
    title: 'Konstanta: +5',
    detail:
      'Bilangan 5 berdiri sendiri tanpa variabel — mewakili 5 komponen cadangan tetap yang tidak berubah.',
    highlightText: '5',
  },
  suku: {
    title: 'Suku: 3x, +2y, dan +5',
    detail:
      'Tiga bagian yang dipisahkan oleh tanda operasi tambah (+). Karena memiliki 3 suku, bentuk ini disebut Trinomial.',
    highlightText: '3x · 2y · 5',
  },
};

export function HomeView({
  completedParts,
  onSelectPart,
  onResetProgress,
}: HomeViewProps) {
  const [inspectFocus, setInspectFocus] = useState<InspectFocus>('variabel');
  const [imgError, setImgError] = useState(false);

  const completedCount = PARTS_META.filter((p) => completedParts[p.id]).length;
  const allCompleted = completedCount === PARTS_META.length;
  const nextIncompletePart =
    PARTS_META.find((p) => !completedParts[p.id]) ?? PARTS_META[0];

  const activeInfo = INSPECT_DETAILS[inspectFocus];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Section: Driving STEM Problem */}
      <section className="grid gap-8 border-b border-slate-200 pb-10 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>Matematika SMP Kelas VII</span>
              <span aria-hidden="true">·</span>
              <span>Media Pembelajaran Interaktif STEM</span>
              <span aria-hidden="true">·</span>
              <span className="math-expr font-semibold text-slate-700">
                Progres {completedCount}/4
              </span>
            </div>

            <h1 className="max-w-xl text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Masalah STEM: Macam-macam unsur bentuk aljabar
            </h1>

            <p className="max-w-xl text-[15px] leading-relaxed text-slate-600">
              Tim siswa merancang kebun hidroponik otomatis berbasis tenaga surya yang
              membutuhkan <strong className="text-slate-900">3 baki bibit</strong> (masing-masing
              berisi <span className="math-expr font-semibold text-sky-700">x</span> bibit),{' '}
              <strong className="text-slate-900">2 panel surya</strong> (masing-masing{' '}
              <span className="math-expr font-semibold text-sky-700">y</span> watt), dan{' '}
              <strong className="text-slate-900">5 sensor cadangan</strong>. Model matematikanya
              ditulis sebagai{' '}
              <span className="math-expr font-bold text-slate-900">3x + 2y + 5</span>. Bagaimana
              cara mengidentifikasi keempat unsurnya?
            </p>
          </div>

          {/* Interactive Expression Anatomy Preview */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-500">
                Peta Unsur Ekspresi <span className="math-expr text-slate-800">3x + 2y + 5</span>
              </span>
              <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
                {(
                  [
                    { id: 'variabel', label: 'Variabel' },
                    { id: 'koefisien', label: 'Koefisien' },
                    { id: 'konstanta', label: 'Konstanta' },
                    { id: 'suku', label: 'Suku' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setInspectFocus(tab.id)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      inspectFocus === tab.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="math-expr my-3 flex flex-wrap items-center gap-1.5 text-2xl font-bold sm:text-3xl">
              <span
                className={
                  inspectFocus === 'koefisien'
                    ? 'rounded bg-amber-100 px-1.5 text-amber-800'
                    : inspectFocus === 'suku'
                    ? 'rounded bg-indigo-100 px-1.5 text-indigo-800'
                    : 'text-slate-900'
                }
              >
                3
              </span>
              <span
                className={
                  inspectFocus === 'variabel'
                    ? 'rounded bg-sky-100 px-1.5 text-sky-800'
                    : inspectFocus === 'suku'
                    ? 'rounded bg-indigo-100 px-1.5 text-indigo-800'
                    : 'text-slate-900'
                }
              >
                x
              </span>
              <span className="px-1 text-slate-400">+</span>
              <span
                className={
                  inspectFocus === 'koefisien'
                    ? 'rounded bg-amber-100 px-1.5 text-amber-800'
                    : inspectFocus === 'suku'
                    ? 'rounded bg-indigo-100 px-1.5 text-indigo-800'
                    : 'text-slate-900'
                }
              >
                2
              </span>
              <span
                className={
                  inspectFocus === 'variabel'
                    ? 'rounded bg-sky-100 px-1.5 text-sky-800'
                    : inspectFocus === 'suku'
                    ? 'rounded bg-indigo-100 px-1.5 text-indigo-800'
                    : 'text-slate-900'
                }
              >
                y
              </span>
              <span className="px-1 text-slate-400">+</span>
              <span
                className={
                  inspectFocus === 'konstanta'
                    ? 'rounded bg-emerald-100 px-1.5 text-emerald-800'
                    : inspectFocus === 'suku'
                    ? 'rounded bg-indigo-100 px-1.5 text-indigo-800'
                    : 'text-slate-900'
                }
              >
                5
              </span>
            </div>

            <p className="text-sm font-semibold text-slate-900">{activeInfo.title}</p>
            <p className="mt-0.5 text-sm text-slate-600">{activeInfo.detail}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectPart(nextIncompletePart.id)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap shrink-0"
            >
              {allCompleted
                ? 'Tinjau Ulang Bagian 1'
                : completedCount === 0
                ? 'Mulai Bagian 1: Variabel'
                : `Lanjut Bagian ${nextIncompletePart.order}: ${nextIncompletePart.shortTitle}`}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-xs text-slate-500">
              Pelajari 4 bagian berurutan untuk menuntaskan seluruh topik.
            </span>
          </div>
        </div>

        {/* Right Hero Column: STEM Hydroponic & Solar Workbench Illustration */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-6">
          {!imgError ? (
            <img
              src="/src/assets/images/hero_stem_hydroponics_1795917568032.jpg"
              alt="Diagram sistem kebun hidroponik dan sensor panel surya STEM SMP"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-64 w-full object-cover sm:h-80 lg:h-full"
            />
          ) : (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-slate-100 p-8 text-center">
              <Cpu className="h-10 w-10 text-sky-600" aria-hidden="true" />
              <p className="mt-3 font-display text-lg font-bold text-slate-900">
                Sistem Hidroponik & Sensor Surya STEM
              </p>
              <p className="mt-1 max-w-sm text-sm text-slate-600">
                Model aljabar: 3x + 2y + 5 memadukan baki bibit, panel surya, dan sensor cadangan.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Menu 4 Bagian Berurutan */}
      <section aria-labelledby="menu-bagian-heading" className="py-10">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="menu-bagian-heading" className="text-2xl font-bold text-slate-900">
              Menu 4 Bagian Berurutan
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              1) Variabel · 2) Koefisien · 3) Konstanta · 4) Suku — selesaikan simulasi dan uji
              pemahaman pada tiap bagian untuk memperoleh tanda centang.
            </p>
          </div>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex min-h-[38px] items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0 sm:self-auto"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Progres
            </button>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PARTS_META.map((part) => {
            const done = completedParts[part.id];
            return (
              <div
                key={part.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-5 transition-colors ${
                  done ? 'border-emerald-300' : 'border-slate-200 hover:border-sky-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium">
                    <span className="text-slate-500">Bagian {part.order}</span>
                    {done ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                        Selesai
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Circle className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                        Belum selesai
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-slate-900">{part.title}</h3>
                  <p className="mt-1 text-xs font-medium text-sky-700">{part.stemContext}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {part.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="math-expr mb-3 text-xs font-semibold text-slate-700">
                    Contoh: {part.keyExample}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectPart(part.id)}
                    className={`inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                      done
                        ? 'border border-emerald-600/30 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    {done ? 'Ulas Kembali' : `Buka Bagian ${part.order}`}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Penutup Standar / Rangkuman Akhir */}
      <section
        aria-labelledby="penutup-heading"
        className={`rounded-xl border p-6 sm:p-8 ${
          allCompleted
            ? 'border-emerald-300 bg-emerald-50/60'
            : 'border-slate-200 bg-white'
        }`}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <h2 id="penutup-heading" className="text-xl font-bold text-slate-900">
              {allCompleted
                ? 'Penutup: Selamat, Seluruh Unsur Bentuk Aljabar Telah Dikuasai!'
                : 'Penutup & Ringkasan Pembelajaran'}
            </h2>
            <p className="text-sm leading-relaxed text-slate-700">
              {allCompleted
                ? 'Keempat bagian (Variabel, Koefisien, Konstanta, dan Suku) telah selesai dipelajari dan ditandai centang. Kamu sekarang mampu memodelkan masalah STEM ke dalam bentuk aljabar dan mengidentifikasi setiap unsurnya dengan tepat.'
                : 'Selesaikan keempat bagian secara berurutan untuk menutup pembelajaran materi Unsur-unsur Bentuk Aljabar Kelas VII SMP.'}
            </p>
          </div>
          <div className="math-expr shrink-0 text-sm font-bold text-slate-800">
            Status: {completedCount} / 4 Bagian Selesai
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2.5 pr-4">Unsur</th>
                <th className="py-2.5 pr-4">Peran dalam Bentuk Aljabar</th>
                <th className="py-2.5 pr-4">Contoh pada 3x + 2y + 5</th>
                <th className="py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80">
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">1. Variabel</td>
                <td className="py-3 pr-4 text-slate-700">Huruf pengganti nilai yang berubah</td>
                <td className="math-expr py-3 pr-4 font-semibold text-sky-700">x, y</td>
                <td className="py-3">
                  {completedParts.variabel ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Selesai
                    </span>
                  ) : (
                    <span className="text-slate-500">Belum</span>
                  )}
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">2. Koefisien</td>
                <td className="py-3 pr-4 text-slate-700">Bilangan pengali di depan variabel</td>
                <td className="math-expr py-3 pr-4 font-semibold text-amber-700">3 (dari x), 2 (dari y)</td>
                <td className="py-3">
                  {completedParts.koefisien ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Selesai
                    </span>
                  ) : (
                    <span className="text-slate-500">Belum</span>
                  )}
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">3. Konstanta</td>
                <td className="py-3 pr-4 text-slate-700">Bilangan tetap tanpa variabel</td>
                <td className="math-expr py-3 pr-4 font-semibold text-emerald-700">5</td>
                <td className="py-3">
                  {completedParts.konstanta ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Selesai
                    </span>
                  ) : (
                    <span className="text-slate-500">Belum</span>
                  )}
                </td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-900">4. Suku</td>
                <td className="py-3 pr-4 text-slate-700">Bagian yang dipisah tanda + atau -</td>
                <td className="math-expr py-3 pr-4 font-semibold text-indigo-700">3x, +2y, +5 (3 suku)</td>
                <td className="py-3">
                  {completedParts.suku ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Selesai
                    </span>
                  ) : (
                    <span className="text-slate-500">Belum</span>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
