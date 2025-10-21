/**
 * LOOP™ Licensed Highlights Marketplace
 * Discover, license, and remix top-tier memory assets
 */

import React, { useState } from 'react';
import {
  Store,
  Search,
  SlidersHorizontal,
  TrendingUp,
  Award,
  Star,
  MapPin,
  Tag,
  DollarSign,
  Eye,
  Heart,
  FileText,
  Zap,
  Crown,
  Filter,
  ChevronDown,
  Sparkles,
  Globe,
  Users,
} from 'lucide-react';

interface MarketplaceListing {
  id: string;
  listingNumber: string;
  memoryName: string;
  memoryType: string;
  thumbnailUrl: string;
  ownerName: string;
  ownerVerified: boolean;
  looprank: number;
  tier: string;
  tierEmoji: string;
  tierLabel: string;
  licensingPrice: number;
  styleNodes: string[];
  culturalTags: string[];
  category: string;
  originRegion: string;
  influenceRegions: string[];
  totalClones: number;
  totalRemixes: number;
  remixCountries: number;
  viewsCount: number;
  favoritesCount: number;
  isFeatured: boolean;
  matchScore?: number;
  licensingTypes: string[];
  culturalLineage: string;
  pastReach: number;
  cloneConversionRate: number;
  monetizationHistory: number;
}

type FilterCategory = 'all' | 'timeless' | 'high_impact' | 'trending' | 'affordable';
type LicensingType = 'remix_only' | 'commercial_use' | 'resale_rights' | 'all_rights';
type CategoryFilter = 'all' | 'fashion' | 'travel' | 'food' | 'music' | 'moments';
type SortOption = 'looprank_desc' | 'price_asc' | 'price_desc' | 'trending' | 'match_score';

export default function LicensingMarketplace() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [sortBy, setSortBy] = useState<SortOption>('looprank_desc');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedTiers, setSelectedTiers] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [selectedStyleNodes, setSelectedStyleNodes] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<CategoryFilter[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedLicenseTypes, setSelectedLicenseTypes] = useState<LicensingType[]>([]);
  const [selectedListing, setSelectedListing] = useState<MarketplaceListing | null>(null);
  const [showLicensingModal, setShowLicensingModal] = useState(false);
  const [showMetrics, setShowMetrics] = useState<string | null>(null);

  const listings: MarketplaceListing[] = [
    {
      id: '1',
      listingNumber: 'MKT-20251004-0001',
      memoryName: 'City Core 2023',
      memoryType: 'folder',
      thumbnailUrl: '',
      ownerName: 'Maya Chen',
      ownerVerified: true,
      looprank: 91,
      tier: 'tier_s',
      tierEmoji: '🌟',
      tierLabel: 'Timeless IP',
      licensingPrice: 68.85,
      styleNodes: ['Clean Fit', 'Urban Minimal'],
      culturalTags: ['New York', 'Contemporary'],
      category: 'fashion',
      originRegion: 'New York',
      influenceRegions: ['New York', 'Paris', 'Tokyo', 'Seoul'],
      totalClones: 23,
      totalRemixes: 5,
      remixCountries: 3,
      viewsCount: 1847,
      favoritesCount: 234,
      isFeatured: true,
      matchScore: 9.2,
      licensingTypes: ['remix_only', 'commercial_use'],
      culturalLineage: 'Cloned 23x — Remix path includes 3 countries',
      pastReach: 45230,
      cloneConversionRate: 8.5,
      monetizationHistory: 1823.50,
    },
    {
      id: '2',
      listingNumber: 'MKT-20251004-0002',
      memoryName: 'Quiet Luxury NYE',
      memoryType: 'folder',
      thumbnailUrl: '',
      ownerName: 'Sofia Rodriguez',
      ownerVerified: true,
      looprank: 88,
      tier: 'tier_a',
      tierEmoji: '🔁',
      tierLabel: 'High Influence',
      licensingPrice: 57.20,
      styleNodes: ['Quiet Luxury', 'Elegant'],
      culturalTags: ['Paris', 'Luxury'],
      category: 'fashion',
      originRegion: 'Paris',
      influenceRegions: ['Paris', 'Milan', 'London'],
      totalClones: 19,
      totalRemixes: 4,
      remixCountries: 2,
      viewsCount: 1523,
      favoritesCount: 198,
      isFeatured: true,
      matchScore: 8.8,
      licensingTypes: ['remix_only', 'commercial_use', 'resale_rights'],
      culturalLineage: 'Cloned 19x — Remix path includes 2 countries',
      pastReach: 38150,
      cloneConversionRate: 7.2,
      monetizationHistory: 1245.30,
    },
    {
      id: '3',
      listingNumber: 'MKT-20251004-0003',
      memoryName: 'Tokyo Minimalist',
      memoryType: 'folder',
      thumbnailUrl: '',
      ownerName: 'Yuki Tanaka',
      ownerVerified: true,
      looprank: 82,
      tier: 'tier_a',
      tierEmoji: '🔁',
      tierLabel: 'High Influence',
      licensingPrice: 53.30,
      styleNodes: ['Tokyo Streetwear', 'Minimalist'],
      culturalTags: ['Tokyo', 'Minimalist', 'Tech'],
      category: 'fashion',
      originRegion: 'Tokyo',
      influenceRegions: ['Tokyo', 'Seoul', 'Shanghai'],
      totalClones: 15,
      totalRemixes: 3,
      remixCountries: 2,
      viewsCount: 1289,
      favoritesCount: 167,
      isFeatured: false,
      matchScore: 8.5,
      licensingTypes: ['remix_only'],
      culturalLineage: 'Cloned 15x — Remix path includes 2 countries',
      pastReach: 28670,
      cloneConversionRate: 6.8,
      monetizationHistory: 892.75,
    },
    {
      id: '4',
      listingNumber: 'MKT-20251004-0004',
      memoryName: 'Afro Tech Luxe',
      memoryType: 'folder',
      thumbnailUrl: '',
      ownerName: 'Amara Okafor',
      ownerVerified: true,
      looprank: 86,
      tier: 'tier_a',
      tierEmoji: '🔁',
      tierLabel: 'High Influence',
      licensingPrice: 55.90,
      styleNodes: ['Afro Tech', 'Luxury'],
      culturalTags: ['Lagos', 'Tech', 'African Diaspora'],
      category: 'fashion',
      originRegion: 'Lagos',
      influenceRegions: ['Lagos', 'Nairobi', 'London', 'New York'],
      totalClones: 17,
      totalRemixes: 6,
      remixCountries: 4,
      viewsCount: 1645,
      favoritesCount: 212,
      isFeatured: true,
      matchScore: 9.1,
      licensingTypes: ['commercial_use', 'resale_rights'],
      culturalLineage: 'Cloned 17x — Remix path includes 4 countries',
      pastReach: 42340,
      cloneConversionRate: 9.2,
      monetizationHistory: 1567.80,
    },
    {
      id: '5',
      listingNumber: 'MKT-20251004-0005',
      memoryName: 'Red Beret Paris',
      memoryType: 'folder',
      thumbnailUrl: '',
      ownerName: 'Claire Dubois',
      ownerVerified: false,
      looprank: 76,
      tier: 'tier_a',
      tierEmoji: '🔁',
      tierLabel: 'High Influence',
      licensingPrice: 49.40,
      styleNodes: ['Parisian Chic', 'Vintage'],
      culturalTags: ['Paris', 'Vintage', 'Classic'],
      category: 'fashion',
      originRegion: 'Paris',
      influenceRegions: ['Paris', 'Montreal'],
      totalClones: 12,
      totalRemixes: 2,
      remixCountries: 1,
      viewsCount: 892,
      favoritesCount: 134,
      isFeatured: false,
      matchScore: 7.8,
      licensingTypes: ['remix_only'],
      culturalLineage: 'Cloned 12x — Remix path includes 1 country',
      pastReach: 18560,
      cloneConversionRate: 5.4,
      monetizationHistory: 567.20,
    },
  ];

  const filterCategories = [
    { id: 'all', label: 'All Memories', icon: <Store className="w-4 h-4" /> },
    { id: 'timeless', label: 'Timeless IP', icon: <Crown className="w-4 h-4" />, description: 'Tier S • LOOPRank 90+' },
    { id: 'high_impact', label: 'High Impact', icon: <Award className="w-4 h-4" />, description: 'Tier S & A • LOOPRank 75+' },
    { id: 'trending', label: 'Trending Now', icon: <TrendingUp className="w-4 h-4" />, description: 'Rising cultural moments' },
    { id: 'affordable', label: 'Budget Friendly', icon: <DollarSign className="w-4 h-4" />, description: 'Under $50' },
  ];

  const filteredListings = listings
    .filter((listing) => {
      if (activeFilter === 'timeless') return listing.tier === 'tier_s';
      if (activeFilter === 'high_impact') return listing.looprank >= 75;
      if (activeFilter === 'trending') return listing.viewsCount > 1200;
      if (activeFilter === 'affordable') return listing.licensingPrice < 50;
      return true;
    })
    .filter((listing) => {
      if (searchQuery) {
        return (
          listing.memoryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          listing.styleNodes.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
          listing.culturalTags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
        );
      }
      return true;
    })
    .filter((listing) => {
      if (selectedTiers.length > 0) {
        return selectedTiers.includes(listing.tier);
      }
      return true;
    })
    .filter((listing) => {
      return listing.licensingPrice >= priceRange[0] && listing.licensingPrice <= priceRange[1];
    })
    .sort((a, b) => {
      if (sortBy === 'looprank_desc') return b.looprank - a.looprank;
      if (sortBy === 'price_asc') return a.licensingPrice - b.licensingPrice;
      if (sortBy === 'price_desc') return b.licensingPrice - a.licensingPrice;
      if (sortBy === 'trending') return b.viewsCount - a.viewsCount;
      if (sortBy === 'match_score') return (b.matchScore || 0) - (a.matchScore || 0);
      return 0;
    });

  const featuredListings = listings.filter((l) => l.isFeatured).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
            <Store className="w-8 h-8 text-blue-600" />
            LOOP™ Licensed Highlights
          </h1>
          <p className="text-gray-600">Discover and license top-tier cultural memory assets</p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg">
          <Sparkles className="w-5 h-5 text-purple-600" />
          <div>
            <div className="text-xs text-gray-600">Powered by</div>
            <div className="font-bold text-purple-900">TasteGraph × LOOPRank</div>
          </div>
        </div>
      </div>

      {/* Featured Section */}
      {featuredListings.length > 0 && (
        <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl border-2 border-yellow-300 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Crown className="w-6 h-6 text-yellow-600" />
            Featured This Week
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featuredListings.map((listing) => (
              <div
                key={listing.id}
                className="bg-white rounded-xl border-2 border-yellow-200 p-4 hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-3 flex items-center justify-center">
                  <div className="text-6xl">{listing.tierEmoji}</div>
                </div>

                <div className="mb-2">
                  <h3 className="font-bold text-gray-900">{listing.memoryName}</h3>
                  <p className="text-sm text-gray-600">by {listing.ownerName}</p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-green-600">${listing.licensingPrice}</span>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full">
                    FEATURED
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search & Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex gap-3 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by memory name, style, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none"
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 font-medium"
          >
            <SlidersHorizontal className="w-5 h-5" />
            Filters
            {(selectedTiers.length > 0 || priceRange[0] > 0 || priceRange[1] < 200) && (
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                {selectedTiers.length + (priceRange[0] > 0 || priceRange[1] < 200 ? 1 : 0)}
              </span>
            )}
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none font-medium"
          >
            <option value="looprank_desc">LOOPRank (High to Low)</option>
            <option value="match_score">Best Match</option>
            <option value="trending">Trending</option>
            <option value="price_asc">Price (Low to High)</option>
            <option value="price_desc">Price (High to Low)</option>
          </select>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="border-t border-gray-200 pt-4 space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Tiers</label>
              <div className="flex gap-2">
                {['tier_s', 'tier_a', 'tier_b', 'tier_c'].map((tier) => {
                  const emoji = tier === 'tier_s' ? '🌟' : tier === 'tier_a' ? '🔁' : tier === 'tier_b' ? '📎' : '🗃';
                  const label = tier === 'tier_s' ? 'Tier S' : tier === 'tier_a' ? 'Tier A' : tier === 'tier_b' ? 'Tier B' : 'Tier C';
                  const isSelected = selectedTiers.includes(tier);

                  return (
                    <button
                      key={tier}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedTiers(selectedTiers.filter((t) => t !== tier));
                        } else {
                          setSelectedTiers([...selectedTiers, tier]);
                        }
                      }}
                      className={`
                        px-4 py-2 rounded-lg border-2 font-medium transition-all
                        ${isSelected ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-700 hover:border-gray-300'}
                      `}
                    >
                      <span className="mr-1">{emoji}</span>
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Price Range: ${priceRange[0]} - ${priceRange[1]}
              </label>
              <input
                type="range"
                min="0"
                max="200"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
          </div>
        )}

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {filterCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id as FilterCategory)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all
                ${activeFilter === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}
              `}
            >
              {category.icon}
              <div className="text-left">
                <div className="text-sm font-bold">{category.label}</div>
                {category.description && (
                  <div className={`text-xs ${activeFilter === category.id ? 'text-blue-100' : 'text-gray-500'}`}>
                    {category.description}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>
          Showing <span className="font-bold text-gray-900">{filteredListings.length}</span> memories
        </span>
        {sortBy === 'match_score' && (
          <span className="flex items-center gap-1 text-purple-600 font-medium">
            <Sparkles className="w-4 h-4" />
            Personalized for your taste profile
          </span>
        )}
      </div>

      {/* Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredListings.map((listing) => (
          <div
            key={listing.id}
            className="bg-white rounded-xl border-2 border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all cursor-pointer overflow-hidden group"
          >
            {/* Thumbnail */}
            <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-8xl">{listing.tierEmoji}</div>
              </div>

              {listing.isFeatured && (
                <div className="absolute top-3 right-3 px-3 py-1 bg-yellow-500 text-white text-xs font-bold rounded-full shadow-lg">
                  FEATURED
                </div>
              )}

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <span className="px-3 py-1 bg-purple-600 rounded-full text-xs font-bold text-white shadow-lg">
                  {listing.tierEmoji} {listing.tierLabel}
                </span>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-blue-600 text-white rounded-full text-xs font-bold">
                    {listing.looprank}
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="mb-3">
                <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {listing.memoryName}
                </h3>
                <p className="text-sm text-gray-600">by {listing.ownerName}</p>
              </div>

              {/* Style Nodes */}
              <div className="flex flex-wrap gap-1 mb-3">
                {listing.styleNodes.map((style, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full"
                  >
                    {style}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 mb-3 text-xs text-gray-600">
                <div className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  <span>{listing.totalClones} clones</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  <span>{listing.viewsCount.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-3 h-3" />
                  <span>{listing.favoritesCount}</span>
                </div>
              </div>

              {/* Geographic */}
              <div className="flex items-center gap-1 mb-3 text-xs text-gray-600">
                <MapPin className="w-3 h-3" />
                <span>{listing.originRegion}</span>
                <span className="text-gray-400">→</span>
                <span>{listing.influenceRegions.length} regions</span>
              </div>

              {/* Price & Action */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <div>
                  <div className="text-xs text-gray-600">Licensing Price</div>
                  <div className="text-2xl font-bold text-green-600">${listing.licensingPrice.toFixed(2)}</div>
                </div>

                <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                  License
                </button>
              </div>

              {listing.matchScore && (
                <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between text-xs">
                  <span className="text-gray-600">Match Score</span>
                  <span className="font-bold text-purple-600">{listing.matchScore}/10</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredListings.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-2">
            <Search className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No memories found</h3>
          <p className="text-gray-600">Try adjusting your filters or search query</p>
        </div>
      )}
    </div>
  );
}
