import React, { useState } from 'react';
import { BookOpen, CheckCircle, Star, Clock, Award, X, ArrowRight, Lightbulb } from 'lucide-react';
import { CulturalEducationModule } from '../types/culturalSensitivity';

interface CulturalEducationModuleProps {
  module: CulturalEducationModule;
  isOpen: boolean;
  onClose: () => void;
  onComplete: (moduleId: string, results: any) => void;
}

export const CulturalEducationModuleComponent: React.FC<CulturalEducationModuleProps> = ({
  module,
  isOpen,
  onClose,
  onComplete
}) => {
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [lessonProgress, setLessonProgress] = useState<Record<string, boolean>>({});
  const [showAssessment, setShowAssessment] = useState(false);
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<string, string>>({});

  const currentLesson = module.lessons[currentLessonIndex];
  const isLastLesson = currentLessonIndex === module.lessons.length - 1;
  const allLessonsCompleted = module.lessons.every(lesson => lessonProgress[lesson.lessonId]);

  const handleLessonComplete = () => {
    setLessonProgress(prev => ({ ...prev, [currentLesson.lessonId]: true }));
    
    if (isLastLesson) {
      setShowAssessment(true);
    } else {
      setCurrentLessonIndex(prev => prev + 1);
    }
  };

  const handleAssessmentSubmit = () => {
    const score = calculateAssessmentScore();
    const results = {
      moduleId: module.moduleId,
      score,
      answers: assessmentAnswers,
      completedAt: new Date()
    };
    
    onComplete(module.moduleId, results);
  };

  const calculateAssessmentScore = () => {
    if (module.assessments.length === 0) return 100;
    
    const assessment = module.assessments[0];
    let correctAnswers = 0;
    
    assessment.questions.forEach(question => {
      if (assessmentAnswers[question.questionId] === question.correctAnswer) {
        correctAnswers++;
      }
    });
    
    return Math.round((correctAnswers / assessment.questions.length) * 100);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{module.title}</h2>
              <p className="text-gray-600">{module.description}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              {showAssessment ? 'Assessment' : `Lesson ${currentLessonIndex + 1} of ${module.lessons.length}`}
            </span>
            <span className="text-sm text-gray-600">
              {Math.round(((currentLessonIndex + 1) / module.lessons.length) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentLessonIndex + 1) / module.lessons.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {!showAssessment ? (
            /* Lesson Content */
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{currentLesson.title}</h3>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{currentLesson.duration} minutes</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Globe className="w-4 h-4" />
                    <span>{module.culturalFocus}</span>
                  </div>
                </div>
              </div>

              <div className="prose max-w-none">
                <p className="text-lg text-gray-700 leading-relaxed">{currentLesson.content}</p>
              </div>

              {/* Cultural Context */}
              <div className="bg-blue-50 rounded-xl p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <Globe className="w-5 h-5 text-blue-600" />
                  <h4 className="font-bold text-blue-900">Cultural Context</h4>
                </div>
                <p className="text-blue-800">{currentLesson.culturalContext}</p>
              </div>

              {/* Key Takeaways */}
              <div className="bg-green-50 rounded-xl p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <Lightbulb className="w-5 h-5 text-green-600" />
                  <h4 className="font-bold text-green-900">Key Takeaways</h4>
                </div>
                <ul className="space-y-2">
                  {currentLesson.keyTakeaways.map((takeaway, index) => (
                    <li key={index} className="flex items-start space-x-2 text-green-800">
                      <CheckCircle className="w-4 h-4 mt-0.5" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Respectful Practices vs Common Mistakes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-green-50 rounded-xl p-6">
                  <h4 className="font-bold text-green-900 mb-3">✓ Respectful Practices</h4>
                  <ul className="space-y-2">
                    {currentLesson.respectfulPractices.map((practice, index) => (
                      <li key={index} className="text-sm text-green-800">• {practice}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-red-50 rounded-xl p-6">
                  <h4 className="font-bold text-red-900 mb-3">⚠ Common Mistakes</h4>
                  <ul className="space-y-2">
                    {currentLesson.commonMistakes.map((mistake, index) => (
                      <li key={index} className="text-sm text-red-800">• {mistake}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            /* Assessment */
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Cultural Understanding Assessment</h3>
                <p className="text-gray-600">Test your knowledge to earn your cultural appreciation badge</p>
              </div>

              {module.assessments.length > 0 && (
                <div className="space-y-6">
                  {module.assessments[0].questions.map((question, index) => (
                    <div key={question.questionId} className="bg-gray-50 rounded-xl p-6">
                      <h4 className="font-bold text-gray-900 mb-4">
                        {index + 1}. {question.question}
                      </h4>
                      
                      <div className="space-y-3">
                        {question.options?.map((option) => (
                          <button
                            key={option}
                            onClick={() => setAssessmentAnswers(prev => ({ 
                              ...prev, 
                              [question.questionId]: option 
                            }))}
                            className={`w-full p-4 rounded-lg border-2 text-left transition-colors ${
                              assessmentAnswers[question.questionId] === option
                                ? 'border-purple-500 bg-purple-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>

                      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                        <div className="text-sm font-medium text-blue-900">Cultural Context:</div>
                        <div className="text-sm text-blue-800">{question.culturalContext}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center p-6 border-t border-gray-200">
          <div className="flex items-center space-x-4">
            {!showAssessment && currentLessonIndex > 0 && (
              <button
                onClick={() => setCurrentLessonIndex(prev => prev - 1)}
                className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                Previous Lesson
              </button>
            )}
          </div>
          
          <div className="flex items-center space-x-3">
            {showAssessment ? (
              <button
                onClick={handleAssessmentSubmit}
                disabled={Object.keys(assessmentAnswers).length < (module.assessments[0]?.questions.length || 0)}
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-xl hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 transition-colors font-medium flex items-center space-x-2"
              >
                <Award className="w-5 h-5" />
                <span>Complete Module (+{module.tokensAwarded} tokens)</span>
              </button>
            ) : (
              <button
                onClick={handleLessonComplete}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-colors font-medium flex items-center space-x-2"
              >
                <span>{isLastLesson ? 'Take Assessment' : 'Next Lesson'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};