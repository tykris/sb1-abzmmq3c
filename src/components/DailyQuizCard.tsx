import React, { useState } from 'react';
import { Calendar, Star, Clock, CheckCircle, Gift } from 'lucide-react';
import { DailyQuiz } from '../types/tasteLab';

interface DailyQuizCardProps {
  quiz: DailyQuiz | null;
  onComplete: (quizId: string, responses: any[]) => void;
  className?: string;
}

export const DailyQuizCard: React.FC<DailyQuizCardProps> = ({
  quiz,
  onComplete,
  className = ''
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [responses, setResponses] = useState<Record<string, any>>({});

  if (!quiz) {
    return (
      <div className={`bg-white rounded-3xl shadow-lg p-8 border border-gray-100 hover-lift ${className}`}>
        <div className="text-center py-8">
          <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-600 mb-2">
            No Quiz Available
          </h3>
          <p className="text-gray-500 font-light">
            Check back tomorrow for your daily taste quiz
          </p>
        </div>
      </div>
    );
  }

  if (quiz.completed) {
    return (
      <div className={`bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl shadow-lg p-8 border border-green-200 hover-lift ${className}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <div>
              <h3 className="text-2xl font-medium text-green-900 tracking-tight">Quiz Completed!</h3>
              <p className="text-green-700 font-light">Theme: {quiz.theme}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 bg-green-100 px-3 py-2 rounded-lg">
            <Gift className="w-5 h-5 text-green-600" />
            <span className="font-semibold text-green-900">+{quiz.reward} tokens</span>
          </div>
        </div>
        <p className="text-green-700 font-light">
          Great job! Your taste profile has been updated with today's insights.
        </p>
      </div>
    );
  }

  const handleAnswerChange = (questionId: string, answer: any) => {
    setResponses(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = () => {
    const responseArray = Object.entries(responses).map(([questionId, answer]) => ({
      questionId,
      answer,
      timestamp: new Date()
    }));
    onComplete(quiz.id, responseArray);
  };

  const canSubmit = quiz.questions.every(q => 
    q.required ? responses[q.id] !== undefined : true
  );

  if (!isExpanded) {
    return (
      <div className={`bg-gradient-to-r from-purple-50 to-blue-50 rounded-3xl shadow-lg p-8 border border-purple-200 hover-lift ${className}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Calendar className="w-8 h-8 text-purple-600" />
            <div>
              <h3 className="text-2xl font-medium text-purple-900 tracking-tight">Daily Taste Quiz</h3>
              <p className="text-purple-700 font-light">Theme: {quiz.theme}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 bg-purple-100 px-3 py-2 rounded-lg">
            <Star className="w-5 h-5 text-purple-600" />
            <span className="font-semibold text-purple-900">{quiz.reward} tokens</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-purple-700">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-light">~2 minutes</span>
          </div>
          <button
            onClick={() => setIsExpanded(true)}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 font-medium"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-3xl shadow-lg p-8 border border-gray-100 hover-lift ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-medium text-gray-900 tracking-tight">Daily Taste Quiz</h3>
          <p className="text-gray-600 font-light">Theme: {quiz.theme}</p>
        </div>
        <div className="flex items-center space-x-2 bg-purple-100 px-3 py-2 rounded-lg">
          <Star className="w-5 h-5 text-purple-600" />
          <span className="font-semibold text-purple-900">{quiz.reward} tokens</span>
        </div>
      </div>

      <div className="space-y-6">
        {quiz.questions.map((question, index) => (
          <div key={question.id} className="border-b border-gray-200 pb-6 last:border-b-0">
            <h4 className="font-medium text-gray-900 mb-3 text-lg">
              {index + 1}. {question.question}
            </h4>
            
            {question.type === 'single-choice' && (
              <div className="space-y-2">
                {question.options?.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleAnswerChange(question.id, option.value)}
                    className={`w-full p-4 rounded-xl border-2 text-left tesla-transition hover-lift ${
                      responses[question.id] === option.value
                        ? 'border-purple-500 bg-purple-50 text-purple-900'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {option.text}
                  </button>
                ))}
              </div>
            )}

            {question.type === 'scale' && (
              <div className="space-y-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span className="font-light">{question.scaleLabels?.[0]}</span>
                  <span className="font-light">{question.scaleLabels?.[1]}</span>
                </div>
                <input
                  type="range"
                  min={question.scaleMin}
                  max={question.scaleMax}
                  value={responses[question.id] || question.scaleMin}
                  onChange={(e) => handleAnswerChange(question.id, parseInt(e.target.value))}
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="text-center">
                  <span className="text-2xl font-medium text-purple-600">
                    {responses[question.id] || question.scaleMin}
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={() => setIsExpanded(false)}
          className="px-8 py-3 text-gray-600 hover:text-gray-900 tesla-transition font-medium hover-scale"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-3 rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed tesla-transition font-medium shadow-lg hover:shadow-xl hover-scale"
        >
          Complete Quiz
        </button>
      </div>
    </div>
  );
};