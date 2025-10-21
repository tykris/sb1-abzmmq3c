import { QuizQuestion } from '../types/taste';

export const TASTE_QUIZ_QUESTIONS: QuizQuestion[] = [
  // Style Preferences
  {
    id: 'style-aesthetic',
    type: 'multiple-choice',
    category: 'style',
    question: 'Which aesthetics resonate with you?',
    description: 'Select all that speak to your personal style',
    options: [
      { id: 'minimalist', text: 'Minimalist', value: 'minimalist', description: 'Clean lines, neutral colors' },
      { id: 'maximalist', text: 'Maximalist', value: 'maximalist', description: 'Bold patterns, rich textures' },
      { id: 'vintage', text: 'Vintage', value: 'vintage', description: 'Timeless pieces with history' },
      { id: 'streetwear', text: 'Streetwear', value: 'streetwear', description: 'Urban, casual, trendy' },
      { id: 'bohemian', text: 'Bohemian', value: 'bohemian', description: 'Free-spirited, artistic' },
      { id: 'classic', text: 'Classic', value: 'classic', description: 'Traditional, elegant, refined' },
      { id: 'avant-garde', text: 'Avant-garde', value: 'avant-garde', description: 'Experimental, artistic' },
      { id: 'romantic', text: 'Romantic', value: 'romantic', description: 'Soft, feminine, dreamy' }
    ],
    required: true
  },
  {
    id: 'color-preference',
    type: 'image-selection',
    category: 'style',
    question: 'Which color palettes draw you in?',
    description: 'Choose the palettes that make you feel most confident',
    images: [
      { id: 'earth-tones', url: 'https://images.pexels.com/photos/6069112/pexels-photo-6069112.jpeg', alt: 'Earth tones palette', value: 'earth-tones', tags: ['brown', 'beige', 'cream', 'terracotta'] },
      { id: 'jewel-tones', url: 'https://images.pexels.com/photos/5710082/pexels-photo-5710082.jpeg', alt: 'Jewel tones palette', value: 'jewel-tones', tags: ['emerald', 'sapphire', 'ruby', 'amethyst'] },
      { id: 'pastels', url: 'https://images.pexels.com/photos/4210782/pexels-photo-4210782.jpeg', alt: 'Pastel palette', value: 'pastels', tags: ['pink', 'lavender', 'mint', 'peach'] },
      { id: 'monochrome', url: 'https://images.pexels.com/photos/5119214/pexels-photo-5119214.jpeg', alt: 'Monochrome palette', value: 'monochrome', tags: ['black', 'white', 'gray'] },
      { id: 'vibrant', url: 'https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg', alt: 'Vibrant palette', value: 'vibrant', tags: ['red', 'orange', 'yellow', 'electric-blue'] }
    ],
    required: true
  },

  // Vibe Profile
  {
    id: 'energy-level',
    type: 'scale',
    category: 'vibe',
    question: 'How would you describe your energy?',
    description: 'Think about how you naturally present yourself',
    scaleMin: 1,
    scaleMax: 10,
    scaleLabels: ['Calm & Serene', 'Dynamic & Energetic'],
    required: true
  },
  {
    id: 'sophistication-level',
    type: 'scale',
    category: 'vibe',
    question: 'What\'s your style sophistication preference?',
    description: 'From everyday casual to red-carpet ready',
    scaleMin: 1,
    scaleMax: 10,
    scaleLabels: ['Casual & Relaxed', 'Formal & Polished'],
    required: true
  },
  {
    id: 'boldness-level',
    type: 'scale',
    category: 'vibe',
    question: 'How bold do you like to be with your style?',
    description: 'Your comfort level with standing out',
    scaleMin: 1,
    scaleMax: 10,
    scaleLabels: ['Subtle & Understated', 'Bold & Statement-Making'],
    required: true
  },

  // Interests
  {
    id: 'lifestyle-interests',
    type: 'multiple-choice',
    category: 'interests',
    question: 'What lifestyle areas interest you most?',
    description: 'Select all that you actively follow or participate in',
    options: [
      { id: 'fashion', text: 'Fashion', value: 'fashion' },
      { id: 'beauty', text: 'Beauty & Skincare', value: 'beauty' },
      { id: 'fitness', text: 'Fitness & Wellness', value: 'fitness' },
      { id: 'travel', text: 'Travel & Culture', value: 'travel' },
      { id: 'food', text: 'Food & Dining', value: 'food' },
      { id: 'art', text: 'Art & Design', value: 'art' },
      { id: 'music', text: 'Music & Entertainment', value: 'music' },
      { id: 'tech', text: 'Technology', value: 'tech' },
      { id: 'sustainability', text: 'Sustainability', value: 'sustainability' },
      { id: 'luxury', text: 'Luxury Lifestyle', value: 'luxury' }
    ],
    required: true
  },

  // Mood & Occasions
  {
    id: 'mood-expression',
    type: 'single-choice',
    category: 'mood',
    question: 'How do you prefer to express different moods through style?',
    options: [
      { id: 'consistent', text: 'I maintain a consistent style regardless of mood', value: 'consistent' },
      { id: 'adaptive', text: 'I adapt my style to match my current mood', value: 'adaptive' },
      { id: 'contrasting', text: 'I sometimes dress opposite to my mood for balance', value: 'contrasting' },
      { id: 'amplifying', text: 'I use style to amplify and enhance my mood', value: 'amplifying' }
    ],
    required: true
  },

  // Cultural Influences
  {
    id: 'cultural-inspiration',
    type: 'multiple-choice',
    category: 'culture',
    question: 'Which cultures or regions inspire your style?',
    description: 'Think about fashion, art, and lifestyle influences',
    options: [
      { id: 'japanese', text: 'Japanese Minimalism', value: 'japanese' },
      { id: 'scandinavian', text: 'Scandinavian Simplicity', value: 'scandinavian' },
      { id: 'french', text: 'French Elegance', value: 'french' },
      { id: 'italian', text: 'Italian Luxury', value: 'italian' },
      { id: 'korean', text: 'Korean Innovation', value: 'korean' },
      { id: 'african', text: 'African Heritage', value: 'african' },
      { id: 'latin', text: 'Latin Vibrancy', value: 'latin' },
      { id: 'middle-eastern', text: 'Middle Eastern Opulence', value: 'middle-eastern' },
      { id: 'british', text: 'British Classic', value: 'british' },
      { id: 'american', text: 'American Casual', value: 'american' }
    ],
    required: false
  },

  // Personality Expression
  {
    id: 'personality-traits',
    type: 'drag-rank',
    category: 'personality',
    question: 'Rank these personality traits by how much they influence your style',
    description: 'Drag to reorder from most influential (top) to least influential (bottom)',
    options: [
      { id: 'confidence', text: 'Confidence', value: 'confidence' },
      { id: 'creativity', text: 'Creativity', value: 'creativity' },
      { id: 'authenticity', text: 'Authenticity', value: 'authenticity' },
      { id: 'comfort', text: 'Comfort', value: 'comfort' },
      { id: 'status', text: 'Status', value: 'status' },
      { id: 'individuality', text: 'Individuality', value: 'individuality' },
      { id: 'practicality', text: 'Practicality', value: 'practicality' }
    ],
    required: true
  }
];