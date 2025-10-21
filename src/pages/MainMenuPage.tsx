import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TasteFeedsGrid } from '../components/TasteFeedsGrid';
import {
  Bell,
  Calendar as CalendarDays,
  Calendar,
  Download,
  ChevronRight,
  Compass,
  Globe,
  Heart,
  Home,
  Image as ImageIcon,
  Layers,
  ListChecks,
  MapPin,
  MessageSquare,
  Mic,
  Music4,
  Palette,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  TimerReset,
  Wallet,
  Camera,
  Store,
  Brain,
  Coins,
  Package,
  TrendingUp,
  Handshake,
  Folder,
  DollarSign,
  Award,
  Clock,
  Grid2x2 as Grid,
  BarChart3,
  Receipt,
  RefreshCw,
  Box,
  Plane,
  Utensils,
  Dumbbell,
  Film,
  Cpu,
  GraduationCap,
  PartyPopper,
  Lightbulb,
  FileEdit,
  CheckCircle,
  Infinity,
  GitBranch,
  PlayCircle,
  FileText,
  Video,
  Shirt,
  Glasses,
  User,
  BookOpen,
  Leaf,
  Lock,
  Ruler,
  Network,
  Zap,
  Key,
  Target,
  Users,
  MessageCircle,
  UserPlus,
  CalendarPlus,
  Repeat,
  TabletSmartphone,
  Map,
  Eye,
  History,
  ShoppingCart,
  Upload,
  Lightbulb as LightbulbIcon,
  Building2,
  Megaphone,
  BadgeCheck,
  LineChart,
  Activity,
  Gauge,
  Globe2,
  Share2,
  UserCircle,
  Palette as PaletteIcon,
  Languages,
  HelpCircle,
  FileText as FileTextIcon,
  Info,
  Beaker,
  ArrowLeftRight,
} from "lucide-react";

import { useAppContext } from "../context/AppContext";
import { useLOOPRank } from "../hooks/useLOOPRank";
import { SmartShortcutsLaneEnhanced } from "../components/SmartShortcutsLaneEnhanced";

interface MainMenuPageProps {
  onPageChange: (page: string, feedCategory?: string) => void;
}

export type Skin = "minimal" | "bold" | "neon";

interface LaneItem {
  name: string;
  icon: any;
  to: string;
  badge?: string;
  feedCategory?: string;
}

interface Lane {
  title: string;
  icon: any;
  items: LaneItem[];
}

export default function MainMenuPage({ onPageChange }: MainMenuPageProps) {
  const { state } = useAppContext();
  const { calculateLOOPRank } = useLOOPRank();
  const user = state.user;
  const name = user?.name || "User";

  const [loc, setLoc] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('mainMenuLocation');
      if (saved) return JSON.parse(saved);
    }
    return {
      city: "Melbourne",
      country: "Australia",
      timezone: "Australia/Melbourne"
    };
  });
  const [show24h, setShow24h] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('mainMenuShow24h');
      if (saved) return JSON.parse(saved);
    }
    return true;
  });
  const [compact, setCompact] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('mainMenuCompact');
      if (saved) return JSON.parse(saved);
    }
    return false;
  });
  const [skin, setSkin] = useState<Skin>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('mainMenuSkin');
      if (saved) return saved as Skin;
    }
    return "minimal";
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const beep = (freq = 420, dur = 0.06) => {
    if (typeof window === "undefined") return;
    try {
      audioCtxRef.current = audioCtxRef.current || new (window.AudioContext as any)();
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.value = 0.03;
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      setTimeout(() => osc.stop(), dur * 1000);
    } catch {}
  };

  const haptic = (pattern: number | number[] = [5]) => {
    if (navigator?.vibrate) navigator.vibrate(pattern as any);
  };

  const now = useMemo(() => new Date(), []);
  const timeText = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(undefined, {
        hour: "2-digit",
        minute: "2-digit",
        hour12: !show24h,
        timeZone: loc.timezone,
      }).format(now);
    } catch {
      return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
  }, [loc.timezone, now, show24h]);

  const dateText = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(undefined, {
        weekday: "long",
        month: "long",
        day: "2-digit",
        timeZone: loc.timezone,
      }).format(now);
    } catch {
      return now.toDateString();
    }
  }, [loc.timezone, now]);

  const [tasteRank, setTasteRank] = useState<number | null>(null);
  const [cloneTree, setCloneTree] = useState<number | null>(null);
  const [walletBalance, setWalletBalance] = useState<number | null>(null);
  const [todayHangouts, setTodayHangouts] = useState<string[]>([]);

  useEffect(() => {
    const t = setTimeout(async () => {
      const rank = await calculateLOOPRank('folder', 'demo-folder-id', 'current-user');
      setTasteRank(Math.round(rank.total));
      setCloneTree(1204);
      setWalletBalance(1920);
      setTodayHangouts(["Melbourne Fashion Walk • 7:00 PM", "Creator Clinic • 9:30 PM"]);
    }, 400);
    return () => clearTimeout(t);
  }, [calculateLOOPRank]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('mainMenuLocation', JSON.stringify(loc));
    }
  }, [loc]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('mainMenuShow24h', JSON.stringify(show24h));
    }
  }, [show24h]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('mainMenuCompact', JSON.stringify(compact));
    }
  }, [compact]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('mainMenuSkin', skin);
    }
  }, [skin]);

  const notifications = [
    { id: 1, title: "Taste Trial unlock", body: "PRADA Mini Red — early access granted.", icon: Sparkles },
    { id: 2, title: "New Peer Review", body: "Ava left a high-cred review on your folder.", icon: ShieldCheck },
    { id: 3, title: "Clone Tree growth", body: "+42 clones on 'City Clean Lines' in the last 24h.", icon: Layers },
  ];

  const userTopGenres = user?.tasteProfile?.preferences?.genres || ["Fashion & Style", "Travel", "Food & Dining"];

  const myGenres: Lane = {
    title: "My Genres",
    icon: Palette,
    items: userTopGenres.slice(0, 6).map((g: string) => ({
      name: g,
      icon: Star,
      to: `feed-genre-${slugify(g)}`
    })),
  };

  const [unreadDMs] = useState(3);

  const baseLanes: Lane[] = useMemo(() => [
    {
      title: "🏠 Core Hubs",
      icon: Home,
      items: [
        { name: "Home Dashboard", icon: Home, to: "feed" },
        { name: "Daily Notifications", icon: Bell, to: "feed" },
        { name: "Calendar / Hangouts", icon: CalendarDays, to: "feed" },
        { name: "Messages & Conversations", icon: MessageSquare, to: "feed" },
        { name: "Global Search", icon: Search, to: "feed" },
      ],
    },
    {
      title: "🌍 Cultural Hub",
      icon: Globe2,
      items: [
        { name: "Cultural Sensitivity Dashboard", icon: Globe2, to: "cultural-sensitivity" },
        { name: "Cultural Education", icon: BookOpen, to: "cultural-sensitivity" },
        { name: "Ambassador Program", icon: Award, to: "cultural-sensitivity" },
        { name: "Cultural Validation", icon: ShieldCheck, to: "cultural-sensitivity" },
        { name: "Culture Tokens™", icon: Coins, to: "wallet" },
        { name: "Cultural Context AI", icon: Brain, to: "cultural-sensitivity" },
        { name: "Region Explorer", icon: MapPin, to: "discover" },
        { name: "Cultural Calendar", icon: CalendarDays, to: "cultural-sensitivity" },
      ],
    },
    {
      title: "🌤️ Seasonal Hub™",
      icon: CalendarDays,
      items: [
        { name: "Seasonal Hub Overview", icon: CalendarDays, to: "seasonal-hub", badge: "NEW" },
        { name: "Vacation Season", icon: Plane, to: "seasonal-hub" },
        { name: "Wedding Week", icon: Heart, to: "seasonal-hub" },
        { name: "Festival Fits", icon: PartyPopper, to: "seasonal-hub" },
        { name: "Modest Style Month", icon: Shirt, to: "seasonal-hub" },
        { name: "Home Reset Season", icon: Home, to: "seasonal-hub" },
        { name: "Back to School", icon: BookOpen, to: "seasonal-hub" },
        { name: "4-Tap Personalization", icon: Sparkles, to: "seasonal-hub", badge: "AI" },
        { name: "Budget & Constraints", icon: DollarSign, to: "seasonal-hub" },
      ],
    },
    {
      title: "📅 FinePOSEY Calendar™",
      icon: CalendarDays,
      items: [
        { name: "Calendar Overview", icon: CalendarDays, to: "calendar", badge: "NEW" },
        { name: "My Events", icon: Calendar, to: "calendar" },
        { name: "Hold Requests", icon: Clock, to: "calendar" },
        { name: "Date Availability", icon: CheckCircle, to: "calendar" },
        { name: "Export Calendar (.ics)", icon: Download, to: "calendar" },
        { name: "Upcoming Events", icon: Bell, to: "calendar" },
        { name: "Event Planning", icon: Sparkles, to: "calendar", badge: "AI" },
      ],
    },
    {
      title: "🎨 Taste Feeds",
      icon: Palette,
      items: [
        { name: "All Taste Feeds", icon: Palette, to: "feeds", badge: "HUB" },
        { name: "Fashion & Style", icon: Sparkles, to: "feeds", feedCategory: "fashion" },
        { name: "Travel & Experiences", icon: Plane, to: "feeds", feedCategory: "travel" },
        { name: "Home & Decor", icon: Home, to: "feeds", feedCategory: "home-decor" },
        { name: "Wellness & Fitness", icon: Dumbbell, to: "feeds", feedCategory: "wellness" },
        { name: "Beauty & Skincare", icon: Heart, to: "feeds", feedCategory: "beauty" },
        { name: "Food & Dining", icon: Utensils, to: "feeds", feedCategory: "food" },
        { name: "Parenting & Family", icon: Users, to: "feeds", feedCategory: "parenting" },
        { name: "Events & Lifestyle", icon: PartyPopper, to: "feeds", feedCategory: "events" },
        { name: "Arts & Culture", icon: Film, to: "feeds", feedCategory: "culture" },
        { name: "Music & Performance", icon: Music4, to: "feeds", feedCategory: "music" },
        { name: "Tech & Innovation", icon: Cpu, to: "feeds", feedCategory: "tech" },
        { name: "Sports & Movement", icon: TrendingUp, to: "feeds", feedCategory: "sports" },
        { name: "Learning & Growth", icon: BookOpen, to: "feeds", feedCategory: "education" },
        { name: "Sustainable Living", icon: Leaf, to: "feeds", feedCategory: "sustainable" },
      ],
    },
    {
      title: "TasteRank Highlights",
      icon: Star,
      items: [
        { name: "Today's Top", icon: Star, to: "feed" },
        { name: "Peer Picks", icon: Heart, to: "feed" },
        { name: "Clone Capsule", icon: Package, to: "feed" },
        { name: "Taste Trials", icon: Sparkles, to: "feed" },
        { name: "TrendMap™ Snapshots", icon: MapPin, to: "feed" },
        { name: "Wardrobe Capsules", icon: Shirt, to: "feed" },
        { name: "Highlight Folders", icon: Folder, to: "feed" },
        { name: "Peer Reviews", icon: Star, to: "feed" },
        { name: "Conversations", icon: MessageCircle, to: "feed" },
        { name: "Clone Tree Highlights", icon: GitBranch, to: "feed" },
        { name: "Brand Spotlights", icon: Award, to: "feed" },
        { name: "Taste Search Spotlight", icon: Search, to: "feed" },
        { name: "POV Stories", icon: Video, to: "feed" },
        { name: "Style Node Showcase", icon: Award, to: "feed" },
        { name: "TrendMap™ Explorer", icon: Compass, to: "discover" },
      ],
    },
    {
      title: "🎥 Creation & Folder System",
      icon: Video,
      items: [
        { name: "Upload Content", icon: Upload, to: "feed", badge: "NEW" },
        { name: "Create Highlight", icon: Camera, to: "feed" },
        { name: "Create Folder", icon: Plus, to: "feed" },
        { name: "My Folders", icon: Layers, to: "feed" },
        { name: "Drafts", icon: FileEdit, to: "feed" },
        { name: "Published", icon: CheckCircle, to: "feed" },
        { name: "Evergreen", icon: Infinity, to: "feed" },
        { name: "Clone Tree™ View", icon: GitBranch, to: "feed" },
        { name: "Visual Ancestry", icon: Layers, to: "feed" },
        { name: "Remix Lineage", icon: GitBranch, to: "feed" },
        { name: "Memory Replay", icon: PlayCircle, to: "loop" },
        { name: "Folder Licensing Dashboard", icon: FileText, to: "marketplace" },
        { name: "Smart Folder Contract™", icon: Award, to: "marketplace" },
      ],
    },
    {
      title: "👗 Style & Personal Identity",
      icon: Shirt,
      items: [
        { name: "Wardrobe AI™", icon: Shirt, to: "storefronts" },
        { name: "Closet Overview", icon: Layers, to: "storefronts" },
        { name: "Outfit Matching", icon: Sparkles, to: "feed" },
        { name: "Smart Recommendations", icon: Lightbulb, to: "feed" },
        { name: "Style Node Registry™", icon: Award, to: "feed" },
        { name: "Owned Style Nodes", icon: Package, to: "feed" },
        { name: "Style Node NFT Certificates", icon: Award, to: "nft-certificates" },
        { name: "Lookbook Builder", icon: BookOpen, to: "feed" },
        { name: "Dispute & Licensing Tools", icon: ShieldCheck, to: "marketplace" },
        { name: "Fit Assist", icon: Ruler, to: "feed" },
        { name: "Face Pin™ Dashboard", icon: Lock, to: "face-pin" },
        { name: "Face Pin™ KPI Analytics", icon: BarChart3, to: "facepin-kpi", badge: "NEW" },
        { name: "Face Pin™ Consent Tickets", icon: CheckCircle, to: "face-pin" },
        { name: "Face Pin™ Attribution Graph", icon: GitBranch, to: "face-pin" },
        { name: "Face Pin™ Presence Score", icon: TrendingUp, to: "face-pin" },
        { name: "Taste Lab", icon: Sparkles, to: "taste-lab" },
        { name: "AI Recommendations", icon: Brain, to: "ai-recommendations", badge: "AI" },
      ],
    },
    {
      title: "🧭 Discovery & Cultural Memory",
      icon: Compass,
      items: [
        { name: "TrendMap™", icon: Map, to: "discover" },
        { name: "City / Region Explorer", icon: MapPin, to: "discover" },
        { name: "Live Cultural Snapshots", icon: Eye, to: "discover" },
        { name: "Trending Style Nodes", icon: TrendingUp, to: "discover" },
        { name: "LOOP™ Memory Graph", icon: Brain, to: "loop" },
        { name: "Clone Ancestry View", icon: GitBranch, to: "feed" },
        { name: "Memory Replay", icon: History, to: "loop" },
        { name: "Memory Licensing", icon: Award, to: "marketplace" },
        { name: "Suggested Licensing Opportunities", icon: LightbulbIcon, to: "marketplace" },
        { name: "Clone Commerce™ Tracker", icon: ShoppingCart, to: "marketplace" },
        { name: "Cultural Overlay™ View", icon: Clock, to: "discover" },
      ],
    },
    {
      title: "🧠 Personalization Systems",
      icon: Brain,
      items: [
        { name: "Taste AI™", icon: Sparkles, to: "taste-lab" },
        { name: "Taste Profile Settings", icon: Settings, to: "taste-lab" },
        { name: "Taste Feedback Loop", icon: Zap, to: "taste-lab" },
        { name: "Peer Review Trust Graph", icon: Network, to: "feed" },
        { name: "LOOPRank™ Dashboard", icon: Award, to: "looprank" },
        { name: "Scoring Logic", icon: Target, to: "looprank" },
        { name: "Licensing Tiers", icon: Layers, to: "marketplace" },
        { name: "TasteGraph™ Engine", icon: Brain, to: "taste-lab" },
        { name: "TASTE API Licensing Portal", icon: Key, to: "marketplace" },
      ],
    },
    {
      title: "LOOP™ Memory",
      icon: Brain,
      items: [
        { name: "LOOP Dashboard", icon: Brain, to: "loop" },
        { name: "LOOPRank™", icon: Award, to: "looprank" },
        { name: "Memory Palace", icon: Clock, to: "pov-memory-palace" },
      ],
    },
    {
      title: "💰 Monetization & Commerce",
      icon: ShoppingBag,
      items: [
        { name: "Creator Earnings", icon: DollarSign, to: "earnings" },
        { name: "Earnings Dashboard", icon: BarChart3, to: "earnings" },
        { name: "Wallet", icon: Wallet, to: "wallet" },
        { name: "Send Invoice", icon: Receipt, to: "wallet", badge: "NEW" },
        { name: "Balance & Payouts", icon: Receipt, to: "wallet" },
        { name: "Culture Tokens™", icon: Coins, to: "wallet" },
        { name: "Taste Token Exchange", icon: ArrowLeftRight, to: "token-exchange" },
        { name: "Shop Marketplace", icon: ShoppingBag, to: "marketplace-enhanced" },
        { name: "My Orders", icon: Package, to: "orders" },
        { name: "My Wishlist", icon: Heart, to: "wishlist" },
        { name: "Commerce Catalogue™", icon: Box, to: "marketplace" },
        { name: "Clone Capsule", icon: Package, to: "marketplace" },
        { name: "Licensing Marketplace", icon: Award, to: "marketplace" },
        { name: "Brand Partnerships", icon: Handshake, to: "wallet" },
        { name: "Affiliate Shopping", icon: TrendingUp, to: "marketplace" },
        { name: "Resale & Transfers", icon: RefreshCw, to: "marketplace" },
        { name: "Folder Earnings", icon: Folder, to: "wallet" },
        { name: "LOOP Earnings", icon: Brain, to: "wallet" },
        { name: "Storefronts", icon: Store, to: "storefronts" },
      ],
    },
    {
      title: "🧩 Brand & B2B Tools",
      icon: Building2,
      items: [
        { name: "Brand Portal", icon: Building2, to: "storefronts" },
        { name: "Campaign Manager", icon: Megaphone, to: "campaign-manager" },
        { name: "Handle & IP Verification", icon: BadgeCheck, to: "handle-ip" },
        { name: "Product Onboarding", icon: Upload, to: "storefronts" },
        { name: "Insights Dashboard", icon: LineChart, to: "storefronts" },
        { name: "B2B Trend Dashboard", icon: Activity, to: "storefronts" },
        { name: "Clone ROI", icon: DollarSign, to: "clone-roi" },
        { name: "Trend Velocity", icon: Gauge, to: "trend-velocity" },
        { name: "Geo Performance", icon: Globe2, to: "storefronts" },
        { name: "Ad Platform Dashboard", icon: BarChart3, to: "storefronts" },
        { name: "Taste-Qualified Impressions (TQI)", icon: Target, to: "tqi" },
        { name: "Ad Personalization Settings", icon: Settings, to: "ad-personalization" },
        { name: "Peer Influence Metrics", icon: Share2, to: "storefronts" },
        { name: "Multi-Storefront Manager", icon: Store, to: "storefronts" },
        { name: "Cultural Analytics Pro", icon: Globe, to: "cultural-analytics-pro", badge: "PRO" },
      ],
    },
    {
      title: "🌍 Community & Interaction",
      icon: Users,
      items: [
        { name: "CONVERSATIONS", icon: MessageCircle, to: "feed" },
        { name: "Cliques / Clique+", icon: Users, to: "feed" },
        { name: "Peer Reviews", icon: Star, to: "feed" },
        { name: "Hangouts™", icon: CalendarDays, to: "feed" },
        { name: "Upcoming Events", icon: CalendarDays, to: "feed" },
        { name: "Create Hangout", icon: CalendarPlus, to: "feed" },
        { name: "Post-Hangout Monetization", icon: DollarSign, to: "wallet" },
        { name: "CatchUp™", icon: Repeat, to: "feed" },
        { name: "Reconnect with Peers", icon: UserPlus, to: "feed" },
        { name: "Intent Tabs", icon: TabletSmartphone, to: "feed" },
        { name: `Messenger${unreadDMs ? ` (${unreadDMs})` : ''}`, icon: MessageSquare, to: "feed" },
      ],
    },
    {
      title: "Media",
      icon: Music4,
      items: [
        { name: "Live & Audio", icon: Music4, to: "feed" },
        { name: "Replays", icon: TimerReset, to: "feed" },
        { name: "Press Kit", icon: ImageIcon, to: "profile" },
      ],
    },
    {
      title: "🧾 Settings & System",
      icon: Settings,
      items: [
        { name: "Profile & Skin", icon: UserCircle, to: "profile" },
        { name: "Minimal / Bold / Neon", icon: PaletteIcon, to: "profile" },
        { name: "Notifications & Preferences", icon: Bell, to: "settings" },
        { name: "Privacy & Security", icon: Lock, to: "settings" },
        { name: "Location / Timezone", icon: MapPin, to: "settings" },
        { name: "Language & Localization", icon: Languages, to: "settings" },
        { name: "Activate Platform", icon: Zap, to: "data-connect", badge: "NEW" },
        { name: "System Tests", icon: Activity, to: "system-test", badge: "TOOLS" },
        { name: "FinePOSEY Labs", icon: Beaker, to: "labs" },
        { name: "Support / Help Center", icon: HelpCircle, to: "support" },
        { name: "Legal / Terms / Licensing Policies", icon: FileTextIcon, to: "legal" },
        { name: "About FinePOSEY (Cultural OS)", icon: Info, to: "profile" },
      ],
    },
  ], [unreadDMs]);

  const lanes: Lane[] = useMemo(() => [myGenres, ...baseLanes], [myGenres, baseLanes]);
  const skinClasses = useMemo(() => getSkinClasses(skin), [skin]);

  return (
    <div className={`min-h-screen ${skinClasses.pageBg} ${skinClasses.text}`}
      onClick={() => { haptic([2]); }}
    >
      {/* Animated Background (only for minimal skin) */}
      {skin === "minimal" && (
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50 opacity-30" />
          <div className="absolute inset-0">
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-gradient-to-br from-blue-400 to-purple-400 opacity-20"
                style={{
                  width: Math.random() * 6 + 2 + 'px',
                  height: Math.random() * 6 + 2 + 'px',
                  left: Math.random() * 100 + '%',
                  top: Math.random() * 100 + '%',
                  animation: `float ${Math.random() * 10 + 10}s infinite ease-in-out`,
                  animationDelay: Math.random() * 5 + 's',
                }}
              />
            ))}
          </div>
        </div>
      )}

      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`sticky top-0 z-40 backdrop-blur-xl ${skinClasses.headerBg}`}
      >
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center gap-3">
          <LogoMark skin={skin} />

          <VoiceButton skin={skin} onPress={() => { beep(); haptic([8, 2, 8]); }} />

          <div className="flex items-center gap-3">
            <Select value={skin} onValueChange={(v) => setSkin(v as Skin)}>
              <SelectTrigger className={`w-[130px] ${skinClasses.select}`}>
                <SelectValue placeholder="Skin" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="minimal">Minimal</SelectItem>
                <SelectItem value="bold">Bold</SelectItem>
                <SelectItem value="neon">Neon</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="secondary" className={`${skinClasses.button}`}>
              <Settings className={`h-4 w-4 mr-2 ${skin === 'minimal' ? 'text-gray-900' : 'text-white'}`}/> Settings
            </Button>
            <Avatar className={`${skinClasses.avatar}`}>
              <AvatarImage src="" alt={name} />
              <AvatarFallback>{name.slice(0,1).toUpperCase()}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </motion.header>

      <section className="mx-auto max-w-7xl px-4 pt-8 pb-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <Card className={`${skinClasses.card} col-span-2`}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Welcome back, {name}.</CardTitle>
                <p className="opacity-90 font-medium mt-1">{dateText} • {timeText} <span className="opacity-80">({loc.city}, {loc.country})</span></p>
              </div>
              <Badge className={`${skinClasses.badge}`}>Your Cultural OS</Badge>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <QuickStat icon={Star} label="TasteRank" value={tasteRank==null?"—":String(tasteRank)} sub={tasteRank==null?"Loading…":"+4 today"} skin={skin} />
              <QuickStat icon={Layers} label="Clone Tree" value={cloneTree==null?"—":String(cloneTree)} sub={cloneTree==null?"Loading…":"clones total"} skin={skin} />
              <QuickStat icon={Wallet} label="Earnings" value={walletBalance==null?"—":`$${walletBalance}`} sub={walletBalance==null?"Loading…":"month to date"} skin={skin} />
            </CardContent>
          </Card>

          <Card className={`${skinClasses.card}`}>
            <CardHeader>
              <CardTitle>Location & Time</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className={`h-4 w-4 ${skin === 'minimal' ? 'text-gray-600' : 'text-white/70'}`} />
                <Input
                  value={`${loc.city}, ${loc.country}`}
                  onChange={(e) => {
                    const [c, cc] = e.target.value.split(",");
                    setLoc((prev) => ({ ...prev, city: (c||prev.city).trim(), country: (cc||prev.country).trim() }));
                  }}
                  className={`${skinClasses.input}`}
                />
              </div>
              <div className="flex items-center gap-2">
                <Globe className={`h-4 w-4 ${skin === 'minimal' ? 'text-gray-600' : 'text-white/70'}`} />
                <Input
                  value={loc.timezone}
                  onChange={(e) => setLoc((prev) => ({ ...prev, timezone: e.target.value }))}
                  className={`${skinClasses.input}`}
                />
              </div>
              <div className={`${skinClasses.toggleRow}`}>
                <span className="text-sm opacity-80">24‑hour time</span>
                <Switch checked={show24h} onCheckedChange={(v)=>{ setShow24h(v); beep(520,0.045); }} />
              </div>
              <div className={`${skinClasses.toggleRow}`}>
                <span className="text-sm opacity-80">Compact layout</span>
                <Switch checked={compact} onCheckedChange={(v)=>{ setCompact(v); haptic([4]); }} />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <Card className={`${skinClasses.card} col-span-2`}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2"><Bell className={`h-4 w-4 ${skin === 'minimal' ? 'text-gray-900' : 'text-white'}`}/> Daily Notifications</CardTitle>
              <Button variant="secondary" className={`${skinClasses.button} h-8 px-3`} onClick={()=>{beep(380,0.03); haptic([2]);}}>Mark all read</Button>
            </CardHeader>
            <CardContent className="space-y-2">
              <AnimatePresence>
                {notifications.map((n) => (
                  <motion.div
                    key={n.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className={`${skinClasses.listRow}`}
                    onClick={()=>{beep(600,0.04); haptic([6]);}}
                  >
                    <div className={`${skinClasses.iconWrap}`}>
                      <n.icon className={`h-5 w-5 ${skin === 'minimal' ? 'text-gray-700' : 'text-white'}`} />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{n.title}</div>
                      <div className="text-sm opacity-80">{n.body}</div>
                    </div>
                    <Button variant="ghost" className="opacity-80 hover:opacity-100" onClick={()=>{beep(700,0.04)}}>Open <ChevronRight className={`h-4 w-4 ml-1 ${skin === 'minimal' ? 'text-gray-600' : 'text-white/70'}`}/></Button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </CardContent>
          </Card>

          <Card className={`${skinClasses.card}`}>
            <CardHeader>
              <CardTitle>Today</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <MiniRow icon={CalendarDays} title={`${todayHangouts.length} Hangouts`} sub={todayHangouts[0] || "—"} skin={skin} />
              <MiniRow icon={ListChecks} title="3 Tasks" sub="Approve folder licensing request" skin={skin} />
              <MiniRow icon={Wallet} title="Payout queue" sub="$240 pending • 2 clears today" skin={skin} />
            </CardContent>
          </Card>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-6 pb-32 relative z-10">
        <SmartShortcutsLaneEnhanced
          userId={user?.id || null}
          onNavigate={(route) => {
            const pageMap: Record<string, string> = {
              '/feed': 'feed',
              '/discover': 'discover',
              '/taste-lab': 'taste-lab',
              '/marketplace': 'marketplace',
              '/storefronts': 'storefronts',
              '/loop': 'loop',
              '/looprank': 'looprank',
              '/pov-memory-palace': 'pov-memory-palace',
              '/profile': 'profile',
            };
            onPageChange(pageMap[route] || 'feed');
          }}
          skinClasses={skinClasses}
          beep={beep}
          haptic={haptic}
        />

        {lanes.map((lane, idx) => (
          <motion.div
            key={lane.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: Math.min(0.1 + idx * 0.03, 0.4) }}
            className="mb-12"
          >
            <motion.div
              className="flex items-center gap-3 mb-6 group cursor-default"
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className={`rounded-xl p-2 bg-gradient-to-br ${getLaneGradient(lane.title)} shadow-lg`}>
                <lane.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight">{lane.title}</h3>
                <p className="text-xs opacity-60 mt-0.5">{lane.items.length} items</p>
              </div>
            </motion.div>

            {lane.title === "🎨 Taste Feeds" ? (
              <TasteFeedsGrid
                onChannelClick={(channelId) => {
                  beep(500, 0.035);
                  haptic([3]);
                  onPageChange('feeds');
                }}
              />
            ) : (
              <div className={`grid ${compact ? "grid-cols-2 md:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"} gap-5`}>
                {lane.items.map((item, itemIdx) => (
                  <div key={item.name}>
                    <NavTile
                      item={item}
                      skin={skin}
                      onNav={() => {
                        beep(500 + itemIdx * 20, 0.035);
                        haptic([3]);
                        if (item.feedCategory) {
                          // Navigate to feeds page with specific category
                          onPageChange(item.to, item.feedCategory);
                        } else {
                          onPageChange(item.to);
                        }
                      }}
                    />
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </section>

      <motion.nav
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50"
      >
        <div className={`flex items-center gap-2 rounded-3xl backdrop-blur-xl ${skinClasses.dock}`}>
          <DockButton icon={Home} label="Home" onTap={()=>{beep(420,0.03); haptic([2]); onPageChange('feed');}} skin={skin} />
          <DockButton icon={Star} label="Highlights" onTap={()=>{beep(520,0.03); haptic([2]); onPageChange('feed');}} skin={skin} />
          <DockButton icon={Compass} label="Discover" onTap={()=>{beep(620,0.03); haptic([2]); onPageChange('discover');}} skin={skin} />
          <DockButton icon={Grid} label="Menu" onTap={()=>{beep(720,0.03); haptic([2]); onPageChange('main-menu');}} skin={skin} active />
          <DockButton icon={MessageSquare} label={`Chat${unreadDMs?` (${unreadDMs})`:''}`} onTap={()=>{beep(640,0.035); haptic([6]); onPageChange('feed');}} skin={skin} />
          <DockButton icon={Wallet} label="Wallet" onTap={()=>{beep(820,0.03); haptic([2]); onPageChange('profile');}} skin={skin} />
        </div>
      </motion.nav>
    </div>
  );
}

// Placeholder UI components
const Input = (props: any) => <input {...props} className={`px-3 py-2 rounded-lg border ${props.className || ''}`} />;
const Button = ({ children, variant, className, ...props }: any) => (
  <button {...props} className={`px-4 py-2 rounded-lg ${className || ''}`}>{children}</button>
);
const Select = ({ children, value, onValueChange }: any) => {
  const childArray = React.Children.toArray(children);
  const content = childArray.find((child: any) => child.type === SelectContent);
  return (
    <select value={value} onChange={(e) => onValueChange(e.target.value)} className="px-3 py-2 rounded-lg border text-white bg-black/20">
      {content ? content.props.children : children}
    </select>
  );
};
const SelectTrigger = ({ children, className }: any) => <div className={className}>{children}</div>;
const SelectValue = ({ placeholder }: any) => <span>{placeholder}</span>;
const SelectContent = ({ children }: any) => <>{children}</>;
const SelectItem = ({ value, children }: any) => <option value={value} className="text-black bg-white">{children}</option>;
const Avatar = ({ children, className }: any) => <div className={`w-10 h-10 rounded-full ${className || ''}`}>{children}</div>;
const AvatarImage = (props: any) => <img {...props} className="w-full h-full rounded-full object-cover" />;
const AvatarFallback = ({ children }: any) => <div className="w-full h-full flex items-center justify-center bg-gray-700 rounded-full text-white">{children}</div>;
const Card = ({ children, className }: any) => <div className={`rounded-2xl ${className || ''}`}>{children}</div>;
const CardHeader = ({ children, className }: any) => <div className={`p-6 ${className || ''}`}>{children}</div>;
const CardTitle = ({ children, className }: any) => <h3 className={`font-bold ${className || ''}`}>{children}</h3>;
const CardContent = ({ children, className }: any) => <div className={`px-6 pb-6 ${className || ''}`}>{children}</div>;
const Badge = ({ children, className }: any) => <span className={`px-3 py-1 rounded-full text-sm ${className || ''}`}>{children}</span>;
const Switch = ({ checked, onCheckedChange }: any) => (
  <input type="checkbox" checked={checked} onChange={(e) => onCheckedChange(e.target.checked)} className="toggle" />
);

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getIconGradient(name: string, skin: Skin) {
  const gradients: Record<string, { gradient: string; description: string }> = {
    "Home Dashboard": { gradient: "from-sky-500 to-blue-600", description: "Your OS hub" },
    "Daily Notifications": { gradient: "from-red-500 to-red-600", description: "Stay updated" },
    "Calendar / Hangouts": { gradient: "from-amber-500 to-yellow-600", description: "Plan events" },
    "Messages & Conversations": { gradient: "from-purple-500 to-blue-600", description: "Chat with peers" },
    "Global Search": { gradient: "from-cyan-500 to-blue-600", description: "Find anything" },
    "Cultural Sensitivity Dashboard": { gradient: "from-emerald-500 to-teal-600", description: "Cultural insights" },
    "Cultural Education": { gradient: "from-blue-500 to-cyan-600", description: "Learn cultures" },
    "Ambassador Program": { gradient: "from-amber-500 to-orange-600", description: "Cultural guides" },
    "Cultural Validation": { gradient: "from-green-500 to-emerald-600", description: "Content review" },
    "Cultural Context AI": { gradient: "from-violet-500 to-purple-600", description: "AI guidance" },
    "Region Explorer": { gradient: "from-red-500 to-blue-600", description: "Explore regions" },
    "Cultural Calendar": { gradient: "from-cyan-500 to-sky-600", description: "Cultural events" },
    "Fashion & Style": { gradient: "from-purple-500 to-blue-600", description: "Style content" },
    "Travel & Experiences": { gradient: "from-blue-500 to-cyan-600", description: "Explore places" },
    "Food & Dining": { gradient: "from-orange-500 to-amber-600", description: "Culinary taste" },
    "Music & Performance": { gradient: "from-red-500 to-blue-600", description: "Sound & art" },
    "Beauty & Wellness": { gradient: "from-blue-500 to-red-600", description: "Self-care" },
    "Home & Interiors": { gradient: "from-emerald-500 to-teal-600", description: "Space design" },
    "Sports & Movement": { gradient: "from-lime-500 to-green-600", description: "Active life" },
    "Culture & Entertainment": { gradient: "from-violet-500 to-purple-600", description: "Arts & media" },
    "Tech & Innovation": { gradient: "from-cyan-500 to-sky-600", description: "Future forward" },
    "Education & Ideas": { gradient: "from-blue-500 to-indigo-600", description: "Learn & grow" },
    "Events & Lifestyle": { gradient: "from-yellow-500 to-orange-600", description: "Live moments" },
    "Today's Top": { gradient: "from-amber-500 to-orange-600", description: "Trending now" },
    "Peer Picks": { gradient: "from-blue-500 to-red-600", description: "Community favorites" },
    "Clone Capsule": { gradient: "from-teal-500 to-emerald-600", description: "Shoppable UGC" },
    "Taste Trials": { gradient: "from-purple-500 to-blue-600", description: "Early access" },
    "TrendMap™ Snapshots": { gradient: "from-blue-500 to-cyan-600", description: "City trends" },
    "Wardrobe Capsules": { gradient: "from-indigo-500 to-purple-600", description: "AI wardrobes" },
    "Highlight Folders": { gradient: "from-orange-500 to-red-600", description: "Story containers" },
    "Clone Tree Highlights": { gradient: "from-green-500 to-emerald-600", description: "Viral lineage" },
    "Brand Spotlights": { gradient: "from-yellow-500 to-orange-600", description: "Featured brands" },
    "Taste Search Spotlight": { gradient: "from-blue-500 to-cyan-600", description: "Real-time search" },
    "POV Stories": { gradient: "from-purple-500 to-blue-600", description: "First-person POV" },
    "Style Node Showcase": { gradient: "from-yellow-500 to-orange-600", description: "Cultural signatures" },
    "TrendMap™ Explorer": { gradient: "from-blue-500 to-cyan-600", description: "Geo-cultural map" },
    "Create Highlight": { gradient: "from-purple-500 to-violet-600", description: "New content" },
    "Create Folder": { gradient: "from-emerald-500 to-teal-600", description: "Organize styles" },
    "My Folders": { gradient: "from-sky-500 to-blue-600", description: "Your collections" },
    "Drafts": { gradient: "from-slate-500 to-zinc-600", description: "Work in progress" },
    "Published": { gradient: "from-green-500 to-emerald-600", description: "Live content" },
    "Evergreen": { gradient: "from-cyan-500 to-teal-600", description: "Timeless posts" },
    "Clone Tree™ View": { gradient: "from-blue-500 to-indigo-600", description: "Track remixes" },
    "Visual Ancestry": { gradient: "from-violet-500 to-purple-600", description: "Content lineage" },
    "Remix Lineage": { gradient: "from-purple-500 to-blue-600", description: "Clone history" },
    "Memory Replay": { gradient: "from-cyan-500 to-blue-600", description: "Relive moments" },
    "Folder Licensing Dashboard": { gradient: "from-amber-500 to-orange-600", description: "License tracking" },
    "Smart Folder Contract™": { gradient: "from-yellow-500 to-amber-600", description: "Auto contracts" },
    "Wardrobe AI™": { gradient: "from-indigo-500 to-blue-600", description: "Digital closet" },
    "Closet Overview": { gradient: "from-sky-500 to-cyan-600", description: "Your wardrobe" },
    "Outfit Matching": { gradient: "from-blue-500 to-red-600", description: "Style combos" },
    "Smart Recommendations": { gradient: "from-purple-500 to-violet-600", description: "AI suggestions" },
    "Style Node Registry™": { gradient: "from-amber-500 to-orange-600", description: "Unique styles" },
    "Owned Style Nodes": { gradient: "from-emerald-500 to-green-600", description: "Your IP" },
    "Lookbook Builder": { gradient: "from-purple-500 to-blue-600", description: "Curate looks" },
    "Dispute & Licensing Tools": { gradient: "from-red-500 to-red-600", description: "Protect IP" },
    "Fit Assist": { gradient: "from-cyan-500 to-teal-600", description: "Size guidance" },
    "Face Pin™ Dashboard": { gradient: "from-slate-500 to-zinc-600", description: "Identity control" },
    "Face Pin™ Consent Tickets": { gradient: "from-blue-500 to-purple-600", description: "Manage approvals" },
    "Face Pin™ Attribution Graph": { gradient: "from-purple-500 to-blue-600", description: "Track lifecycle" },
    "Face Pin™ Presence Score": { gradient: "from-orange-500 to-blue-600", description: "Influence rating" },
    "Taste Lab": { gradient: "from-purple-500 to-blue-600", description: "AI style insights" },
    "AI Recommendations": { gradient: "from-blue-500 to-purple-600", description: "Smart suggestions" },
    "TrendMap™": { gradient: "from-blue-500 to-cyan-600", description: "Global trends" },
    "City / Region Explorer": { gradient: "from-green-500 to-emerald-600", description: "Local culture" },
    "Live Cultural Snapshots": { gradient: "from-orange-500 to-red-600", description: "Real-time views" },
    "Trending Style Nodes": { gradient: "from-blue-500 to-red-600", description: "Hot styles" },
    "LOOP™ Memory Graph": { gradient: "from-cyan-500 to-blue-600", description: "Memory network" },
    "Memory Licensing": { gradient: "from-amber-500 to-orange-600", description: "Monetize memories" },
    "Suggested Licensing Opportunities": { gradient: "from-yellow-500 to-amber-600", description: "Smart suggestions" },
    "Clone Commerce™ Tracker": { gradient: "from-emerald-500 to-teal-600", description: "Clone sales" },
    "Cultural Overlay™ View": { gradient: "from-slate-500 to-zinc-600", description: "Time context" },
    "Brand Portal": { gradient: "from-blue-500 to-indigo-600", description: "Brand hub" },
    "Campaign Manager": { gradient: "from-orange-500 to-red-600", description: "Run campaigns" },
    "Handle & IP Verification": { gradient: "from-green-500 to-emerald-600", description: "Verify ownership" },
    "Product Onboarding": { gradient: "from-purple-500 to-violet-600", description: "Add products" },
    "Insights Dashboard": { gradient: "from-cyan-500 to-blue-600", description: "Brand analytics" },
    "B2B Trend Dashboard": { gradient: "from-blue-500 to-red-600", description: "Market trends" },
    "Clone ROI": { gradient: "from-yellow-500 to-amber-600", description: "Clone returns" },
    "Trend Velocity": { gradient: "from-red-500 to-orange-600", description: "Speed metrics" },
    "Geo Performance": { gradient: "from-teal-500 to-cyan-600", description: "Regional data" },
    "Ad Platform Dashboard": { gradient: "from-indigo-500 to-purple-600", description: "Ad metrics" },
    "Taste-Qualified Impressions (TQI)": { gradient: "from-emerald-500 to-green-600", description: "Quality views" },
    "Ad Personalization Settings": { gradient: "from-violet-500 to-purple-600", description: "Ad targeting" },
    "Multi-Storefront Manager": { gradient: "from-amber-500 to-yellow-600", description: "Manage stores" },
    "Taste AI™": { gradient: "from-purple-500 to-violet-600", description: "AI taste engine" },
    "Taste Profile Settings": { gradient: "from-blue-500 to-cyan-600", description: "Customize taste" },
    "Taste Feedback Loop": { gradient: "from-yellow-500 to-orange-600", description: "Learning system" },
    "Peer Review Trust Graph": { gradient: "from-blue-500 to-red-600", description: "Trust network" },
    "LOOPRank™ Dashboard": { gradient: "from-amber-500 to-orange-600", description: "Influence score" },
    "Scoring Logic": { gradient: "from-emerald-500 to-teal-600", description: "How it works" },
    "Licensing Tiers": { gradient: "from-violet-500 to-purple-600", description: "Tier benefits" },
    "TasteGraph™ Engine": { gradient: "from-cyan-500 to-blue-600", description: "Taste mapping" },
    "TASTE API Licensing Portal": { gradient: "from-slate-500 to-zinc-600", description: "API access" },
    "LOOP Dashboard": { gradient: "from-cyan-500 to-blue-600", description: "Memory system" },
    "LOOPRank™": { gradient: "from-yellow-500 to-orange-600", description: "Your influence" },
    "Memory Palace": { gradient: "from-red-500 to-blue-600", description: "POV archive" },
    "Wallet": { gradient: "from-emerald-500 to-green-600", description: "Balance & earnings" },
    "Balance & Payouts": { gradient: "from-green-500 to-emerald-600", description: "Track payments" },
    "Culture Tokens™": { gradient: "from-amber-500 to-yellow-600", description: "Cultural rewards" },
    "Shop Marketplace": { gradient: "from-blue-500 to-indigo-600", description: "Shop products" },
    "My Orders": { gradient: "from-green-500 to-emerald-600", description: "Track orders" },
    "My Wishlist": { gradient: "from-blue-500 to-red-600", description: "Saved items" },
    "Commerce Catalogue™": { gradient: "from-blue-500 to-cyan-600", description: "Browse products" },
    "Licensing Marketplace": { gradient: "from-sky-500 to-blue-600", description: "License content" },
    "Brand Partnerships": { gradient: "from-orange-500 to-amber-600", description: "Partner deals" },
    "Affiliate Shopping": { gradient: "from-red-500 to-blue-600", description: "Earn commissions" },
    "Resale & Transfers": { gradient: "from-cyan-500 to-teal-600", description: "Trade ownership" },
    "Earnings Dashboard": { gradient: "from-green-500 to-lime-600", description: "View all income" },
    "Folder Earnings": { gradient: "from-emerald-500 to-green-600", description: "Folder revenue" },
    "LOOP Earnings": { gradient: "from-cyan-500 to-sky-600", description: "Memory revenue" },
    "Storefronts": { gradient: "from-orange-500 to-red-600", description: "Brand stores" },
    "CONVERSATIONS": { gradient: "from-blue-500 to-cyan-600", description: "Interest chats" },
    "Cliques / Clique+": { gradient: "from-blue-500 to-red-600", description: "Your groups" },
    "Peer Reviews": { gradient: "from-amber-500 to-orange-600", description: "Rate content" },
    "Hangouts™": { gradient: "from-orange-500 to-red-600", description: "Events & meetups" },
    "Upcoming Events": { gradient: "from-purple-500 to-violet-600", description: "Your calendar" },
    "Create Hangout": { gradient: "from-green-500 to-emerald-600", description: "Host event" },
    "Post-Hangout Monetization": { gradient: "from-yellow-500 to-amber-600", description: "Earn from events" },
    "CatchUp™": { gradient: "from-cyan-500 to-blue-600", description: "Resume chats" },
    "Reconnect with Peers": { gradient: "from-purple-500 to-blue-600", description: "Find friends" },
    "Intent Tabs": { gradient: "from-red-500 to-red-600", description: "Connection types" },
    "Messenger": { gradient: "from-blue-500 to-purple-600", description: "Direct messages" },
    "Live & Audio": { gradient: "from-red-500 to-red-600", description: "Live content" },
    "Replays": { gradient: "from-indigo-500 to-violet-600", description: "Past moments" },
    "Press Kit": { gradient: "from-slate-500 to-zinc-600", description: "Media assets" },
    "Profile & Skin": { gradient: "from-blue-500 to-indigo-600", description: "Your profile" },
    "Minimal / Bold / Neon": { gradient: "from-purple-500 to-blue-600", description: "Theme styles" },
    "Notifications & Preferences": { gradient: "from-orange-500 to-red-600", description: "Manage alerts" },
    "Privacy & Security": { gradient: "from-green-500 to-emerald-600", description: "Data protection" },
    "Location / Timezone": { gradient: "from-cyan-500 to-blue-600", description: "Your location" },
    "Language & Localization": { gradient: "from-blue-500 to-red-600", description: "Language settings" },
    "Support / Help Center": { gradient: "from-amber-500 to-orange-600", description: "Get help" },
    "Legal / Terms / Licensing Policies": { gradient: "from-slate-500 to-zinc-600", description: "Legal info" },
    "About FinePOSEY (Cultural OS)": { gradient: "from-violet-500 to-purple-600", description: "About us" },
  };

  if (gradients[name]) return gradients[name];

  // Default gradients for genre items or unknown
  const defaults = [
    { gradient: "from-red-500 to-blue-600", description: "Explore this genre" },
    { gradient: "from-blue-500 to-cyan-600", description: "Discover content" },
    { gradient: "from-purple-500 to-violet-600", description: "Your interests" },
    { gradient: "from-amber-500 to-orange-600", description: "Trending topic" },
  ];

  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return defaults[hash % defaults.length];
}

function getLaneGradient(title: string): string {
  const laneGradients: Record<string, string> = {
    "My Genres": "from-purple-500 to-purple-600",
    "🏠 Core Hubs": "from-sky-500 to-blue-600",
    "🌍 Cultural Hub": "from-emerald-500 to-teal-600",
    "🎨 Taste Feeds": "from-purple-500 to-blue-600",
    "TasteRank Highlights": "from-amber-500 to-orange-600",
    "🎥 Creation & Folder System": "from-violet-500 to-purple-600",
    "👗 Style & Personal Identity": "from-blue-500 to-purple-600",
    "🧭 Discovery & Cultural Memory": "from-cyan-500 to-teal-600",
    "🧠 Personalization Systems": "from-purple-500 to-indigo-600",
    "LOOP™ Memory": "from-cyan-500 to-blue-600",
    "💰 Monetization & Commerce": "from-green-500 to-emerald-600",
    "🧩 Brand & B2B Tools": "from-indigo-500 to-blue-600",
    "🌍 Community & Interaction": "from-blue-500 to-cyan-600",
    "Media": "from-red-500 to-red-600",
    "🧾 Settings & System": "from-slate-500 to-gray-600",
  };

  return laneGradients[title] || "from-slate-500 to-zinc-600";
}

function getSkinClasses(skin: Skin) {
  const base = {
    minimal: {
      pageBg: "bg-white",
      text: "text-gray-900",
      headerBg: "bg-gradient-to-b from-gray-50/80 to-transparent backdrop-blur-xl",
      searchBg: "bg-gray-100",
      button: "rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-900",
      avatar: "border border-gray-200",
      card: "bg-white border border-gray-200 text-gray-900 shadow-sm",
      badge: "bg-gray-100 text-gray-900 border border-gray-200",
      input: "bg-white border-gray-200 text-gray-900",
      listRow: "flex items-center gap-3 p-3 rounded-2xl bg-white border border-gray-200 text-gray-900",
      iconWrap: "rounded-xl bg-gray-100 p-2 border border-gray-200",
      toggleRow: "flex items-center justify-between p-2 rounded-xl bg-white border border-gray-200 text-gray-900",
      select: "bg-gray-100 border-gray-200 text-gray-900 [&>*]:text-gray-900 [&>*]:bg-white",
      dock: "bg-gray-100 border border-gray-200 px-2 py-2 text-gray-900",
      tile: "border-gray-200 bg-white text-gray-900",
    },
    bold: {
      pageBg: "bg-gradient-to-br from-slate-900 via-black to-slate-950",
      text: "text-white",
      headerBg: "bg-gradient-to-b from-indigo-600/20 to-transparent",
      searchBg: "bg-indigo-500/20",
      button: "rounded-2xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/30 text-white",
      avatar: "border border-indigo-400/40",
      card: "bg-indigo-500/10 border border-indigo-400/30 text-white",
      badge: "bg-indigo-500/20 text-white border border-indigo-400/40",
      input: "bg-indigo-500/10 border-indigo-400/30 text-white",
      listRow: "flex items-center gap-3 p-3 rounded-2xl bg-indigo-500/10 border border-indigo-400/30 text-white",
      iconWrap: "rounded-xl bg-indigo-500/20 p-2 border border-indigo-400/30",
      toggleRow: "flex items-center justify-between p-2 rounded-xl bg-indigo-500/10 border border-indigo-400/30 text-white",
      select: "bg-indigo-500/20 border-indigo-400/40 text-white [&>*]:text-black [&>*]:bg-white",
      dock: "bg-indigo-500/20 border border-indigo-400/40 px-2 py-2 text-white",
      tile: "border-indigo-400/30 bg-indigo-500/10 text-white",
    },
    neon: {
      pageBg: "bg-gradient-to-br from-black via-zinc-900 to-black",
      text: "text-white",
      headerBg: "bg-gradient-to-b from-purple-500/25 to-transparent",
      searchBg: "bg-purple-500/20",
      button: "rounded-2xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/40 text-white",
      avatar: "border border-purple-400/40",
      card: "bg-purple-500/10 border border-purple-400/30 text-white",
      badge: "bg-purple-500/25 text-white border border-purple-400/40",
      input: "bg-purple-500/10 border-purple-400/30 text-white",
      listRow: "flex items-center gap-3 p-3 rounded-2xl bg-purple-500/10 border border-purple-400/30 text-white",
      iconWrap: "rounded-xl bg-purple-500/20 p-2 border border-purple-400/30",
      toggleRow: "flex items-center justify-between p-2 rounded-xl bg-purple-500/10 border border-purple-400/30 text-white",
      select: "bg-purple-500/20 border-purple-400/40 text-white [&>*]:text-black [&>*]:bg-white",
      dock: "bg-purple-500/20 border border-purple-400/40 px-2 py-2 text-white",
      tile: "border-purple-400/30 bg-purple-500/10 text-white",
    },
  } as const;
  return base[skin];
}

function LogoMark({ skin }: { skin: Skin }) {
  const grad = skin === "neon" ? "from-purple-500 to-red-500" : skin === "bold" ? "from-indigo-500 to-cyan-500" : "from-gray-400 to-gray-600";
  const textColor = skin === "minimal" ? "text-gray-900" : "text-white";
  return (
    <motion.div whileHover={{ rotate: 6, scale: 1.02 }} className="flex items-center gap-2 cursor-pointer">
      <div className={`h-8 w-8 rounded-2xl bg-gradient-to-br ${grad} shadow-lg`} />
      <span className={`font-semibold tracking-tight ${textColor}`}>FinePOSEY</span>
    </motion.div>
  );
}

function QuickStat({ icon: Icon, label, value, sub, skin }: { icon: any; label: string; value: string; sub: string; skin: Skin }) {
  const cls = getSkinClasses(skin);
  const statGradient = getStatGradient(label);
  const valueClass = skin === "minimal" ? "text-gray-900" : "bg-gradient-to-br from-white to-white/80 bg-clip-text text-transparent";

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={`relative p-5 rounded-3xl ${cls.card} shadow-lg hover:shadow-2xl transition-shadow overflow-hidden group cursor-pointer`}
    >
      <div className="flex items-start justify-between relative z-10">
        <div>
          <motion.div
            className={`text-3xl font-bold ${valueClass}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {value}
          </motion.div>
          <div className="text-sm opacity-90 font-medium mt-1">{label}</div>
        </div>
        <motion.div
          className={`rounded-2xl p-3 bg-gradient-to-br ${statGradient} shadow-lg`}
          whileHover={{ rotate: 12, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Icon className="h-6 w-6 text-white" />
        </motion.div>
      </div>
      <div className="text-xs opacity-90 font-medium mt-3 relative z-10">{sub}</div>
      <div className={`absolute -bottom-8 -right-8 h-32 w-32 rounded-full blur-3xl opacity-20 bg-gradient-to-br ${statGradient} group-hover:opacity-30 transition-opacity`} />
    </motion.div>
  );
}

function getStatGradient(label: string): string {
  const gradients: Record<string, string> = {
    "TasteRank": "from-amber-500 to-orange-600",
    "Clone Tree": "from-emerald-500 to-teal-600",
    "Wallet": "from-green-500 to-emerald-600",
  };
  return gradients[label] || "from-blue-500 to-cyan-600";
}

function MiniRow({ icon: Icon, title, sub, skin }: { icon: any; title: string; sub: string; skin: Skin }) {
  const cls = getSkinClasses(skin);
  const rowGradient = getNotificationGradient(title);

  return (
    <motion.div
      className={`${cls.listRow} group cursor-pointer overflow-hidden relative`}
      whileHover={{ x: 4, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <motion.div
        className={`rounded-xl p-2.5 bg-gradient-to-br ${rowGradient} shadow-md`}
        whileHover={{ rotate: 8 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <Icon className="h-5 w-5 text-white" />
      </motion.div>
      <div className="flex-1">
        <div className="font-semibold text-sm">{title}</div>
        <div className="text-xs opacity-80 mt-0.5">{sub}</div>
      </div>
      <motion.div
        className="opacity-0 group-hover:opacity-100 transition-opacity"
        initial={{ x: -10 }}
        whileHover={{ x: 0 }}
      >
        <ChevronRight className={`h-4 w-4 opacity-60 ${skin === 'minimal' ? 'text-gray-600' : 'text-white'}`} />
      </motion.div>
      <div className={`absolute -bottom-6 -right-6 h-20 w-20 rounded-full blur-2xl opacity-10 bg-gradient-to-br ${rowGradient} group-hover:opacity-20 transition-opacity`} />
    </motion.div>
  );
}

function getNotificationGradient(title: string): string {
  if (title.includes("Taste") || title.includes("Trial")) return "from-purple-500 to-blue-600";
  if (title.includes("Review") || title.includes("Peer")) return "from-blue-500 to-cyan-600";
  if (title.includes("Clone") || title.includes("Tree")) return "from-emerald-500 to-teal-600";
  return "from-purple-500 to-violet-600";
}

const NavTile = React.memo(({ item, skin, onNav }: { item: LaneItem; skin: Skin; onNav: ()=>void }) => {
  const cls = getSkinClasses(skin);
  const iconGradient = getIconGradient(item.name, skin);

  return (
    <motion.button
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={`group relative overflow-hidden rounded-3xl border p-6 text-left shadow-lg hover:shadow-2xl transition-shadow ${cls.tile}`}
      onClick={onNav}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <motion.div
            className={`relative rounded-2xl p-3 bg-gradient-to-br ${iconGradient.gradient} shadow-lg`}
            whileHover={{ rotate: 5, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <item.icon className="h-6 w-6 text-white relative z-10" />
            <motion.div
              className="absolute inset-0 rounded-2xl bg-white/20"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            />
          </motion.div>
          <motion.div
            className="opacity-60 group-hover:opacity-100 transition-opacity"
            animate={{ x: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronRight className={`h-5 w-5 ${skin === 'minimal' ? 'text-gray-600' : 'text-white'}`} />
          </motion.div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-base">{item.name}</span>
            {item.badge && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                {item.badge}
              </span>
            )}
          </div>
          <div className="text-xs opacity-70 mt-1">{iconGradient.description}</div>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileHover={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent"
      />
      <div className={`absolute -bottom-12 -right-12 h-32 w-32 rounded-full blur-3xl opacity-20 bg-gradient-to-br ${iconGradient.gradient}`} />
    </motion.button>
  );
});

function DockButton({ icon: Icon, label, onTap, skin, active }: { icon: any; label: string; onTap: ()=>void; skin: Skin; active?: boolean }) {
  const cls = getSkinClasses(skin);
  const iconColor = skin === 'minimal' ? 'text-gray-900' : 'text-white';
  return (
    <motion.button
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      className={`flex items-center gap-2 rounded-2xl px-3 py-2 ${cls.button} ${active ? 'ring-2 ring-gray-300' : ''}`}
      onClick={onTap}
    >
      <Icon className={`h-5 w-5 ${iconColor}`} />
      <span className="text-sm hidden sm:inline">{label}</span>
    </motion.button>
  );
}

function VoiceButton({ skin, onPress }: { skin: Skin; onPress: ()=>void }) {
  const [listening, setListening] = useState(false);
  const recRef = useRef<any>(null);
  const bgClass = skin === 'minimal' ? 'bg-gray-100 border-gray-200' : 'bg-white/10 border-white/20';
  const iconColor = skin === 'minimal' ? 'text-gray-900' : 'text-white';

  const start = () => {
    onPress();
    setListening(true);
    try {
      const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SR) {
        const rec = new SR();
        rec.lang = "en-AU";
        rec.interimResults = true;
        rec.onresult = (e: any) => {
          const last = e.results[e.results.length - 1];
          if (last.isFinal) {
            const text = last[0].transcript;
            console.log("Taste Agent heard:", text);
          }
        };
        rec.onend = () => setListening(false);
        recRef.current = rec;
        rec.start();
      } else {
        setTimeout(() => setListening(false), 800);
      }
    } catch {
      setTimeout(() => setListening(false), 600);
    }
  };

  return (
    <motion.button
      onClick={start}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative mr-2 grid place-items-center h-10 w-10 rounded-2xl ${bgClass} border overflow-hidden`}
    >
      <Mic className={`h-4 w-4 ${iconColor}`} />
      <AnimatePresence>
        {listening && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none"
          >
            <motion.span
              initial={{ scale: 0.9, opacity: 0.6 }}
              animate={{ scale: 1.1, opacity: 0.15 }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 rounded-2xl bg-red-500"
            />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
