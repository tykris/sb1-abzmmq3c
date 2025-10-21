import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Plane, Utensils, Music4, Heart, Home, Dumbbell, Film, Cpu, GraduationCap, PartyPopper, TrendingUp, Globe, Baby, Leaf } from 'lucide-react';

interface TasteFeedChannel {
  id: string;
  name: string;
  icon: any;
  gradient: string;
  imageUrl: string;
  engagementCount: string;
  trendingTag?: string;
}

interface TasteFeedsGridProps {
  onChannelClick: (channelId: string) => void;
}

const channels: TasteFeedChannel[] = [
  {
    id: 'all',
    name: 'All Channels',
    icon: Globe,
    gradient: 'from-gray-800 via-gray-700 to-gray-600',
    imageUrl: 'https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '12.8M',
    trendingTag: 'Curated Mix'
  },
  {
    id: 'fashion',
    name: 'Fashion & Style',
    icon: Sparkles,
    gradient: 'from-blue-500 via-rose-500 to-purple-500',
    imageUrl: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '2.4M',
    trendingTag: 'Trending'
  },
  {
    id: 'travel',
    name: 'Travel & Experiences',
    icon: Plane,
    gradient: 'from-blue-500 via-cyan-500 to-teal-500',
    imageUrl: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '1.8M'
  },
  {
    id: 'food',
    name: 'Food & Dining',
    icon: Utensils,
    gradient: 'from-orange-500 via-red-500 to-blue-500',
    imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '3.1M',
    trendingTag: 'Hot'
  },
  {
    id: 'music',
    name: 'Music & Performance',
    icon: Music4,
    gradient: 'from-purple-500 via-purple-500 to-red-500',
    imageUrl: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '1.5M'
  },
  {
    id: 'beauty',
    name: 'Beauty & Skincare',
    icon: Sparkles,
    gradient: 'from-red-500 via-purple-400 to-purple-500',
    imageUrl: 'https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '2.2M'
  },
  {
    id: 'home',
    name: 'Home & Interiors',
    icon: Home,
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
    imageUrl: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '1.3M'
  },
  {
    id: 'sports',
    name: 'Sports & Movement',
    icon: Dumbbell,
    gradient: 'from-green-500 via-emerald-500 to-teal-500',
    imageUrl: 'https://images.pexels.com/photos/2803158/pexels-photo-2803158.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '980K'
  },
  {
    id: 'culture',
    name: 'Culture & Entertainment',
    icon: Film,
    gradient: 'from-violet-500 via-purple-500 to-purple-500',
    imageUrl: 'https://images.pexels.com/photos/1579708/pexels-photo-1579708.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '1.6M'
  },
  {
    id: 'tech',
    name: 'Tech & Innovation',
    icon: Cpu,
    gradient: 'from-blue-500 via-cyan-400 to-teal-400',
    imageUrl: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '1.4M',
    trendingTag: 'Rising'
  },
  {
    id: 'education',
    name: 'Education & Ideas',
    icon: GraduationCap,
    gradient: 'from-amber-500 via-orange-500 to-red-500',
    imageUrl: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '890K'
  },
  {
    id: 'events',
    name: 'Events & Lifestyle',
    icon: PartyPopper,
    gradient: 'from-blue-500 via-rose-500 to-orange-500',
    imageUrl: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '1.1M'
  },
  {
    id: 'parenting',
    name: 'Parenting & Family',
    icon: Baby,
    gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
    imageUrl: 'https://images.pexels.com/photos/1648375/pexels-photo-1648375.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '950K'
  },
  {
    id: 'wellness',
    name: 'Wellness & Fitness',
    icon: Heart,
    gradient: 'from-green-400 via-emerald-500 to-teal-500',
    imageUrl: 'https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '1.7M'
  },
  {
    id: 'sustainable',
    name: 'Sustainable Living',
    icon: Leaf,
    gradient: 'from-green-500 via-lime-500 to-emerald-500',
    imageUrl: 'https://images.pexels.com/photos/3850512/pexels-photo-3850512.jpeg?auto=compress&cs=tinysrgb&w=800',
    engagementCount: '1.2M',
    trendingTag: 'Growing'
  }
];

export const TasteFeedsGrid: React.FC<TasteFeedsGridProps> = ({ onChannelClick }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {channels.map((channel, index) => {
        const IconComponent = channel.icon;
        return (
          <motion.button
            key={channel.id}
            onClick={() => onChannelClick(channel.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            {/* Background Image with Overlay */}
            <div className="relative h-72 overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${channel.imageUrl})` }}
              />

              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${channel.gradient} opacity-70 group-hover:opacity-80 transition-opacity duration-300`} />

              {/* Dark Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

              {/* Trending Badge */}
              {channel.trendingTag && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className="absolute top-4 left-4 flex items-center gap-1.5 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-3 py-1.5"
                >
                  <TrendingUp className="w-3.5 h-3.5 text-white" />
                  <span className="text-xs font-semibold text-white">{channel.trendingTag}</span>
                </motion.div>
              )}

              {/* Icon */}
              <motion.div
                className="absolute top-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 12, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <IconComponent className="w-6 h-6 text-white drop-shadow-lg" />
              </motion.div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white drop-shadow-lg group-hover:scale-105 transition-transform duration-300">
                    {channel.name}
                  </h3>

                  {/* Engagement Count */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-3 py-1">
                      <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-xs font-medium text-white">{channel.engagementCount} exploring</span>
                    </div>
                  </div>

                  {/* Hover Arrow */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="absolute bottom-6 right-6 w-10 h-10 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center"
                  >
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.div>
                </div>
              </div>

              {/* Shimmer Effect on Hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: '-100%', opacity: 0 }}
                whileHover={{ x: '100%', opacity: 1 }}
                transition={{ duration: 0.6 }}
              />
            </div>
          </motion.button>
        );
      })}
    </div>
  );
};
