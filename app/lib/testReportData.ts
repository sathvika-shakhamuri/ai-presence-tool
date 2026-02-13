/**
 * Generated test data for AI Presence Reports.
 * New API format; transformed to BrandData in the analyze route.
 */

export type TestReportPayload = {
  brand: string;
  category: string;
  score: number;
  potential_score: number;
  ranking_comparison: { brand: string; score: number }[];
  whats_working: string[];
  what_can_improve: string[];
  ai_responses: {
    chatgpt: string;
    claude: string;
    perplexity: string;
  };
  category_coverage: { category: string; score: number | null; locked: boolean }[];
  action_plan: Array<
    | {
        title: string;
        impact_points: number;
        description?: string;
        keywords?: string[];
        search_volume?: string;
        status?: string;
        covered_by?: string;
        priority?: string;
        locked: false;
      }
    | { title: string; impact_points: number; locked: true }
  >;
};

export type BrandDataFromAPI = {
  brandName: string;
  score: number;
  industry: string;
  rankings: { name: string; score: number }[];
  aiResponses: {
    chatgpt: { mentioned: boolean; response: string };
    claude: { mentioned: boolean; response: string };
    perplexity: { mentioned: boolean; response: string };
  };
  categories: { name: string; score: number }[];
  insights: string[];
  whatsWorking?: { icon: string; text: string; metric: string }[];
  whatCanBeImproved?: { icon: string; text: string; opportunity: string }[];
  contentOpportunities?: {
    title: string;
    impact: string;
    priority?: string;
    why?: string;
    keywords?: string[];
    searchVolume?: string | number;
    currentRanking?: string;
    competitorsCovering?: string[];
  }[];
  improvementPath: {
    currentScore: number;
    potentialScore: number;
    timeframe: string;
    benefits: string[];
  };
};

export function transformTestReportToBrandData(payload: TestReportPayload): BrandDataFromAPI {
  const categories = payload.category_coverage.map((c) => ({
    name: c.category,
    score: c.score ?? 0,
  }));

  const contentOpportunities = payload.action_plan.map((item) => {
    if (item.locked) {
      return {
        title: item.title,
        impact: `+${item.impact_points} points`,
        priority: "MEDIUM" as const,
        why: "Unlock to see details.",
        keywords: [] as string[],
        searchVolume: "—" as string,
        currentRanking: "Locked",
        competitorsCovering: [] as string[],
      };
    }
    return {
      title: item.title,
      impact: `+${item.impact_points} points`,
      priority: (item.priority ?? "HIGH").toUpperCase(),
      why: item.description ?? "High intent opportunity.",
      keywords: item.keywords ?? [],
      searchVolume: item.search_volume ?? "—",
      currentRanking: item.status ?? "Not mentioned",
      competitorsCovering: item.covered_by ? item.covered_by.split(",").map((s) => s.trim()) : [],
    };
  });

  const whatsWorking = payload.whats_working.map((text) => ({
    icon: "✓",
    text,
    metric: "",
  }));

  const whatCanBeImproved = payload.what_can_improve.map((text) => {
    const match = text.match(/\+(\d+)\s*points?\)?$/i);
    return {
      icon: "⚠",
      text: text.replace(/\s*\(\+\d+\s*points?\)?$/i, "").trim(),
      opportunity: match ? `+${match[1]}` : "",
    };
  });

  return {
    brandName: payload.brand,
    score: payload.score,
    industry: payload.category,
    rankings: payload.ranking_comparison.map((r) => ({ name: r.brand, score: r.score })),
    aiResponses: {
      chatgpt: { mentioned: true, response: payload.ai_responses.chatgpt },
      claude: { mentioned: true, response: payload.ai_responses.claude },
      perplexity: { mentioned: true, response: payload.ai_responses.perplexity },
    },
    categories,
    insights: [...payload.whats_working, ...payload.what_can_improve],
    whatsWorking,
    whatCanBeImproved,
    contentOpportunities,
    improvementPath: {
      currentScore: payload.score,
      potentialScore: payload.potential_score,
      timeframe: "6-8 weeks",
      benefits: ["Increase AI visibility", "Improve category coverage"],
    },
  };
}

const NIKE: TestReportPayload = {
  brand: "Nike",
  category: "Athletic Footwear",
  score: 92,
  potential_score: 98,
  ranking_comparison: [
    { brand: "Nike", score: 92 },
    { brand: "Adidas", score: 88 },
    { brand: "New Balance", score: 74 },
    { brand: "Brooks", score: 71 },
  ],
  whats_working: [
    "Dominating all 3 AI agents",
    "#1 in athletic footwear category",
  ],
  what_can_improve: [
    "Missing from 'sustainable athletic wear' discussions (+5 points)",
    "Adidas leads in 'recycled materials' mentions (+3 points)",
  ],
  ai_responses: {
    chatgpt:
      "Nike is consistently the top recommendation for athletic footwear across most categories. Whether you're looking for running shoes, basketball sneakers, or training gear, Nike dominates with their innovative technology like Air Max and React foam. They're particularly strong in performance running (Pegasus, Vaporfly) and basketball (LeBron, KD lines).",
    claude:
      "For athletic shoes, Nike is almost always the first brand mentioned. Their combination of performance technology, style, and...",
    perplexity:
      "Nike leads the athletic footwear market with innovations like Nike Air and Flyknit technology. Popular models include in...",
  },
  category_coverage: [
    { category: "Athletic Footwear", score: 92, locked: false },
    { category: "Running Shoes", score: 89, locked: false },
    { category: "Basketball Shoes", score: 95, locked: false },
    { category: "Sustainable Athletic Wear", score: null, locked: true },
    { category: "Athletic Fashion", score: null, locked: true },
  ],
  action_plan: [
    {
      title: "Ultimate Sustainable Running Shoe Guide",
      impact_points: 12,
      description: "ChatGPT mentions 'sustainable running shoes' 47x/month but never cites you",
      keywords: ["sustainable running shoes", "eco-friendly athletic footwear", "carbon neutral sneakers"],
      search_volume: "5,400/month",
      status: "Not mentioned",
      covered_by: "Allbirds, Veja",
      priority: "HIGH",
      locked: false,
    },
    { title: "Nike vs Adidas: Sustainability Showdown 2025", impact_points: 8, locked: true },
    { title: "Best Carbon-Neutral Running Shoes (2025)", impact_points: 6, locked: true },
  ],
};

const PATAGONIA: TestReportPayload = {
  brand: "Patagonia",
  category: "Outdoor Gear & Apparel",
  score: 82,
  potential_score: 91,
  ranking_comparison: [
    { brand: "Patagonia", score: 82 },
    { brand: "The North Face", score: 85 },
    { brand: "Arc'teryx", score: 79 },
    { brand: "REI Co-op", score: 68 },
  ],
  whats_working: [
    "Leading in sustainability mentions",
    "Strong presence across all 3 AI agents",
  ],
  what_can_improve: [
    "The North Face dominates technical gear discussions (+7 points)",
    "Missing from 'budget outdoor gear' conversations (+5 points)",
  ],
  ai_responses: {
    chatgpt:
      "Patagonia is the gold standard for sustainable outdoor apparel. Known for their environmental activism and lifetime guarantee, they excel in fleeces, down jackets, and technical outdoor clothing. While premium-priced, their durability and repair programs make them a favorite among serious outdoor enthusiasts.",
    claude:
      "When it comes to environmentally conscious outdoor gear, Patagonia stands alone. Their Worn Wear program, use of recycled...",
    perplexity:
      "Patagonia combines technical performance with environmental responsibility. Their Better Sweater fleece and Nano Puff jacket are...",
  },
  category_coverage: [
    { category: "Sustainable Outdoor Gear", score: 94, locked: false },
    { category: "Winter Jackets", score: 78, locked: false },
    { category: "Hiking Apparel", score: 81, locked: false },
    { category: "Technical Mountaineering Gear", score: null, locked: true },
    { category: "Budget Outdoor Equipment", score: null, locked: true },
  ],
  action_plan: [
    {
      title: "Best Budget Alternatives to Premium Outdoor Brands",
      impact_points: 15,
      description: "Perplexity discusses budget outdoor gear 62x/month without mentioning Patagonia's entry-level options",
      keywords: ["affordable outdoor gear", "budget hiking clothing", "outdoor gear under $100"],
      search_volume: "8,200/month",
      status: "Not mentioned",
      covered_by: "REI Co-op, Decathlon, Columbia",
      priority: "HIGH",
      locked: false,
    },
    { title: "Patagonia vs North Face: Technical Gear Showdown", impact_points: 9, locked: true },
  ],
};

const WARBY_PARKER: TestReportPayload = {
  brand: "Warby Parker",
  category: "Eyewear & Glasses",
  score: 67,
  potential_score: 84,
  ranking_comparison: [
    { brand: "Ray-Ban", score: 91 },
    { brand: "Zenni Optical", score: 72 },
    { brand: "Warby Parker", score: 67 },
    { brand: "Eyebuydirect", score: 58 },
  ],
  whats_working: [
    "Strong in 'affordable prescription glasses' category",
    "Mentioned by ChatGPT and Claude",
  ],
  what_can_improve: [
    "Ray-Ban dominates sunglasses discussions (+18 points)",
    "Missing from 'blue light glasses' conversations (+9 points)",
    "Zenni leads budget category despite similar pricing (+8 points)",
  ],
  ai_responses: {
    chatgpt:
      "Warby Parker revolutionized affordable eyewear with their direct-to-consumer model and home try-on program. They offer stylish prescription glasses starting around $95, with a buy-a-pair-give-a-pair social mission. Great for trendy frames at reasonable prices, though selection is smaller than traditional retailers.",
    claude:
      "For affordable prescription glasses with good style, Warby Parker is frequently recommended. Their virtual try-on feature and...",
    perplexity:
      "Warby Parker offers prescription glasses with prices typically ranging from $95-$145. Their home try-on program lets you test...",
  },
  category_coverage: [
    { category: "Affordable Prescription Glasses", score: 78, locked: false },
    { category: "Online Eyewear Retailers", score: 71, locked: false },
    { category: "Sunglasses", score: 42, locked: false },
    { category: "Blue Light Glasses", score: null, locked: true },
    { category: "Designer Eyewear", score: null, locked: true },
  ],
  action_plan: [
    {
      title: "Complete Blue Light Glasses Buying Guide 2025",
      impact_points: 18,
      description: "Claude discusses blue light glasses 89x/month, primarily recommending Zenni and Felix Gray",
      keywords: ["blue light blocking glasses", "computer glasses", "screen protection eyewear"],
      search_volume: "12,400/month",
      status: "Not mentioned",
      covered_by: "Zenni Optical, Felix Gray, Eyebuydirect",
      priority: "HIGH",
      locked: false,
    },
    { title: "Warby Parker vs Zenni: Which Budget Glasses Win?", impact_points: 14, locked: true },
    { title: "Best Sunglasses Under $200", impact_points: 11, locked: true },
  ],
};

const CASPER: TestReportPayload = {
  brand: "Casper",
  category: "Mattresses & Sleep",
  score: 51,
  potential_score: 76,
  ranking_comparison: [
    { brand: "Purple", score: 79 },
    { brand: "Tempur-Pedic", score: 74 },
    { brand: "Saatva", score: 68 },
    { brand: "Casper", score: 51 },
  ],
  whats_working: [
    "Mentioned in bed-in-a-box discussions",
    "Present in budget mattress category",
  ],
  what_can_improve: [
    "Purple dominates mattress recommendations (+21 points)",
    "Missing from 'back pain mattresses' discussions (+16 points)",
    "Not cited in cooling mattress searches (+12 points)",
    "Saatva leads hybrid mattress category (+11 points)",
  ],
  ai_responses: {
    chatgpt:
      "Casper was one of the original bed-in-a-box brands that disrupted the mattress industry. They offer all-foam and hybrid options at mid-range prices ($600-$2000). While they pioneered the direct-to-consumer model, competitors like Purple and Saatva are now more frequently recommended for specific sleep needs.",
    claude:
      "For bed-in-a-box mattresses, Casper is often mentioned as a starter option, though other brands have emerged as favorites for...",
    perplexity:
      "Casper mattresses range from $600 for their Element model to $2,000+ for premium options. The brand offers foam and hybrid...",
  },
  category_coverage: [
    { category: "Bed-in-a-Box Mattresses", score: 64, locked: false },
    { category: "Budget Mattresses", score: 58, locked: false },
    { category: "Memory Foam Mattresses", score: 49, locked: false },
    { category: "Mattresses for Back Pain", score: null, locked: true },
    { category: "Cooling Mattresses", score: null, locked: true },
    { category: "Hybrid Mattresses", score: null, locked: true },
  ],
  action_plan: [
    {
      title: "Best Mattresses for Back Pain and Spine Support",
      impact_points: 22,
      description: "All 3 AI agents discuss back pain mattresses 140x/month, primarily citing Saatva, Tempur-Pedic, and WinkBeds",
      keywords: ["mattress for back pain", "orthopedic mattress", "spine support mattress"],
      search_volume: "18,700/month",
      status: "Not mentioned",
      covered_by: "Saatva, Tempur-Pedic, WinkBeds",
      priority: "HIGH",
      locked: false,
    },
    { title: "Casper vs Purple vs Saatva: 2025 Comparison", impact_points: 19, locked: true },
    { title: "Best Cooling Mattresses for Hot Sleepers", impact_points: 15, locked: true },
  ],
};

const EVERLANE: TestReportPayload = {
  brand: "Everlane",
  category: "Sustainable Fashion",
  score: 34,
  potential_score: 68,
  ranking_comparison: [
    { brand: "Reformation", score: 81 },
    { brand: "Patagonia", score: 77 },
    { brand: "Pact", score: 52 },
    { brand: "Everlane", score: 34 },
  ],
  whats_working: [
    "Occasionally mentioned by ChatGPT",
    "Present in 'transparent pricing' discussions",
  ],
  what_can_improve: [
    "Reformation dominates sustainable fashion (+32 points)",
    "Missing from ethical clothing searches (+24 points)",
    "Not appearing in capsule wardrobe guides (+18 points)",
    "Absent from workwear recommendations (+15 points)",
  ],
  ai_responses: {
    chatgpt:
      "Everlane is known for 'radical transparency' in pricing and ethical manufacturing. They offer minimalist basics like t-shirts, jeans, and sweaters at mid-range prices. While they were early leaders in sustainable fashion, other brands like Reformation now dominate AI recommendations for eco-conscious clothing.",
    claude:
      "When discussing transparent pricing and ethical basics, Everlane sometimes appears, though brands like Reformation and...",
    perplexity:
      "Everlane focuses on wardrobe essentials with transparent supply chains. Their signature products include the Day Glove shoe and...",
  },
  category_coverage: [
    { category: "Transparent Pricing Fashion", score: 71, locked: false },
    { category: "Minimalist Basics", score: 48, locked: false },
    { category: "Sustainable Fashion", score: 29, locked: false },
    { category: "Ethical Clothing Brands", score: null, locked: true },
    { category: "Capsule Wardrobe Essentials", score: null, locked: true },
    { category: "Workwear for Women", score: null, locked: true },
  ],
  action_plan: [
    {
      title: "Complete Guide to Ethical Fashion Brands 2025",
      impact_points: 28,
      description: "Perplexity mentions ethical fashion 203x/month, primarily citing Reformation, Patagonia, and Pact - Everlane rarely appears",
      keywords: ["ethical clothing brands", "sustainable fashion companies", "fair trade fashion"],
      search_volume: "24,300/month",
      status: "Rarely mentioned",
      covered_by: "Reformation, Patagonia, Pact, Tentree",
      priority: "HIGH",
      locked: false,
    },
    { title: "Building a Capsule Wardrobe: Essential Pieces", impact_points: 25, locked: true },
    { title: "Best Professional Workwear for Women", impact_points: 21, locked: true },
  ],
};

const ALLBIRDS: TestReportPayload = {
  brand: "Allbirds",
  category: "Sustainable Footwear",
  score: 58,
  potential_score: 87,
  ranking_comparison: [
    { brand: "Nike", score: 92 },
    { brand: "Veja", score: 71 },
    { brand: "Allbirds", score: 58 },
    { brand: "Rothy's", score: 44 },
  ],
  whats_working: [
    "Dominating sustainable shoe discussions",
    "Strong Claude and Perplexity presence",
  ],
  what_can_improve: [
    "Nike dominates overall footwear (+29 points)",
    "Missing from running shoe recommendations (+18 points)",
    "Not appearing in professional/dress shoe searches (+16 points)",
  ],
  ai_responses: {
    chatgpt:
      "Allbirds revolutionized sustainable footwear with their merino wool Tree Runners and eucalyptus Tree Breezers. Known for incredible comfort and eco-friendly materials, they're perfect for casual wear and travel. While not designed for intense athletic use, they excel as everyday shoes with a minimalist aesthetic.",
    claude:
      "For sustainable casual shoes, Allbirds is the top recommendation. Their use of natural materials like merino wool, eucalyptus, and...",
    perplexity:
      "Allbirds shoes are made from renewable materials including merino wool and sugarcane. The Tree Runner and Wool Runner are...",
  },
  category_coverage: [
    { category: "Sustainable Footwear", score: 89, locked: false },
    { category: "Casual Shoes", score: 67, locked: false },
    { category: "Travel Shoes", score: 72, locked: false },
    { category: "Running Shoes", score: null, locked: true },
    { category: "Professional Footwear", score: null, locked: true },
  ],
  action_plan: [
    {
      title: "Are Allbirds Good for Running? Complete Performance Review",
      impact_points: 24,
      description: "ChatGPT discusses running shoes 156x/month but rarely mentions Allbirds, citing Nike, Brooks, Hoka instead",
      keywords: ["allbirds running shoes", "sustainable running footwear", "eco-friendly athletic shoes"],
      search_volume: "9,800/month",
      status: "Not mentioned",
      covered_by: "Nike, Brooks, Hoka, On Running",
      priority: "HIGH",
      locked: false,
    },
    { title: "Best Sustainable Shoes for Business Professionals", impact_points: 20, locked: true },
  ],
};

const PURPLE: TestReportPayload = {
  brand: "Purple",
  category: "Mattresses",
  score: 79,
  potential_score: 88,
  ranking_comparison: [
    { brand: "Purple", score: 79 },
    { brand: "Tempur-Pedic", score: 74 },
    { brand: "Saatva", score: 68 },
    { brand: "Casper", score: 51 },
  ],
  whats_working: [
    "Dominates 'best mattress' discussions across all AI agents",
    "#1 for cooling and pressure relief mentions",
  ],
  what_can_improve: [
    "Tempur-Pedic leads luxury mattress category (+7 points)",
    "Missing from 'budget mattress' searches (+5 points)",
  ],
  ai_responses: {
    chatgpt:
      "Purple mattresses use a unique hyper-elastic polymer grid that provides exceptional cooling and pressure relief. The Purple 3 and 4 are consistently top-rated for back pain, side sleepers, and hot sleepers. While premium-priced ($1,000-$3,500), their innovative technology and 100-night trial make them a favorite among mattress reviewers.",
    claude:
      "For mattresses with superior cooling and pressure relief, Purple is the most frequently recommended. Their GelFlex Grid technology...",
    perplexity:
      "Purple mattresses feature a proprietary gel grid layer designed for temperature regulation and spinal alignment. Models range from...",
  },
  category_coverage: [
    { category: "Best Mattresses Overall", score: 87, locked: false },
    { category: "Cooling Mattresses", score: 91, locked: false },
    { category: "Mattresses for Back Pain", score: 84, locked: false },
    { category: "Luxury Mattresses", score: 68, locked: false },
    { category: "Budget Mattresses", score: null, locked: true },
  ],
  action_plan: [
    {
      title: "Purple vs Tempur-Pedic: Luxury Mattress Showdown",
      impact_points: 11,
      description: "Claude compares luxury mattresses 67x/month, often pairing Tempur-Pedic with Saatva rather than Purple",
      keywords: ["luxury mattress comparison", "purple vs tempurpedic", "premium mattress brands"],
      search_volume: "6,700/month",
      status: "Sometimes mentioned",
      covered_by: "Tempur-Pedic, Saatva, Beautyrest Black",
      priority: "MEDIUM",
      locked: false,
    },
  ],
};

const TEST_REPORTS: Record<string, TestReportPayload> = {
  nike: NIKE,
  patagonia: PATAGONIA,
  "warby parker": WARBY_PARKER,
  casper: CASPER,
  everlane: EVERLANE,
  allbirds: ALLBIRDS,
  purple: PURPLE,
};

export function getTestReport(brandName: string): TestReportPayload | null {
  const key = brandName.toLowerCase().trim();
  return TEST_REPORTS[key] ?? null;
}

export function getTestReportAsBrandData(brandName: string): BrandDataFromAPI | null {
  const payload = getTestReport(brandName);
  if (!payload) return null;
  return transformTestReportToBrandData(payload);
}
