import React, { useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Heart, Star, Check } from 'lucide-react';
import { QuizQuestion, QuizResponse, QuizResult } from '../types/taste';
import { TASTE_QUIZ_QUESTIONS } from '../data/quizQuestions';

interface TasteQuizProps {
  onComplete: (result: QuizResult) => void;
  onSkip?: () => void;
  isOnboarding?: boolean;
}

export const TasteQuiz: React.FC<TasteQuizProps> = ({ 
  onComplete, 
  onSkip, 
  isOnboarding = false 
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<QuizResponse[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<(string | number | string[] | number[])>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentQuestion = TASTE_QUIZ_QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / TASTE_QUIZ_QUESTIONS.length) * 100;
  const isLastQuestion = currentQuestionIndex === TASTE_QUIZ_QUESTIONS.length - 1;
  const canProceed = selectedAnswers !== null && 
    (Array.isArray(selectedAnswers) ? selectedAnswers.length > 0 : true);

  const handleAnswerSelect = useCallback((answer: string | number | string[] | number[]) => {
    setSelectedAnswers(answer);
  }, []);

  const handleNext = useCallback(() => {
    if (!canProceed) return;

    const newResponse: QuizResponse = {
      questionId: currentQuestion.id,
      answer: selectedAnswers,
      timestamp: new Date()
    };

    const updatedResponses = [...responses, newResponse];
    setResponses(updatedResponses);

    if (isLastQuestion) {
      // Generate taste profile from responses
      const result: QuizResult = {
        responses: updatedResponses,
        tasteProfile: generateTasteProfile(updatedResponses),
        completedAt: new Date(),
        quizVersion: '1.0'
      };
      onComplete(result);
    } else {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedAnswers([]);
        setIsAnimating(false);
      }, 300);
    }
  }, [canProceed, currentQuestion.id, selectedAnswers, responses, isLastQuestion, onComplete]);

  const handlePrevious = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev - 1);
        const previousResponse = responses[currentQuestionIndex - 1];
        setSelectedAnswers(previousResponse?.answer || []);
        setIsAnimating(false);
      }, 300);
    }
  }, [currentQuestionIndex, responses]);

  const generateTasteProfile = (responses: QuizResponse[]) => {
    // This would be more sophisticated in a real implementation
    // For now, we'll create a basic profile structure
    return {
      stylePreferences: {
        aesthetics: [],
        colors: [],
        patterns: [],
        silhouettes: [],
        brands: [],
        priceRange: { min: 0, max: 1000, preference: 'mid-range' as const }
      },
      vibeProfile: {
        energy: 5,
        sophistication: 5,
        boldness: 5,
        creativity: 5,
        social: 5
      },
      interests: [],
      moodTendencies: [],
      culturalInfluences: [],
      personalityTraits: [],
      evolutionScore: 0
    };
  };

  const renderQuestion = () => {
    switch (currentQuestion.type) {
      case 'single-choice':
        return (
          <div className="space-y-3">
            {currentQuestion.options?.map((option) => (
              <button
                key={option.id}
                onClick={() => handleAnswerSelect(option.value)}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                  selectedAnswers === option.value
                    ? 'border-purple-500 bg-purple-50 text-purple-900'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{option.text}</div>
                    {option.description && (
                      <div className="text-sm text-gray-600 mt-1">{option.description}</div>
                    )}
                  </div>
                  {selectedAnswers === option.value && (
                    <Check className="w-5 h-5 text-purple-600" />
                  )}
                </div>
              </button>
            ))}
          </div>
        );

      case 'multiple-choice':
        return (
          <div className="space-y-3">
            {currentQuestion.options?.map((option) => {
              const isSelected = Array.isArray(selectedAnswers) && 
                selectedAnswers.includes(option.value as string);
              
              return (
                <button
                  key={option.id}
                  onClick={() => {
                    const currentSelections = Array.isArray(selectedAnswers) ? selectedAnswers : [];
                    const newSelections = isSelected
                      ? currentSelections.filter(item => item !== option.value)
                      : [...currentSelections, option.value as string];
                    handleAnswerSelect(newSelections);
                  }}
                  className={`w-full p-6 rounded-xl border-2 tesla-transition text-left hover-lift ${
                    isSelected
                      ? 'border-purple-500 bg-purple-50 text-purple-900'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-lg">{option.text}</div>
                      {option.description && (
                        <div className="text-gray-600 mt-2 font-light">{option.description}</div>
                      )}
                    </div>
                    {isSelected && (
                      <Check className="w-5 h-5 text-purple-600" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        );

      case 'scale':
        return (
          <div className="space-y-6">
            <div className="flex justify-between text-gray-600 font-light">
              <span className="text-lg">{currentQuestion.scaleLabels?.[0]}</span>
              <span className="text-lg">{currentQuestion.scaleLabels?.[1]}</span>
            </div>
            <div className="relative">
              <input
                type="range"
                min={currentQuestion.scaleMin}
                max={currentQuestion.scaleMax}
                value={selectedAnswers as number || currentQuestion.scaleMin}
                onChange={(e) => handleAnswerSelect(parseInt(e.target.value))}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                {Array.from({ length: (currentQuestion.scaleMax || 10) - (currentQuestion.scaleMin || 1) + 1 }, (_, i) => (
                  <span key={i}>{(currentQuestion.scaleMin || 1) + i}</span>
                ))}
              </div>
            </div>
            <div className="text-center">
              <span className="text-2xl font-medium text-purple-600">
                {selectedAnswers || currentQuestion.scaleMin}
              </span>
            </div>
          </div>
        );

      case 'image-selection':
        return (
          <div className="grid grid-cols-2 gap-6">
            {currentQuestion.images?.map((image) => {
              const isSelected = Array.isArray(selectedAnswers) && 
                selectedAnswers.includes(image.value as string);
              
              return (
                <button
                  key={image.id}
                  onClick={() => {
                    const currentSelections = Array.isArray(selectedAnswers) ? selectedAnswers : [];
                    const newSelections = isSelected
                      ? currentSelections.filter(item => item !== image.value)
                      : [...currentSelections, image.value as string];
                    handleAnswerSelect(newSelections);
                  }}
                  className={`relative rounded-xl overflow-hidden border-4 tesla-transition hover-lift ${
                    isSelected
                      ? 'border-purple-500 shadow-lg'
                      : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-40 object-cover"
                  />
                  {isSelected && (
                    <div className="absolute inset-0 bg-purple-500 bg-opacity-20 flex items-center justify-center">
                      <Check className="w-8 h-8 text-white bg-purple-500 rounded-full p-1" />
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2">
                    <div className="text-white font-medium">{image.alt}</div>
                  </div>
                </button>
              );
            })}
          </div>
        );

      case 'drag-rank':
        const rankedItems = Array.isArray(selectedAnswers) && selectedAnswers.length > 0 
          ? selectedAnswers 
          : currentQuestion.options?.map(option => option.value as string) || [];
        
        // Initialize selectedAnswers if empty
        if (!Array.isArray(selectedAnswers) || selectedAnswers.length === 0) {
          const initialRanking = currentQuestion.options?.map(option => option.value as string) || [];
          handleAnswerSelect(initialRanking);
        }
        
        const handleDragStart = (e: React.DragEvent, item: string) => {
          e.dataTransfer.setData('text/plain', item);
        };
        
        const handleDragOver = (e: React.DragEvent) => {
          e.preventDefault();
        };
        
        const handleDrop = (e: React.DragEvent, targetIndex: number) => {
          e.preventDefault();
          const draggedItem = e.dataTransfer.getData('text/plain');
          const currentIndex = rankedItems.indexOf(draggedItem);
          
          if (currentIndex !== -1) {
            const newRanking = [...rankedItems];
            newRanking.splice(currentIndex, 1);
            newRanking.splice(targetIndex, 0, draggedItem);
            handleAnswerSelect(newRanking);
          }
        };
        
        const moveItem = (fromIndex: number, toIndex: number) => {
          const newRanking = [...rankedItems];
          const [movedItem] = newRanking.splice(fromIndex, 1);
          newRanking.splice(toIndex, 0, movedItem);
          handleAnswerSelect(newRanking);
        };
        
        return (
          <div className="space-y-4">
            <div className="bg-purple-50 rounded-xl p-4 mb-6">
              <p className="text-purple-800 text-sm font-medium">
                💡 Drag items to reorder them, or use the arrow buttons on mobile
              </p>
            </div>
            
            {rankedItems.map((itemValue, index) => {
              const option = currentQuestion.options?.find(opt => opt.value === itemValue);
              if (!option) return null;
              
              return (
                <div
                  key={option.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, itemValue)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, index)}
                  className="bg-white border-2 border-gray-200 rounded-xl p-4 hover:border-purple-300 hover:shadow-md tesla-transition cursor-move hover-lift"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 text-lg">{option.text}</div>
                        <div className="text-sm text-gray-600">
                          {index === 0 ? 'Most influential' : 
                           index === rankedItems.length - 1 ? 'Least influential' : 
                           `${index + 1} most influential`}
                        </div>
                      </div>
                    </div>
                    
                    {/* Mobile-friendly controls */}
                    <div className="flex flex-col space-y-1">
                      <button
                        onClick={() => index > 0 && moveItem(index, index - 1)}
                        disabled={index === 0}
                        className="p-1 text-gray-400 hover:text-purple-600 disabled:opacity-30 tesla-transition"
                      >
                        ↑
                      </button>
                      <button
                        onClick={() => index < rankedItems.length - 1 && moveItem(index, index + 1)}
                        disabled={index === rankedItems.length - 1}
                        className="p-1 text-gray-400 hover:text-purple-600 disabled:opacity-30 tesla-transition"
                      >
                        ↓
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
            
            <div className="text-center text-sm text-gray-500 mt-6">
              Rank from most influential (top) to least influential (bottom)
            </div>
          </div>
        );
      default:
        return <div className="text-gray-500 font-light">Question type not implemented</div>;
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Ambient Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gray-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 gentle-pulse"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gray-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 gentle-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-16 relative z-10">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-purple-600 mr-2" />
            <h1 className="text-5xl font-light text-gray-900 tracking-tight">TASTE AI Quiz</h1>
          </div>
          <p className="text-2xl text-gray-600 font-light leading-relaxed">
            Help us understand your unique style and preferences
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-16 relative z-10">
          <div className="flex justify-between text-lg text-gray-600 mb-4 font-light">
            <span>Question {currentQuestionIndex + 1} of {TASTE_QUIZ_QUESTIONS.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 shadow-inner">
            <div 
              className="bg-gradient-to-r from-purple-500 to-blue-500 h-4 rounded-full tesla-transition shadow-lg relative overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent animate-gradient"></div>
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div className={`bg-white rounded-2xl shadow-xl p-8 transition-all duration-300 ${
          isAnimating ? 'opacity-0 transform translate-x-4' : 'opacity-100 transform translate-x-0'
        } border border-gray-100 relative z-10`}>
          <div className="mb-6">
            <h2 className="text-3xl font-light text-gray-900 mb-4 tracking-tight">
              {currentQuestion.question}
            </h2>
            {currentQuestion.description && (
              <p className="text-xl text-gray-600 font-light leading-relaxed">{currentQuestion.description}</p>
            )}
          </div>

          {renderQuestion()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-16 relative z-10">
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="flex items-center px-10 py-5 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed tesla-transition font-medium text-lg hover-scale"
          >
            <ChevronLeft className="w-6 h-6 mr-3" />
            Previous
          </button>

          <div className="flex space-x-4">
            {isOnboarding && onSkip && (
              <button
                onClick={onSkip}
                className="px-10 py-5 text-gray-600 hover:text-gray-900 tesla-transition font-medium text-lg hover-scale"
              >
                Skip for now
              </button>
            )}
            
            <button
              onClick={handleNext}
              disabled={!canProceed}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-16 py-5 rounded-2xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed tesla-transition font-medium shadow-tesla hover:shadow-xl hover-scale flex items-center space-x-4 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 tesla-transition"></div>
              <span className="relative z-10 text-lg">
                {isLastQuestion ? 'Complete Quiz' : 'Next'}
              </span>
              {!isLastQuestion && <ChevronRight className="w-6 h-6 relative z-10" />}
              {isLastQuestion && <Star className="w-6 h-6 relative z-10" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};