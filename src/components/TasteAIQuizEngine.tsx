import React, { useState, useEffect } from 'react';
import { Brain, Sparkles, TrendingUp, Award, ChevronRight, Check, X, Zap, Target, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { analyticsService } from '../services/analyticsService';

interface QuizQuestion {
  id: string;
  type: 'multiChoice' | 'imageChoice' | 'slider' | 'ranking';
  question: string;
  category: string;
  options?: Array<{ id: string; label: string; image?: string; value?: number }>;
  minValue?: number;
  maxValue?: number;
  itemsToRank?: Array<{ id: string; label: string; image?: string }>;
}

interface QuizResult {
  category: string;
  score: number;
  confidence: number;
  insights: string[];
}

interface TasteProfile {
  primaryStyle: string;
  secondaryStyles: string[];
  priceRange: { min: number; max: number };
  brands: string[];
  colors: string[];
  occasions: string[];
  confidenceScore: number;
}

export const TasteAIQuizEngine: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<QuizResult[] | null>(null);
  const [tasteProfile, setTasteProfile] = useState<TasteProfile | null>(null);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizStartTime, setQuizStartTime] = useState<number>(0);

  const quizQuestions: QuizQuestion[] = [
    {
      id: 'q1',
      type: 'multiChoice',
      question: 'Which style best describes your everyday look?',
      category: 'style',
      options: [
        { id: 'casual', label: 'Casual & Comfortable', value: 1 },
        { id: 'minimalist', label: 'Minimalist & Clean', value: 2 },
        { id: 'bold', label: 'Bold & Statement', value: 3 },
        { id: 'classic', label: 'Classic & Timeless', value: 4 },
        { id: 'streetwear', label: 'Streetwear & Urban', value: 5 },
      ],
    },
    {
      id: 'q2',
      type: 'imageChoice',
      question: 'Which color palette appeals to you most?',
      category: 'colors',
      options: [
        { id: 'neutral', label: 'Neutral Tones', image: '🤎', value: 1 },
        { id: 'monochrome', label: 'Black & White', image: '⚫', value: 2 },
        { id: 'earth', label: 'Earth Tones', image: '🟤', value: 3 },
        { id: 'vibrant', label: 'Vibrant Colors', image: '🌈', value: 4 },
        { id: 'pastels', label: 'Soft Pastels', image: '🩷', value: 5 },
      ],
    },
    {
      id: 'q3',
      type: 'slider',
      question: 'What is your typical budget for a single clothing item?',
      category: 'budget',
      minValue: 0,
      maxValue: 500,
    },
    {
      id: 'q4',
      type: 'multiChoice',
      question: 'Which brands do you gravitate towards?',
      category: 'brands',
      options: [
        { id: 'luxury', label: 'Luxury Designer', value: 1 },
        { id: 'premium', label: 'Premium Contemporary', value: 2 },
        { id: 'fast', label: 'Fast Fashion', value: 3 },
        { id: 'sustainable', label: 'Sustainable & Ethical', value: 4 },
        { id: 'independent', label: 'Independent Labels', value: 5 },
      ],
    },
    {
      id: 'q5',
      type: 'ranking',
      question: 'Rank these occasions by importance in your wardrobe',
      category: 'occasions',
      itemsToRank: [
        { id: 'work', label: 'Work/Professional' },
        { id: 'casual', label: 'Everyday Casual' },
        { id: 'formal', label: 'Formal Events' },
        { id: 'active', label: 'Active/Workout' },
        { id: 'social', label: 'Social Outings' },
      ],
    },
  ];

  const analyzeAnswers = () => {
    setIsAnalyzing(true);

    setTimeout(async () => {
      const mockResults: QuizResult[] = [
        {
          category: 'Style Preference',
          score: 85,
          confidence: 92,
          insights: [
            'You prefer minimalist and clean aesthetics',
            'Strong tendency towards timeless pieces',
            'Quality over quantity mindset',
          ],
        },
        {
          category: 'Color Palette',
          score: 78,
          confidence: 88,
          insights: [
            'Neutral and earth tones dominate your choices',
            'Versatile color selection for mix-and-match',
            'Classic color theory application',
          ],
        },
        {
          category: 'Budget & Value',
          score: 72,
          confidence: 85,
          insights: [
            'Mid to premium price range comfort zone',
            'Investment in quality pieces',
            'Strategic spending patterns',
          ],
        },
      ];

      const mockProfile: TasteProfile = {
        primaryStyle: 'Minimalist Contemporary',
        secondaryStyles: ['Classic', 'Urban Casual'],
        priceRange: { min: 80, max: 300 },
        brands: ['Zara', 'COS', 'Uniqlo', 'Everlane'],
        colors: ['Black', 'White', 'Beige', 'Navy', 'Grey'],
        occasions: ['Everyday Casual', 'Work', 'Social Outings'],
        confidenceScore: 88,
      };

      setResults(mockResults);
      setTasteProfile(mockProfile);
      setIsAnalyzing(false);

      const duration = Math.floor((Date.now() - quizStartTime) / 1000);
      await analyticsService.trackQuizComplete('user_1', duration, mockProfile);
    }, 3000);
  };

  const handleAnswer = async (questionId: string, answer: any) => {
    setAnswers({ ...answers, [questionId]: answer });
    await analyticsService.trackQuizQuestion('user_1', questionId, answer);
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      analyzeAnswers();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  const startQuiz = async () => {
    const newSessionId = await startQuizSession(quizQuestions.length);
    setSessionId(newSessionId);
    setQuizStarted(true);
    setQuizStartTime(Date.now());
    setCurrentQuestion(0);
    setAnswers({});
    setResults(null);
    setTasteProfile(null);
    setShowHistory(false);
    await analyticsService.trackQuizStart('user_1', 'v2.0');
  };

  if (showHistory && activeProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 p-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-premium p-8"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Your Taste Profile</h2>
              <button
                onClick={() => setShowHistory(false)}
                className="text-gray-600 hover:text-gray-900"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-6 h-6 text-purple-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Active Profile</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Primary Style</p>
                    <p className="text-lg font-semibold text-gray-900">{activeProfile.primaryStyle}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Secondary Styles</p>
                    <div className="flex flex-wrap gap-2">
                      {activeProfile.secondaryStyles.map((style) => (
                        <span key={style} className="px-3 py-1 bg-white rounded-full text-sm text-gray-700">
                          {style}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Price Range</p>
                    <p className="text-lg font-semibold text-gray-900">
                      ${activeProfile.priceRange.min} - ${activeProfile.priceRange.max}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Confidence Score</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-purple-600 to-blue-600 h-3 rounded-full"
                          style={{ width: `${activeProfile.confidenceScore}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        {activeProfile.confidenceScore}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-purple-600" />
                    Preferred Brands
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProfile.brands.map((brand) => (
                      <span key={brand} className="px-3 py-1 bg-white rounded-full text-sm text-gray-700">
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Award className="w-5 h-5 text-purple-600" />
                    Color Palette
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProfile.colors.map((color) => (
                      <span key={color} className="px-3 py-1 bg-white rounded-full text-sm text-gray-700">
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {profileHistory.length > 1 && (
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <BarChart className="w-5 h-5 text-purple-600" />
                  Profile History ({profileHistory.length} total)
                </h3>
                <div className="space-y-3">
                  {profileHistory.slice(0, 5).map((profile, index) => (
                    <div
                      key={profile.id}
                      className={`p-4 rounded-xl border-2 ${
                        index === 0 ? 'border-purple-600 bg-purple-50' : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">{profile.primaryStyle}</p>
                          <p className="text-sm text-gray-600">
                            {new Date(profile.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Confidence</p>
                          <p className="font-semibold text-gray-900">{profile.confidenceScore}%</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-center">
              <button
                onClick={startQuiz}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
              >
                Retake Quiz
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 p-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-premium p-12 text-center"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center">
              <Brain className="w-12 h-12 text-white" />
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              TASTE AI Quiz Engine
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Discover your unique style profile with our AI-powered quiz.
              We'll analyze your preferences and create a personalized taste profile
              to enhance your shopping experience.
            </p>

            <div className="grid grid-cols-3 gap-6 mb-12">
              <div className="bg-purple-50 rounded-2xl p-6">
                <Sparkles className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">AI-Powered</h3>
                <p className="text-sm text-gray-600">Advanced algorithms analyze your responses</p>
              </div>

              <div className="bg-blue-50 rounded-2xl p-6">
                <Target className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Personalized</h3>
                <p className="text-sm text-gray-600">Tailored recommendations just for you</p>
              </div>

              <div className="bg-green-50 rounded-2xl p-6">
                <Shield className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Private</h3>
                <p className="text-sm text-gray-600">Your data stays secure and private</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <button
                onClick={startQuiz}
                disabled={isSaving}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-4 rounded-full text-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? 'Loading...' : 'Start Quiz'}
                <ChevronRight className="inline-block w-5 h-5 ml-2" />
              </button>

              {activeProfile && (
                <button
                  onClick={() => setShowHistory(true)}
                  className="text-purple-600 font-medium hover:text-purple-700 transition-colors flex items-center gap-2"
                >
                  <History className="w-5 h-5" />
                  View Your Taste Profile
                </button>
              )}
            </div>

            <p className="text-sm text-gray-500 mt-6">
              Takes approximately 3-5 minutes
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  if (isAnalyzing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-premium p-12 text-center max-w-2xl"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center"
          >
            <Brain className="w-12 h-12 text-white" />
          </motion.div>

          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Analyzing Your Taste Profile
          </h2>

          <div className="space-y-4 mb-8">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1, delay: 0 }}
              className="flex items-center space-x-3"
            >
              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, delay: 0 }}
                  className="h-full bg-gradient-to-r from-purple-600 to-blue-600"
                />
              </div>
              <Check className="w-5 h-5 text-green-600" />
            </motion.div>

            <p className="text-gray-600">Processing style preferences...</p>

            {isSaving && (
              <div className="flex items-center justify-center gap-2 text-sm text-purple-600 mt-4">
                <Save className="w-4 h-4 animate-pulse" />
                <span>Saving to your profile...</span>
              </div>
            )}
            <p className="text-gray-600">Calculating confidence scores...</p>
            <p className="text-gray-600">Generating personalized insights...</p>
          </div>

          <div className="flex items-center justify-center space-x-2 text-purple-600">
            <Zap className="w-5 h-5" />
            <span className="font-medium">AI Engine Active</span>
          </div>
        </motion.div>
      </div>
    );
  }

  if (results && tasteProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 p-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-3xl shadow-premium p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    Your Taste Profile
                  </h2>
                  <p className="text-gray-600">
                    AI Confidence Score: {tasteProfile.confidenceScore}%
                  </p>
                </div>
                <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                  <Award className="w-10 h-10 text-white" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-purple-50 rounded-2xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Style Identity</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-600">Primary Style</span>
                      <p className="font-semibold text-purple-600">{tasteProfile.primaryStyle}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Secondary Styles</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {tasteProfile.secondaryStyles.map((style) => (
                          <span key={style} className="px-3 py-1 bg-white rounded-full text-sm font-medium">
                            {style}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-2xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Shopping Profile</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-600">Price Range</span>
                      <p className="font-semibold text-blue-600">
                        ${tasteProfile.priceRange.min} - ${tasteProfile.priceRange.max}
                      </p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Preferred Brands</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {tasteProfile.brands.map((brand) => (
                          <span key={brand} className="px-3 py-1 bg-white rounded-full text-sm font-medium">
                            {brand}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {results.map((result, index) => (
                <motion.div
                  key={result.category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-soft p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">{result.category}</h3>
                    <div className="text-2xl font-bold text-purple-600">{result.score}%</div>
                  </div>

                  <div className="mb-4">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${result.score}%` }}
                        transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                        className="h-full bg-gradient-to-r from-purple-600 to-blue-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    {result.insights.map((insight, i) => (
                      <div key={i} className="flex items-start space-x-2">
                        <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{insight}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">What's Next?</h3>
              <p className="mb-6 opacity-90">
                Your taste profile is now active! We'll use this to personalize your shopping experience,
                recommend products that match your style, and help you discover new items you'll love.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all">
                  Browse Recommendations
                </button>
                <button className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-semibold hover:bg-white/30 transition-all">
                  Retake Quiz
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  const question = quizQuestions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-600">
              Question {currentQuestion + 1} of {quizQuestions.length}
            </span>
            <span className="text-sm font-medium text-purple-600">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-purple-600 to-blue-600"
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-3xl shadow-premium p-8"
          >
            <div className="mb-8">
              <span className="inline-block px-4 py-1 bg-purple-100 text-purple-600 rounded-full text-sm font-medium mb-4">
                {question.category}
              </span>
              <h2 className="text-2xl font-bold text-gray-900">
                {question.question}
              </h2>
            </div>

            {question.type === 'multiChoice' && (
              <div className="space-y-3">
                {question.options?.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleAnswer(question.id, option.id)}
                    className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                      answers[question.id] === option.id
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">{option.label}</span>
                      {answers[question.id] === option.id && (
                        <Check className="w-5 h-5 text-purple-600" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {question.type === 'imageChoice' && (
              <div className="grid grid-cols-5 gap-4">
                {question.options?.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleAnswer(question.id, option.id)}
                    className={`aspect-square rounded-2xl border-2 transition-all flex flex-col items-center justify-center ${
                      answers[question.id] === option.id
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <span className="text-4xl mb-2">{option.image}</span>
                    <span className="text-xs text-gray-600 text-center px-2">{option.label}</span>
                  </button>
                ))}
              </div>
            )}

            {question.type === 'slider' && (
              <div className="py-8">
                <input
                  type="range"
                  min={question.minValue}
                  max={question.maxValue}
                  value={answers[question.id] || question.minValue}
                  onChange={(e) => handleAnswer(question.id, parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
                <div className="flex justify-between mt-4">
                  <span className="text-sm text-gray-600">${question.minValue}</span>
                  <span className="text-2xl font-bold text-purple-600">
                    ${answers[question.id] || question.minValue}
                  </span>
                  <span className="text-sm text-gray-600">${question.maxValue}+</span>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="px-6 py-3 rounded-full font-semibold text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Previous
              </button>

              <button
                onClick={handleNext}
                disabled={!answers[question.id]}
                className="px-8 py-3 rounded-full font-semibold bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {currentQuestion === quizQuestions.length - 1 ? 'Finish' : 'Next'}
                <ChevronRight className="inline-block w-5 h-5 ml-2" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
