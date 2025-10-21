import { useState, useEffect } from 'react';
import {
  CulturalEducationModule,
  UserEducationProgress,
  ModuleStatus,
  EducationModuleProgress
} from '../types/culturalSensitivity';

export function useCulturalEducation() {
  const [availableModules, setAvailableModules] = useState<CulturalEducationModule[]>([]);
  const [userProgress, setUserProgress] = useState<Record<string, UserEducationProgress>>({});
  const [currentModule, setCurrentModule] = useState<CulturalEducationModule | null>(null);
  const [currentProgress, setCurrentProgress] = useState<UserEducationProgress | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadModulesAndProgress();
  }, []);

  const loadModulesAndProgress = async () => {
    setIsLoading(true);

    const modules: CulturalEducationModule[] = [
      {
        id: '1',
        module_id: 'cultural_respect_101',
        title: 'Cultural Respect Foundations',
        description: 'Learn the fundamentals of cultural appreciation vs. appropriation, why cultural sensitivity matters, and how to engage respectfully with cultures different from your own.',
        cultural_focus: ['General cultural awareness', 'Cross-cultural communication'],
        estimated_time: 20,
        prerequisites: [],
        content: {
          lessons: [
            {
              title: 'Understanding Cultural Appreciation vs. Appropriation',
              content: 'Cultural appreciation involves learning about and respecting another culture with humility and openness. Cultural appropriation takes elements from a culture without permission, understanding, or credit, often for personal gain. The key difference is respect, education, and giving credit.',
              examples: [
                'Appreciation: Learning about Japanese tea ceremony from a practitioner and acknowledging the cultural significance',
                'Appropriation: Wearing a Native American headdress as a fashion statement at a music festival'
              ]
            },
            {
              title: 'Why Cultural Sensitivity Matters',
              content: 'Cultural sensitivity protects sacred traditions, supports marginalized communities, prevents harm from stereotypes, and builds authentic cross-cultural understanding. Many cultural elements have deep spiritual or historical significance that can be diminished by casual use.',
              impact: 'When we engage respectfully, we create opportunities for cultural exchange and mutual learning rather than perpetuating harm.'
            },
            {
              title: 'How to Engage Respectfully',
              content: '1. Educate yourself first 2. Ask permission when appropriate 3. Give credit and attribution 4. Support authentic creators 5. Listen to community voices 6. Recognize when something is not for you',
              practical_tips: [
                'Research the cultural significance before engaging',
                'Seek out voices from within the culture',
                'Support cultural practitioners and artists',
                'Be willing to be corrected and learn'
              ]
            }
          ],
          quiz: [
            {
              question: 'What is the key difference between cultural appreciation and appropriation?',
              options: [
                'Appreciation involves learning and giving credit, appropriation takes without understanding',
                'Appreciation is only for your own culture, appropriation is engaging with others',
                'There is no difference, all cultural exchange is appropriation',
                'Appreciation is always okay, appropriation is always wrong'
              ],
              correct: 0,
              explanation: 'Cultural appreciation involves respectful learning and acknowledgment, while appropriation takes cultural elements without understanding, permission, or credit.'
            },
            {
              question: 'Why is it important to research cultural significance before engaging with cultural elements?',
              options: [
                'To avoid legal issues',
                'To understand sacred or sensitive meanings and engage respectfully',
                'To appear knowledgeable to others',
                'Research is not necessary if you have good intentions'
              ],
              correct: 1,
              explanation: 'Understanding cultural significance helps us recognize sacred or sensitive elements and engage in ways that honor rather than harm cultural traditions.'
            },
            {
              question: 'What should you do if someone from a culture tells you your engagement is disrespectful?',
              options: [
                'Defend your intentions and explain you meant no harm',
                'Ignore them since you cannot please everyone',
                'Listen, apologize, learn, and adjust your behavior',
                'Ask multiple people to get different opinions'
              ],
              correct: 2,
              explanation: 'When community members express concern, the respectful response is to listen with humility, apologize for any harm, learn from the feedback, and change your behavior accordingly.'
            },
            {
              question: 'Which of these is an example of respectful cultural engagement?',
              options: [
                'Wearing traditional clothing from another culture as a costume',
                'Learning a traditional art form from practitioners and crediting the cultural origin',
                'Using sacred symbols as decoration because they look cool',
                'Recreating cultural practices without understanding their meaning'
              ],
              correct: 1,
              explanation: 'Learning from cultural practitioners and giving proper credit demonstrates respect, humility, and authentic appreciation.'
            },
            {
              question: 'What does it mean to recognize when something is not for you?',
              options: [
                'Cultures should remain completely separate with no exchange',
                'Understanding that some practices are sacred or closed and respecting those boundaries',
                'You can engage with anything as long as you are respectful',
                'Only people from a culture can ever learn about it'
              ],
              correct: 1,
              explanation: 'Some cultural practices are sacred, closed, or earned within specific communities. Respecting these boundaries is a crucial part of cultural sensitivity.'
            }
          ]
        },
        minimum_passing_score: 80,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];

    setAvailableModules(modules);

    const progress: Record<string, UserEducationProgress> = {
      '1': {
        id: 'progress-1',
        user_id: 'user-1',
        module_id: '1',
        status: 'not_started',
        attempts: 0,
        answers: {},
        created_at: new Date().toISOString()
      }
    };

    setUserProgress(progress);
    setIsLoading(false);
  };

  const startModule = async (moduleId: string): Promise<boolean> => {
    const module = availableModules.find(m => m.id === moduleId);
    if (!module) return false;

    setCurrentModule(module);

    const progress = userProgress[moduleId] || {
      id: `progress-${moduleId}`,
      user_id: 'user-1',
      module_id: moduleId,
      status: 'in_progress' as ModuleStatus,
      attempts: 0,
      started_at: new Date().toISOString(),
      answers: {},
      created_at: new Date().toISOString()
    };

    progress.status = 'in_progress';
    progress.started_at = progress.started_at || new Date().toISOString();

    setCurrentProgress(progress);
    setUserProgress(prev => ({ ...prev, [moduleId]: progress }));

    return true;
  };

  const submitQuiz = async (moduleId: string, answers: Record<number, number>): Promise<{
    passed: boolean;
    score: number;
  }> => {
    const module = availableModules.find(m => m.id === moduleId);
    if (!module) return { passed: false, score: 0 };

    let correctCount = 0;
    module.content.quiz.forEach((question, index) => {
      if (answers[index] === question.correct) {
        correctCount++;
      }
    });

    const score = Math.round((correctCount / module.content.quiz.length) * 100);
    const passed = score >= module.minimum_passing_score;

    const progress = userProgress[moduleId];
    if (progress) {
      const updatedProgress: UserEducationProgress = {
        ...progress,
        status: passed ? 'completed' : 'failed',
        score,
        attempts: progress.attempts + 1,
        answers,
        completed_at: passed ? new Date().toISOString() : undefined
      };

      setUserProgress(prev => ({ ...prev, [moduleId]: updatedProgress }));
      setCurrentProgress(updatedProgress);
    }

    return { passed, score };
  };

  const getModuleProgress = (moduleId: string): EducationModuleProgress | null => {
    const module = availableModules.find(m => m.id === moduleId);
    const progress = userProgress[moduleId];

    if (!module || !progress) return null;

    return {
      module,
      progress,
      lessons_completed: progress.status !== 'not_started' ? module.content.lessons.length : 0,
      total_lessons: module.content.lessons.length,
      can_take_quiz: progress.status === 'in_progress',
      passed: progress.status === 'completed'
    };
  };

  const getRequiredModules = (moduleIds: string[]): CulturalEducationModule[] => {
    return availableModules.filter(m => moduleIds.includes(m.module_id));
  };

  const hasCompletedModule = (moduleId: string): boolean => {
    const progress = userProgress[moduleId];
    return progress?.status === 'completed';
  };

  return {
    availableModules,
    userProgress,
    currentModule,
    currentProgress,
    isLoading,
    startModule,
    submitQuiz,
    getModuleProgress,
    getRequiredModules,
    hasCompletedModule,
    refreshData: loadModulesAndProgress
  };
}
