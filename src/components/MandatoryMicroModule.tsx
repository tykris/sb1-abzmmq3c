import React, { useState } from 'react';
import { BookOpen, CheckCircle, XCircle, Clock, AlertTriangle } from 'lucide-react';

interface MicroModuleLesson {
  title: string;
  key_points: string[];
  do: string[];
  dont: string[];
}

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface MicroModule {
  id: string;
  module_id: string;
  title: string;
  cultural_element: string;
  estimated_time: number;
  lesson_content: {
    lesson: MicroModuleLesson;
  };
  quiz_questions: QuizQuestion[];
  required_score: number;
}

interface MandatoryMicroModuleProps {
  module: MicroModule;
  onComplete: (passed: boolean, score: number) => void;
  onCancel?: () => void;
}

export function MandatoryMicroModule({ module, onComplete, onCancel }: MandatoryMicroModuleProps) {
  const [currentStep, setCurrentStep] = useState<'intro' | 'lesson' | 'quiz' | 'results'>('intro');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizResults, setQuizResults] = useState<{ passed: boolean; score: number; correctAnswers: number } | null>(null);

  const handleStartLesson = () => {
    setCurrentStep('lesson');
  };

  const handleStartQuiz = () => {
    setCurrentStep('quiz');
    setQuizAnswers({});
  };

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    module.quiz_questions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correct) {
        correctCount++;
      }
    });

    const score = Math.round((correctCount / module.quiz_questions.length) * 100);
    const passed = score >= module.required_score;

    setQuizResults({
      passed,
      score,
      correctAnswers: correctCount
    });
    setCurrentStep('results');
  };

  const handleRetry = () => {
    setCurrentStep('lesson');
    setQuizAnswers({});
    setQuizResults(null);
  };

  const handleFinish = () => {
    if (quizResults) {
      onComplete(quizResults.passed, quizResults.score);
    }
  };

  const allQuestionsAnswered = module.quiz_questions.every((_, idx) => quizAnswers[idx] !== undefined);

  if (currentStep === 'intro') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 p-8 text-white">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="w-10 h-10" />
              <h2 className="text-3xl font-bold">Quick Cultural Education Required</h2>
            </div>
            <p className="text-orange-100 text-lg">
              Your content features {module.cultural_element}. Complete this brief lesson before publishing.
            </p>
          </div>

          <div className="p-8 space-y-6">
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <BookOpen className="w-8 h-8 text-blue-600 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{module.title}</h3>
                  <p className="text-gray-700 mb-4">
                    A quick lesson to help you engage respectfully with this cultural element.
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      ~{Math.ceil(module.estimated_time / 60)} minutes
                    </span>
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      {module.quiz_questions.length} quick questions
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-yellow-900 mb-1">Why is this required?</p>
                  <p className="text-yellow-800">
                    Cultural respect isn't just about good intentions - it requires understanding. This brief lesson ensures you have the context needed to engage respectfully and avoid harm.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              {onCancel && (
                <button
                  onClick={onCancel}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel & Go Back
                </button>
              )}
              <button
                onClick={handleStartLesson}
                className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-red-600"
              >
                Start Lesson →
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 'lesson') {
    const lesson = module.lesson_content.lesson;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <div className="max-w-3xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white sticky top-0">
            <h2 className="text-2xl font-bold mb-1">{lesson.title}</h2>
            <p className="text-indigo-100">Understanding {module.cultural_element}</p>
          </div>

          <div className="p-8 space-y-6">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">Key Points to Understand:</h3>
              <ul className="space-y-2">
                {lesson.key_points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <h3 className="font-bold text-green-900">DO:</h3>
                </div>
                <ul className="space-y-2">
                  {lesson.do.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-green-800">
                      <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <XCircle className="w-6 h-6 text-red-600" />
                  <h3 className="font-bold text-red-900">DON'T:</h3>
                </div>
                <ul className="space-y-2">
                  {lesson.dont.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-red-800">
                      <div className="w-1.5 h-1.5 bg-red-600 rounded-full mt-1.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-indigo-50 border-2 border-indigo-200 rounded-xl p-5">
              <p className="text-indigo-900 text-center font-medium">
                Ready to test your understanding? You'll need {module.required_score}% to pass.
              </p>
            </div>

            <button
              onClick={handleStartQuiz}
              className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-bold text-lg hover:from-indigo-700 hover:to-purple-700"
            >
              Take Quick Quiz →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 'quiz') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <div className="max-w-3xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white sticky top-0">
            <h2 className="text-2xl font-bold mb-1">Quick Knowledge Check</h2>
            <p className="text-purple-100">
              {module.quiz_questions.length} questions · {module.required_score}% needed to pass
            </p>
          </div>

          <div className="p-8 space-y-6">
            {module.quiz_questions.map((question, qIdx) => (
              <div key={qIdx} className="border-2 border-gray-200 rounded-xl p-6">
                <div className="font-bold text-gray-900 text-lg mb-4">
                  {qIdx + 1}. {question.question}
                </div>

                <div className="space-y-3">
                  {question.options.map((option, oIdx) => (
                    <label
                      key={oIdx}
                      className={`block p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        quizAnswers[qIdx] === oIdx
                          ? 'border-purple-600 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${qIdx}`}
                        checked={quizAnswers[qIdx] === oIdx}
                        onChange={() =>
                          setQuizAnswers({ ...quizAnswers, [qIdx]: oIdx })
                        }
                        className="sr-only"
                      />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex gap-3">
              <button
                onClick={handleStartLesson}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                ← Review Lesson
              </button>
              <button
                onClick={handleSubmitQuiz}
                disabled={!allQuestionsAnswered}
                className={`flex-1 py-3 rounded-lg font-semibold ${
                  allQuestionsAnswered
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Submit Answers
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === 'results' && quizResults) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className={`p-8 text-white ${
            quizResults.passed
              ? 'bg-gradient-to-r from-green-500 to-emerald-600'
              : 'bg-gradient-to-r from-orange-500 to-red-500'
          }`}>
            <div className="text-center">
              {quizResults.passed ? (
                <CheckCircle className="w-20 h-20 mx-auto mb-4" />
              ) : (
                <AlertTriangle className="w-20 h-20 mx-auto mb-4" />
              )}
              <h2 className="text-3xl font-bold mb-2">
                {quizResults.passed ? 'Great Work!' : 'Not Quite Yet'}
              </h2>
              <div className="text-5xl font-bold mb-2">{quizResults.score}%</div>
              <p className="text-lg opacity-90">
                {quizResults.correctAnswers} of {module.quiz_questions.length} correct
              </p>
            </div>
          </div>

          <div className="p-8 space-y-6">
            {quizResults.passed ? (
              <>
                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 text-center">
                  <p className="text-green-900 font-medium text-lg mb-2">
                    You've demonstrated understanding of {module.cultural_element}!
                  </p>
                  <p className="text-green-700">
                    You can now publish your content with confidence that you're engaging respectfully.
                  </p>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-4">
                  <p className="text-sm text-blue-900">
                    <strong>Remember:</strong> Cultural respect is an ongoing journey. Continue learning from cultural sources and community feedback.
                  </p>
                </div>

                <button
                  onClick={handleFinish}
                  className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-bold text-lg hover:from-green-600 hover:to-emerald-700"
                >
                  Continue to Publish →
                </button>
              </>
            ) : (
              <>
                <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-6">
                  <p className="text-orange-900 font-medium mb-3">
                    You need {module.required_score}% to pass. Let's review the lesson and try again.
                  </p>
                  <p className="text-sm text-orange-800">
                    Cultural understanding isn't about memorizing facts - it's about developing respect and awareness. Take your time with the lesson.
                  </p>
                </div>

                <div className="flex gap-3">
                  {onCancel && (
                    <button
                      onClick={onCancel}
                      className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  )}
                  <button
                    onClick={handleRetry}
                    className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-red-600"
                  >
                    Review Lesson & Retry
                    </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
