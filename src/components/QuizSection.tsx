import { useState } from 'react';
import { CheckCircle2, AlertCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { QuizQuestion } from '../types/algebra';

interface QuizSectionProps {
  partTitle: string;
  questions: QuizQuestion[];
  isAlreadyCompleted: boolean;
  onComplete: () => void;
  onBackHome: () => void;
  nextPartLabel?: string;
  onNextPart?: () => void;
}

export function QuizSection({
  partTitle,
  questions,
  isAlreadyCompleted,
  onComplete,
  onBackHome,
  nextPartLabel,
  onNextPart,
}: QuizSectionProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});

  const allCorrect = questions.every(
    (q) => checkedQuestions[q.id] && selectedAnswers[q.id] === q.correctIndex
  );

  const handleSelect = (questionId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    setCheckedQuestions((prev) => ({ ...prev, [questionId]: true }));

    // Check if all questions are now correct
    const nextSelected = { ...selectedAnswers, [questionId]: optionIndex };
    const nextChecked = { ...checkedQuestions, [questionId]: true };
    const nowAllCorrect = questions.every(
      (q) => nextChecked[q.id] && nextSelected[q.id] === q.correctIndex
    );
    if (nowAllCorrect) {
      onComplete();
    }
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setCheckedQuestions({});
  };

  const correctCount = questions.filter(
    (q) => checkedQuestions[q.id] && selectedAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <section
      aria-labelledby="quiz-heading"
      className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div className="mb-6 flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="quiz-heading" className="text-xl font-bold text-slate-900">
            Uji Pemahaman: {partTitle}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Jawab ketiga tantangan berikut dengan benar untuk menandai bagian ini selesai.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="math-expr text-sm font-semibold text-slate-700">
            Benar: {correctCount}/{questions.length}
          </span>
          {(Object.keys(selectedAnswers).length > 0 && !allCorrect) && (
            <button
              type="button"
              onClick={handleResetQuiz}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Ulangi
            </button>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {questions.map((q, qIdx) => {
          const picked = selectedAnswers[q.id];
          const isChecked = checkedQuestions[q.id];
          const isCorrect = isChecked && picked === q.correctIndex;

          return (
            <div
              key={q.id}
              className="border-b border-slate-100 pb-6 last:border-b-0 last:pb-0"
            >
              <div className="flex items-start gap-3">
                <span className="math-expr mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-700">
                  {qIdx + 1}
                </span>
                <div className="flex-1 space-y-3">
                  <p className="text-[15px] leading-relaxed font-medium text-slate-800">
                    {q.prompt}
                  </p>
                  {q.expression && (
                    <div className="math-expr inline-block rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-lg font-semibold text-slate-900">
                      {q.expression}
                    </div>
                  )}

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const isThisSelected = picked === optIdx;
                      let btnClasses =
                        'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/40';
                      if (isThisSelected && isChecked) {
                        btnClasses = isCorrect
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold'
                          : 'border-rose-600 bg-rose-50 text-rose-950 font-semibold';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelect(q.id, optIdx)}
                          className={`flex min-h-[44px] items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${btnClasses}`}
                        >
                          <span className="math-expr">{opt}</span>
                          {isThisSelected && isChecked && (
                            isCorrect ? (
                              <CheckCircle2
                                className="h-4 w-4 shrink-0 text-emerald-600"
                                aria-hidden="true"
                              />
                            ) : (
                              <AlertCircle
                                className="h-4 w-4 shrink-0 text-rose-600"
                                aria-hidden="true"
                              />
                            )
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isChecked && (
                    <div
                      role="status"
                      className={`flex items-start gap-2 rounded-lg px-3.5 py-2.5 text-sm ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900'
                          : 'bg-amber-50 text-amber-950'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                          aria-hidden="true"
                        />
                      )}
                      <div>
                        <span className="font-semibold">
                          {isCorrect ? 'Tepat! ' : 'Belum tepat — coba pilih jawaban lain. '}
                        </span>
                        {isCorrect && <span>{q.explanation}</span>}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {(allCorrect || isAlreadyCompleted) && (
        <div className="mt-6 flex flex-col gap-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-emerald-950">
                Bagian ini telah selesai!
              </p>
              <p className="text-sm text-emerald-800">
                Tanda centang sudah tercatat pada menu Beranda.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-emerald-700/30 bg-white px-4 py-2 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-100/50 whitespace-nowrap shrink-0"
            >
              Kembali ke Beranda
            </button>
            {nextPartLabel && onNextPart && (
              <button
                type="button"
                onClick={onNextPart}
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700 whitespace-nowrap shrink-0"
              >
                Lanjut: {nextPartLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
