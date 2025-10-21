import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Check, AlertCircle, Loader2, Sparkles, Zap } from 'lucide-react';
import { seedProducts } from '../utils/seedProducts';
import { seedTasteFeedContent } from '../utils/seedTasteFeedContent';
import { seedCulturalMoments } from '../utils/seedCulturalMoments';
import { seedTasteAIScores } from '../utils/seedTasteAIScores';
import { seedSeasonalModules } from '../utils/seedSeasonalModules';
import { seedProductionDatabase } from '../utils/productionSeeder';
import { seedCalendarEvents } from '../utils/seedCalendarEvents';
import { Button } from '../components/Button';

const SeedDataPage: React.FC = () => {
  const [seedingProducts, setSeedingProducts] = useState(false);
  const [seedingContent, setSeedingContent] = useState(false);
  const [seedingMoments, setSeedingMoments] = useState(false);
  const [seedingScores, setSeedingScores] = useState(false);
  const [seedingModules, setSeedingModules] = useState(false);
  const [seedingProduction, setSeedingProduction] = useState(false);
  const [seedingCalendar, setSeedingCalendar] = useState(false);
  const [productResult, setProductResult] = useState<{ success: boolean; message: string } | null>(null);
  const [contentResult, setContentResult] = useState<{ success: boolean; message: string } | null>(null);
  const [momentsResult, setMomentsResult] = useState<{ success: boolean; message: string } | null>(null);
  const [scoresResult, setScoresResult] = useState<{ success: boolean; message: string } | null>(null);
  const [modulesResult, setModulesResult] = useState<{ success: boolean; message: string } | null>(null);
  const [productionResult, setProductionResult] = useState<{ success: boolean; message: string; counts?: any } | null>(null);
  const [calendarResult, setCalendarResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleSeedProducts = async () => {
    setSeedingProducts(true);
    setProductResult(null);

    try {
      const count = await seedProducts();
      setProductResult({
        success: true,
        message: `Successfully seeded ${count} products!`
      });
    } catch (error) {
      setProductResult({
        success: false,
        message: `Error seeding products: ${error instanceof Error ? error.message : 'Unknown error'}`
      });
    } finally {
      setSeedingProducts(false);
    }
  };

  const handleSeedContent = async () => {
    setSeedingContent(true);
    setContentResult(null);

    try {
      const count = await seedTasteFeedContent(1000);
      setContentResult({
        success: true,
        message: `Successfully seeded ${count} content items!`
      });
    } catch (error) {
      setContentResult({
        success: false,
        message: `Error seeding content: ${error instanceof Error ? error.message : 'Unknown error'}`
      });
    } finally {
      setSeedingContent(false);
    }
  };

  const handleSeedMoments = async () => {
    setSeedingMoments(true);
    setMomentsResult(null);

    try {
      const result = await seedCulturalMoments();
      setMomentsResult({
        success: result.success,
        message: result.success ? `Successfully seeded ${result.count} cultural moments!` : 'Error seeding moments'
      });
    } catch (error) {
      setMomentsResult({
        success: false,
        message: `Error seeding moments: ${error instanceof Error ? error.message : 'Unknown error'}`
      });
    } finally {
      setSeedingMoments(false);
    }
  };

  const handleSeedScores = async () => {
    setSeedingScores(true);
    setScoresResult(null);

    try {
      const result = await seedTasteAIScores();
      setScoresResult({
        success: result.success,
        message: result.success ? `Successfully seeded ${result.count} TasteAI scores!` : 'Error seeding scores'
      });
    } catch (error) {
      setScoresResult({
        success: false,
        message: `Error seeding scores: ${error instanceof Error ? error.message : 'Unknown error'}`
      });
    } finally {
      setSeedingScores(false);
    }
  };

  const handleSeedModules = async () => {
    setSeedingModules(true);
    setModulesResult(null);

    try {
      const modules = await seedSeasonalModules();
      setModulesResult({
        success: true,
        message: `Successfully seeded ${modules?.length || 0} seasonal modules!`
      });
    } catch (error) {
      setModulesResult({
        success: false,
        message: `Error seeding seasonal modules: ${error instanceof Error ? error.message : 'Unknown error'}`
      });
    } finally {
      setSeedingModules(false);
    }
  };

  const handleSeedCalendar = async () => {
    setSeedingCalendar(true);
    setCalendarResult(null);

    try {
      await seedCalendarEvents();
      setCalendarResult({
        success: true,
        message: 'Successfully seeded 12 calendar events!'
      });
    } catch (error) {
      setCalendarResult({
        success: false,
        message: `Error seeding calendar: ${error instanceof Error ? error.message : 'Unknown error'}`
      });
    } finally {
      setSeedingCalendar(false);
    }
  };

  const handleSeedProduction = async () => {
    setSeedingProduction(true);
    setProductionResult(null);

    try {
      const result = await seedProductionDatabase();
      setProductionResult(result);
    } catch (error) {
      setProductionResult({
        success: false,
        message: `Error seeding production database: ${error instanceof Error ? error.message : 'Unknown error'}`
      });
    } finally {
      setSeedingProduction(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4">
              <Database className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Database Seeder
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Populate your database with realistic sample data
            </p>
          </div>

          {/* Production Seeder - One-Click Full Setup */}
          <div className="mb-8 border-2 border-gradient-to-r from-pink-500 to-purple-600 rounded-2xl p-6 bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-900/10 dark:to-purple-900/10">
            <div className="flex items-center gap-3 mb-3">
              <Zap className="w-6 h-6 text-pink-600" />
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Production Seeder
              </h2>
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              One-click comprehensive seeding: Users, Content, Products, Social Interactions, and Categories.
              Everything you need to demo the platform.
            </p>

            <Button
              onClick={handleSeedProduction}
              disabled={seedingProduction}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
            >
              {seedingProduction ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Seeding Entire Database...
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5 mr-2" />
                  Seed Complete Production Database
                </>
              )}
            </Button>

            {productionResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`mt-4 rounded-xl p-4 ${
                  productionResult.success
                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                    : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                }`}
              >
                <div className="flex items-start gap-3">
                  {productionResult.success ? (
                    <Check className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className={`font-medium ${
                      productionResult.success ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'
                    }`}>
                      {productionResult.message}
                    </p>
                    {productionResult.counts && (
                      <div className="mt-2 text-sm text-green-700 dark:text-green-300">
                        <p>Users: {productionResult.counts.users}</p>
                        <p>Content: {productionResult.counts.content}</p>
                        <p>Products: {productionResult.counts.products}</p>
                        <p>Interactions: {productionResult.counts.interactions}</p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Individual Seed Sections */}
          <div className="space-y-6">
            {/* Seed Products */}
            <div className="border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Seed Products
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Add 100+ realistic products across Fashion, Beauty, Home, Tech, and more categories.
              </p>

              <Button
                onClick={handleSeedProducts}
                disabled={seedingProducts || seedingContent}
                className="w-full"
                variant="primary"
              >
                {seedingProducts ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Seeding Products...
                  </>
                ) : (
                  <>
                    <Database className="w-5 h-5 mr-2" />
                    Seed Products Database
                  </>
                )}
              </Button>

              {productResult && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`mt-4 rounded-xl p-4 ${
                    productResult.success
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {productResult.success ? (
                      <Check className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    )}
                    <p className={`text-sm ${productResult.success ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
                      {productResult.message}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Seed Content */}
            <div className="border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Seed Taste Feed Content
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Add 1000+ content items across Fashion, Travel, Food, Beauty, Home, Art, Fitness, Tech, and Lifestyle feeds.
              </p>

              <Button
                onClick={handleSeedContent}
                disabled={seedingProducts || seedingContent}
                className="w-full"
                variant="primary"
              >
                {seedingContent ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Seeding Content...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Seed Content Database
                  </>
                )}
              </Button>

              {contentResult && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`mt-4 rounded-xl p-4 ${
                    contentResult.success
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {contentResult.success ? (
                      <Check className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    )}
                    <p className={`text-sm ${contentResult.success ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
                      {contentResult.message}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Seed Cultural Moments */}
            <div className="border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Seed Cultural Moments
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Add Vacation Season, Festival Fits, and Wedding Week moments with sponsors and contests.
              </p>

              <Button
                onClick={handleSeedMoments}
                disabled={seedingMoments || seedingProducts || seedingContent || seedingScores}
                className="w-full"
                variant="primary"
              >
                {seedingMoments ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Seeding Moments...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Seed Cultural Moments
                  </>
                )}
              </Button>

              {momentsResult && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`mt-4 rounded-xl p-4 ${
                    momentsResult.success
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {momentsResult.success ? (
                      <Check className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    )}
                    <p className={`text-sm ${momentsResult.success ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
                      {momentsResult.message}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Seed TasteAI Scores */}
            <div className="border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Seed TasteAI Scores
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Generate personalization scores for all content items with wardrobe matches, peer influence, and style clusters.
              </p>

              <Button
                onClick={handleSeedScores}
                disabled={seedingScores || seedingProducts || seedingContent || seedingMoments}
                className="w-full"
                variant="primary"
              >
                {seedingScores ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Seeding Scores...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Seed TasteAI Scores
                  </>
                )}
              </Button>

              {scoresResult && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`mt-4 rounded-xl p-4 ${
                    scoresResult.success
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {scoresResult.success ? (
                      <Check className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    )}
                    <p className={`text-sm ${scoresResult.success ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
                      {scoresResult.message}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Seed Seasonal Modules */}
            <div className="border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Seed Seasonal Modules
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Create limited-time seasonal modules like Vacation Season, Wedding Week, Festival Season, and more with curated content.
              </p>

              <Button
                onClick={handleSeedModules}
                disabled={seedingModules || seedingProducts || seedingContent}
                className="w-full"
                variant="primary"
              >
                {seedingModules ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Seeding Modules...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5 mr-2" />
                    Seed Seasonal Modules
                  </>
                )}
              </Button>

              {modulesResult && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`mt-4 rounded-xl p-4 ${
                    modulesResult.success
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {modulesResult.success ? (
                      <Check className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    )}
                    <p className={`text-sm ${modulesResult.success ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
                      {modulesResult.message}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Seed Calendar Events */}
            <div className="border border-gray-200 dark:border-gray-700 rounded-2xl p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                📅 Seed Calendar Events
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Load 12 diverse calendar events including Milan Fashion Week, Tokyo photoshoot, Santorini dinner, NYE gala, Coachella VIP, and more!
              </p>

              <Button
                onClick={handleSeedCalendar}
                disabled={seedingCalendar || seedingProducts || seedingContent}
                className="w-full"
                variant="primary"
              >
                {seedingCalendar ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Seeding Calendar...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Seed Calendar Events
                  </>
                )}
              </Button>

              {calendarResult && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`mt-4 rounded-xl p-4 ${
                    calendarResult.success
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {calendarResult.success ? (
                      <Check className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    )}
                    <p className={`text-sm ${calendarResult.success ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
                      {calendarResult.message}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Instructions */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-6">
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                ℹ️ Instructions
              </h3>
              <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-2">
                <li>• Seed products first, then content, then cultural moments, then TasteAI scores, then seasonal modules</li>
                <li>• Safe to run multiple times - will update existing data</li>
                <li>• Check browser console for detailed progress</li>
                <li>• Large content seeding may take 1-2 minutes</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SeedDataPage;
