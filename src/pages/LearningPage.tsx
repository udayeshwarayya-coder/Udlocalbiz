import { useState } from 'react';
import { BookOpen, CheckCircle2, Circle, Globe, HelpCircle } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { LEARNING_STEPS } from '../data/learningContent';

export function LearningPage() {
  const {
    learningProgress,
    setLearningLanguage,
    toggleChecklistItem,
    submitStepQuiz,
    toggleStepComplete,
  } = usePortal();

  const [activeStepNum, setActiveStepNum] = useState(1);
  const [draftAnswers, setDraftAnswers] = useState<Record<string, number>>({});

  const lang = learningProgress.language;
  const activeStep =
    LEARNING_STEPS.find((s) => s.stepNumber === activeStepNum) ?? LEARNING_STEPS[0];
  const stepState = learningProgress.steps[activeStep.stepNumber] ?? {
    completedChecklist: [],
    quizScore: null,
    quizAnswers: {},
    isCompleted: false,
  };

  const completedCount = LEARNING_STEPS.filter(
    (s) => learningProgress.steps[s.stepNumber]?.isCompleted
  ).length;
  const overallPercent = Math.round((completedCount / LEARNING_STEPS.length) * 100);

  const handleQuizSubmit = () => {
    const merged = { ...stepState.quizAnswers, ...draftAnswers };
    let correct = 0;
    for (const q of activeStep.quiz) {
      if (merged[q.id] === q.correctIndex) correct += 1;
    }
    const score = Math.round((correct / activeStep.quiz.length) * 100);
    submitStepQuiz(activeStep.stepNumber, merged, score);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-6 py-10 space-y-8">
      {/* Header & Language Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-blue-700 inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            {lang === 'en' ? 'Learning Centre · Bilingual Guide' : 'लर्निंग सेंटर · द्विभाषी मार्गदर्शिका'}
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 mt-1">
            {lang === 'en' ? 'Go Online in 5 Steps' : '5 चरणों में ऑनलाइन जाएँ'}
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {lang === 'en'
              ? 'Practical step-by-step lessons covering registration, catalog setup, platforms, UPI payments, and marketing.'
              : 'पंजीकरण, डिजिटल कैटलॉग, प्लेटफॉर्म चयन, यूपीआई भुगतान और मार्केटिंग पर आसान व्यावहारिक पाठ।'}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 shrink-0">
          <Globe className="w-4 h-4 text-slate-500" />
          <div className="inline-flex p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setLearningLanguage('en')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                lang === 'en' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLearningLanguage('hi')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                lang === 'hi' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>
      </div>

      {/* Overall Progress Bar */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-slate-900">
            {lang === 'en'
              ? `Your Progress: ${completedCount} of ${LEARNING_STEPS.length} steps completed`
              : `आपकी प्रगति: ${LEARNING_STEPS.length} में से ${completedCount} चरण पूरे`}
          </p>
          <p className="text-xs text-slate-600">
            {lang === 'en'
              ? 'Checklists and quiz scores are saved automatically in your browser.'
              : 'चेकलिस्ट और क्विज़ स्कोर आपके ब्राउज़र में स्वतः सहेजे जाते हैं।'}
          </p>
        </div>
        <div className="w-full sm:w-64 space-y-1.5">
          <div className="flex justify-between text-xs font-mono font-semibold text-blue-700">
            <span>{overallPercent}%</span>
            <span>{completedCount}/5</span>
          </div>
          <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Step Selector + Lesson Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Step Rail */}
        <aside className="lg:col-span-4 space-y-2">
          {LEARNING_STEPS.map((step) => {
            const st = learningProgress.steps[step.stepNumber];
            const isActive = step.stepNumber === activeStepNum;
            const done = st?.isCompleted ?? false;
            return (
              <button
                key={step.stepNumber}
                type="button"
                onClick={() => {
                  setActiveStepNum(step.stepNumber);
                  setDraftAnswers({});
                }}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-start gap-3 ${
                  isActive
                    ? 'bg-blue-50 border-blue-600'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p className="text-xs font-mono font-medium text-blue-700">
                    {lang === 'en' ? `Step ${step.stepNumber}` : `चरण ${step.stepNumber}`}
                  </p>
                  <p className="font-display text-sm font-semibold text-slate-900 mt-0.5">
                    {step.title[lang]}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                    {step.shortSubtitle[lang]}
                  </p>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Active Lesson */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-8">
          <div className="space-y-2 pb-6 border-b border-slate-200">
            <p className="text-xs font-mono font-semibold text-blue-700">
              {lang === 'en' ? `STEP ${activeStep.stepNumber} OF 5` : `चरण ${activeStep.stepNumber} / 5`}
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {activeStep.title[lang]} — {activeStep.shortSubtitle[lang]}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{activeStep.summary[lang]}</p>
          </div>

          {/* Explanation Sections */}
          <div className="space-y-6">
            {activeStep.sections.map((sec) => (
              <div key={sec.heading.en} className="space-y-2.5">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {sec.heading[lang]}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{sec.body[lang]}</p>
                <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                  {sec.points.map((pt) => (
                    <li key={pt.en}>{pt[lang]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Optional Comparison Table (e.g. Step 3 Platforms) */}
          {activeStep.comparisonTable && (
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-xs text-slate-700 border-b border-slate-200">
                  <tr>
                    {activeStep.comparisonTable.headers.map((h) => (
                      <th key={h.en} className="px-4 py-3 font-semibold">
                        {h[lang]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeStep.comparisonTable.rows.map((row, idx) => (
                    <tr key={idx}>
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`px-4 py-3 ${ci === 0 ? 'font-semibold text-slate-900' : 'text-slate-600'}`}
                        >
                          {cell[lang]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Checklist */}
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <h3 className="font-display text-base font-semibold text-slate-900">
              {lang === 'en' ? 'Action Checklist' : 'कार्य चेकलिस्ट'}
            </h3>
            <ul className="space-y-2.5">
              {activeStep.checklist.map((item) => {
                const checked = stepState.completedChecklist.includes(item.id);
                return (
                  <li key={item.id}>
                    <label className="flex items-start gap-3 cursor-pointer text-sm text-slate-800">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleChecklistItem(activeStep.stepNumber, item.id)}
                        className="mt-1 h-4 w-4 accent-blue-600 rounded"
                      />
                      <span className={checked ? 'line-through text-slate-500' : ''}>
                        {item.label[lang]}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Mini Quiz */}
          <div className="space-y-4 pt-2 border-t border-slate-200">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-slate-900 inline-flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-violet-700" />
                {lang === 'en' ? 'Quick Mini Quiz' : 'त्वरित मिनी क्विज़'}
              </h3>
              {stepState.quizScore !== null && (
                <span className="text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
                  {lang === 'en' ? `Score: ${stepState.quizScore}%` : `स्कोर: ${stepState.quizScore}%`}
                </span>
              )}
            </div>

            <div className="space-y-5">
              {activeStep.quiz.map((q, qi) => {
                const selected = draftAnswers[q.id] ?? stepState.quizAnswers[q.id];
                const answeredSaved = stepState.quizScore !== null;
                return (
                  <div key={q.id} className="p-4 rounded-xl border border-slate-200 space-y-3">
                    <p className="text-sm font-semibold text-slate-900">
                      {qi + 1}. {q.question[lang]}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((opt, oi) => {
                        const isPicked = selected === oi;
                        return (
                          <button
                            key={oi}
                            type="button"
                            onClick={() =>
                              setDraftAnswers((prev) => ({ ...prev, [q.id]: oi }))
                            }
                            className={`w-full text-left px-3.5 py-2 rounded-lg border text-sm transition-colors cursor-pointer ${
                              isPicked
                                ? 'border-blue-600 bg-blue-50 text-blue-900 font-medium'
                                : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {opt[lang]}
                          </button>
                        );
                      })}
                    </div>
                    {answeredSaved && (
                      <p
                        className={`text-xs leading-relaxed ${
                          stepState.quizAnswers[q.id] === q.correctIndex
                            ? 'text-emerald-700'
                            : 'text-amber-800'
                        }`}
                      >
                        {q.explanation[lang]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={handleQuizSubmit}
                className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Check Quiz Answers' : 'क्विज़ उत्तर जाँचें'}
              </button>

              <button
                type="button"
                onClick={() => toggleStepComplete(activeStep.stepNumber)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  stepState.isCompleted
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {stepState.isCompleted
                  ? lang === 'en'
                    ? 'Completed'
                    : 'पूर्ण हो गया'
                  : lang === 'en'
                    ? 'Mark Step Complete'
                    : 'चरण पूर्ण चिह्नित करें'}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
