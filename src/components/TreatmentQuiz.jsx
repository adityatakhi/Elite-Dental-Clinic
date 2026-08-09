import React, { useState } from 'react';
import { QUIZ_QUESTIONS, DENTAL_SERVICES } from '../data/clinicData';
import { Sparkles, ArrowRight, RotateCcw, CheckCircle2, Calendar, HelpCircle, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function TreatmentQuiz({ onBookRecommendedService }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [recommendation, setRecommendation] = useState(null);

  const handleOptionSelect = (stepIndex, option) => {
    const updatedAnswers = { ...userAnswers, [stepIndex]: option };
    setUserAnswers(updatedAnswers);

    if (stepIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(stepIndex + 1);
    } else {
      // Calculate final recommendation
      const selectedGoalOption = updatedAnswers[0];
      const matchedService = DENTAL_SERVICES.find(s => s.id === selectedGoalOption.recId) || DENTAL_SERVICES[0];

      setRecommendation({
        service: matchedService,
        severity: updatedAnswers[1]?.severity || 'none',
        urgency: updatedAnswers[2]?.urgency || 'flexible'
      });

      // Trigger celebratory confetti effect
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch (err) {
        // Fallback gracefully if confetti fails
      }
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setUserAnswers({});
    setRecommendation(null);
  };

  return (
    <section id="quiz" className="section-padding section-divider bg-[var(--bg-primary)] relative">
      <div className="container max-w-4xl">
        
        {/* Section Title */}
        <div className="text-center mb-12">
          <div className="badge badge-teal mb-4">
            <HelpCircle size={14} /> Interactive Dental Assessment
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--text-primary)] font-heading mb-3">
            Find Your Ideal <span className="gradient-text">Treatment Plan</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-base">
            Answer 3 quick questions to receive a tailored clinical treatment recommendation and duration estimate.
          </p>
        </div>

        {/* Quiz Container Card */}
        <div className="glass-panel p-6 md:p-10 relative overflow-hidden border border-[var(--border-glass)]">
          
          {!recommendation ? (
            <div>
              {/* Progress Indicator */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                  Question {currentStep + 1} of {QUIZ_QUESTIONS.length}
                </span>
                <div className="flex items-center gap-1.5">
                  {QUIZ_QUESTIONS.map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 rounded-full transition-all duration-300 ${i === currentStep ? 'w-8 bg-[var(--accent-primary)]' : i < currentStep ? 'w-2 bg-[var(--accent-primary)]/50' : 'w-2 bg-[var(--border-color)]'}`}
                    ></div>
                  ))}
                </div>
              </div>

              {/* Question Headline */}
              <h3 className="text-xl md:text-2xl font-bold text-[var(--text-primary)] font-heading mb-6">
                {QUIZ_QUESTIONS[currentStep].question}
              </h3>

              {/* Options Grid */}
              <div className="grid grid-cols-1 gap-3">
                {QUIZ_QUESTIONS[currentStep].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(currentStep, opt)}
                    className="w-full text-left p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] hover:border-[var(--accent-primary)] hover:bg-[var(--accent-light)] transition-all flex items-center justify-between group"
                  >
                    <span className="text-sm md:text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                      {opt.label}
                    </span>
                    <ArrowRight size={18} className="text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Recommendation Result View */
            <div className="animate-fade-in text-center py-4">
              <div className="w-16 h-16 rounded-full bg-[var(--accent-light)] text-[var(--accent-primary)] flex items-center justify-center mx-auto mb-4">
                <Sparkles size={32} />
              </div>

              <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)] mb-1">
                Personalized Assessment Complete
              </div>

              <h3 className="text-2xl md:text-3xl font-extrabold text-[var(--text-primary)] font-heading mb-3">
                Recommended Procedure: <span className="gradient-text">{recommendation.service.title}</span>
              </h3>

              <p className="text-[var(--text-secondary)] text-sm md:text-base max-w-xl mx-auto mb-6">
                {recommendation.service.description}
              </p>

              {/* Urgency Alert if applicable */}
              {recommendation.severity === 'high' && (
                <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs sm:text-sm font-semibold flex items-center gap-2 max-w-lg mx-auto">
                  <AlertCircle size={18} className="shrink-0" />
                  <span>High Sensitivity/Pain Detected: We recommend scheduling an emergency consultation today.</span>
                </div>
              )}

              {/* Key Details pill grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg mx-auto mb-8">
                <div className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                  <div className="text-[11px] text-[var(--text-muted)] uppercase font-semibold">Category</div>
                  <div className="text-xs font-bold text-[var(--text-primary)] mt-0.5">{recommendation.service.category}</div>
                </div>

                <div className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                  <div className="text-[11px] text-[var(--text-muted)] uppercase font-semibold">Est. Duration</div>
                  <div className="text-xs font-bold text-[var(--text-primary)] mt-0.5">{recommendation.service.duration}</div>
                </div>

                <div className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] col-span-2 sm:col-span-1">
                  <div className="text-[11px] text-[var(--text-muted)] uppercase font-semibold">Technique</div>
                  <div className="text-xs font-bold text-[var(--accent-primary)] mt-0.5">100% Pain-Managed</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => onBookRecommendedService(recommendation.service.title)}
                  className="btn-primary text-base py-3 px-6"
                >
                  <Calendar size={18} /> Book {recommendation.service.title} Now
                </button>

                <button onClick={resetQuiz} className="btn-secondary text-sm py-3 px-5">
                  <RotateCcw size={16} /> Retake Assessment
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
