import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle, ChevronRight, Trophy, Clock, Target } from 'lucide-react';
import { useCulturalEducation } from '../hooks/useCulturalEducation';
import { CulturalEducationModule, QuizQuestion } from '../types/culturalSensitivity';

export function CulturalEducationViewer() {
  const {
    availableModules,
    currentModule,
    currentProgress,
    startModule,
    submitQuiz,
    getModuleProgress
  } = useCulturalEducation();

  const [selectedModule, setSelectedModule] = useState<CulturalEducationModule | null>(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizResults, setQuizResults] = useState<{ passed: boolean; score: number } | null>(null);

  useEffect(() => {
    if (currentModule) {
      setSelectedModule(currentModule);
    }
  }, [currentModule]);

  const handleStartModule = async (module: CulturalEducationModule) => {
    await startModule(module.id);
    setSelectedModule(module);
    setCurrentLessonIndex(0);
    setShowQuiz(false);
    setQuizAnswers({});
    setQuizResults(null);
  };

  const handleNextLesson = () => {
    if (selectedModule && currentLessonIndex < selectedModule.content.lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
    } else {
      setShowQuiz(true);
    }
  };

  const handleSubmitQuiz = async () => {
    if (!selectedModule) return;

    const results = await submitQuiz(selectedModule.id, quizAnswers);
    setQuizResults(results);
  };

  const handleRetakeQuiz = () => {
    setQuizAnswers({});
    setQuizResults(null);
    setShowQuiz(true);
  };

  if (!selectedModule) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Cultural Education</h1>
          <p className="text-gray-600">
            Learn about cultural respect, appreciation, and sensitive engagement
          </p>
        </div>

        <div className="grid gap-6">
          {availableModules.map((module) => {
            const progress = getModuleProgress(module.id);
            const isCompleted = progress?.passed || false;

            return (
              <div
                key={module.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                          <BookOpen className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h2 className="text-xl font-bold text-gray-900">{module.title}</h2>
                          <div className="flex items-center gap-3 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {module.estimated_time} min
                            </span>
                            <span className="flex items-center gap-1">
                              <Target className="w-4 h-4" />
                              {module.content.lessons.length} lessons
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-4">{module.description}</p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {module.cultural_focus.map((focus, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                          >
                            {focus}
                          </span>
                        ))}
                      </div>

                      {isCompleted && (
                        <div className="flex items-center gap-2 text-green-600 font-semibold">
                          <CheckCircle className="w-5 h-5" />
                          <span>Completed - Score: {progress?.progress.score}%</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleStartModule(module)}
                      className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2 whitespace-nowrap"
                    >
                      {isCompleted ? 'Review' : 'Start'} <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {module.prerequisites.length > 0 && (
                    <div className="bg-blue-50 rounded-lg p-3">
                      <p className="text-sm text-blue-800">
                        <strong>Prerequisites:</strong> {module.prerequisites.join(', ')}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (quizResults) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div
            className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
              quizResults.passed ? 'bg-green-100' : 'bg-orange-100'
            }`}
          >
            {quizResults.passed ? (
              <Trophy className="w-10 h-10 text-green-600" />
            ) : (
              <Target className="w-10 h-10 text-orange-600" />
            )}
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {quizResults.passed ? 'Congratulations!' : 'Keep Learning'}
          </h2>

          <div className="text-5xl font-bold text-indigo-600 mb-2">{quizResults.score}%</div>

          <p className="text-gray-600 mb-8">
            {quizResults.passed
              ? `You passed! You've demonstrated strong understanding of ${selectedModule.title}.`
              : `You need ${selectedModule.minimum_passing_score}% to pass. Review the material and try again.`}
          </p>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => {
                setSelectedModule(null);
                setCurrentLessonIndex(0);
                setShowQuiz(false);
                setQuizAnswers({});
                setQuizResults(null);
              }}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400"
            >
              Back to Modules
            </button>
            {!quizResults.passed && (
              <button
                onClick={handleRetakeQuiz}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Retake Quiz
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (showQuiz) {
    const allAnswered = selectedModule.content.quiz.every((_, idx) => quizAnswers[idx] !== undefined);

    return (
      <div className="max-w-3xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
            <h1 className="text-2xl font-bold mb-2">Knowledge Assessment</h1>
            <p className="text-indigo-100">
              Answer all questions to complete {selectedModule.title}
            </p>
          </div>

          <div className="p-6 space-y-6">
            {selectedModule.content.quiz.map((question: QuizQuestion, qIdx: number) => (
              <div key={qIdx} className="border-b border-gray-200 pb-6 last:border-0">
                <div className="font-semibold text-gray-900 mb-4">
                  {qIdx + 1}. {question.question}
                </div>

                <div className="space-y-2">
                  {question.options.map((option: string, oIdx: number) => (
                    <label
                      key={oIdx}
                      className={`block p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        quizAnswers[qIdx] === oIdx
                          ? 'border-indigo-600 bg-indigo-50'
                          : 'border-gray-200 hover:border-indigo-300'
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
          </div>

          <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-between">
            <button
              onClick={() => setShowQuiz(false)}
              className="px-6 py-2 text-gray-700 hover:text-gray-900"
            >
              Back to Lessons
            </button>
            <button
              onClick={handleSubmitQuiz}
              disabled={!allAnswered}
              className={`px-8 py-3 rounded-lg font-semibold ${
                allAnswered
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Submit Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentLesson = selectedModule.content.lessons[currentLessonIndex];
  const isLastLesson = currentLessonIndex === selectedModule.content.lessons.length - 1;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold">{selectedModule.title}</h1>
            <button
              onClick={() => {
                setSelectedModule(null);
                setCurrentLessonIndex(0);
              }}
              className="text-indigo-100 hover:text-white"
            >
              × Close
            </button>
          </div>
          <div className="flex items-center gap-2 text-indigo-100">
            <div className="flex-1 bg-indigo-400 rounded-full h-2">
              <div
                className="bg-white rounded-full h-2 transition-all"
                style={{
                  width: `${((currentLessonIndex + 1) / selectedModule.content.lessons.length) * 100}%`
                }}
              />
            </div>
            <span className="text-sm whitespace-nowrap">
              {currentLessonIndex + 1} / {selectedModule.content.lessons.length}
            </span>
          </div>
        </div>

        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{currentLesson.title}</h2>

          <div className="prose prose-indigo max-w-none">
            <p className="text-gray-700 text-lg leading-relaxed mb-6">{currentLesson.content}</p>

            {currentLesson.examples && currentLesson.examples.length > 0 && (
              <div className="bg-blue-50 rounded-xl p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Examples</h3>
                <ul className="space-y-2">
                  {currentLesson.examples.map((example, idx) => (
                    <li key={idx} className="text-gray-700">
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {currentLesson.practical_tips && currentLesson.practical_tips.length > 0 && (
              <div className="bg-green-50 rounded-xl p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Practical Tips</h3>
                <ul className="space-y-2">
                  {currentLesson.practical_tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {currentLesson.best_practices && currentLesson.best_practices.length > 0 && (
              <div className="bg-purple-50 rounded-xl p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Best Practices</h3>
                <ul className="space-y-2">
                  {currentLesson.best_practices.map((practice, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 flex-shrink-0" />
                      <span>{practice}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {currentLesson.impact && (
              <div className="bg-indigo-50 rounded-xl p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Impact</h3>
                <p className="text-gray-700">{currentLesson.impact}</p>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-between">
          <button
            onClick={() => setCurrentLessonIndex(Math.max(0, currentLessonIndex - 1))}
            disabled={currentLessonIndex === 0}
            className={`px-6 py-2 ${
              currentLessonIndex === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:text-gray-900'
            }`}
          >
            Previous
          </button>
          <button
            onClick={handleNextLesson}
            className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold flex items-center gap-2"
          >
            {isLastLesson ? 'Take Quiz' : 'Next Lesson'} <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
