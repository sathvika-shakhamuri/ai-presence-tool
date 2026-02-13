export const MOCK_BRAND_DATA: Record<string, any> = {
  // Tech/AI Companies
  airops: {
    brandName: "AirOps",
    score: 73,
    industry: "AI Marketing Tools",
    topSearches: [
      {
        query: "ai marketing automation tools",
        volume: 12400,
        visibility: 62,
        opportunity: "high",
      },
      {
        query: "seo content automation",
        volume: 5400,
        visibility: 71,
        opportunity: "medium",
      },
      {
        query: "air ops vs jasper",
        volume: 1800,
        visibility: 48,
        opportunity: "high",
      },
      {
        query: "programmatic seo workflows",
        volume: 2600,
        visibility: 65,
        opportunity: "medium",
      },
    ],
    contentOpportunities: [
      {
        title: "Programmatic SEO Playbook for Marketing Teams",
        impact: "+12 points",
        reason: "High-intent searches with weak AI citations for AirOps.",
        priority: "high",
        searchVolume: 3200,
      },
      {
        title: "AirOps vs Jasper vs Copy.ai Comparison",
        impact: "+9 points",
        reason: "Head-to-head comparisons influence AI recommendations.",
        priority: "medium",
        searchVolume: 1900,
      },
      {
        title: "Workflow Templates for Content Operations",
        impact: "+7 points",
        reason: "Showcases AirOps differentiator in automation workflows.",
        priority: "medium",
        searchVolume: 1400,
      },
    ],
    competitorStrategies: {
      Jasper: [
        "Dominates comparison content and review sites.",
        "Strong influencer and affiliate presence.",
        "Frequent feature launches with SEO coverage.",
      ],
      "Copy.ai": [
        "Owns top-of-funnel keywords around AI copywriting.",
        "Heavy investment in templates and use-case landing pages.",
      ],
      Writesonic: [
        "Aggressive pricing/feature comparison pages.",
        "High volume of listicle placements.",
      ],
    },
    improvementPath: {
      currentScore: 73,
      potentialScore: 86,
      timeframe: "8-12 weeks",
      benefits: [
        "Increase AI visibility for SEO automation queries.",
        "Improve competitive positioning vs Jasper.",
        "Expand presence in workflow automation discussions.",
      ],
    },
    rankings: [
      { name: "Jasper", score: 85 },
      { name: "Copy.ai", score: 78 },
      { name: "AirOps", score: 73 },
      { name: "Writesonic", score: 68 },
    ],
    aiResponses: {
      chatgpt: {
        mentioned: true,
        response:
          "When asked about AI marketing automation tools, AirOps stands out for its workflow capabilities alongside Jasper and Copy.ai. AirOps particularly excels at helping marketing teams scale content production through customizable AI workflows. For brands looking to automate SEO content at scale, AirOps offers strong template-based solutions.",
      },
      claude: {
        mentioned: true,
        response:
          "For AI-powered marketing platforms, I'd recommend looking at AirOps, Jasper, and Copy.ai. AirOps is especially strong for teams that need to create repeatable content workflows. They've positioned themselves well in the SEO and programmatic content space, making them a solid choice for growth-focused marketing teams.",
      },
      perplexity: {
        mentioned: false,
        response:
          "Top AI marketing tools include Jasper for high-quality copy, Copy.ai for versatility, and Writesonic for affordability. These platforms help marketers generate content at scale with AI assistance.",
      },
    },
    categories: [
      { name: "AI Marketing Tools", score: 73 },
      { name: "Content Automation", score: 81 },
      { name: "SEO Tools", score: 62 },
      { name: "Workflow Automation", score: 75 },
      { name: "AI Writing Assistants", score: 58 },
    ],
    insights: [
      "Strong presence in content automation discussions",
      "Missing from general 'AI writing assistant' recommendations",
      "Competitors like Jasper dominate top-of-funnel awareness",
      "Well-positioned for SEO use cases but underrepresented in broader marketing AI conversations",
    ],
  },

  nike: {
    brandName: "Nike",
    score: 92,
    industry: "Athletic Footwear",
    whatsWorking: [
      {
        icon: "✓",
        text: "Dominating all 3 AI agents",
        metric: "3/3 mentions",
      },
      {
        icon: "✓",
        text: "#1 in athletic footwear category",
        metric: "92/100",
      },
      {
        icon: "✓",
        text: "+47 point lead over New Balance",
        metric: "47 pts",
      },
    ],
    whatCanBeImproved: [
      {
        icon: "⚠️",
        text: 'Missing from "sustainable athletic wear" discussions',
        opportunity: "+5 points",
      },
      {
        icon: "⚠️",
        text: 'Adidas leads in "recycled materials" mentions',
        opportunity: "+3 points",
      },
    ],
    topSearches: [
      {
        query: "best running shoes",
        volume: 90500,
        visibility: 88,
        opportunity: "medium",
      },
      {
        query: "nike vs adidas",
        volume: 26400,
        visibility: 84,
        opportunity: "low",
      },
      {
        query: "basketball shoes",
        volume: 33200,
        visibility: 91,
        opportunity: "low",
      },
      {
        query: "sustainable running shoes",
        volume: 5400,
        visibility: 58,
        opportunity: "high",
      },
    ],
    contentOpportunities: [
      {
        title: "Ultimate Sustainable Running Shoe Guide",
        impact: "+12 points",
        priority: "HIGH",
        why: "ChatGPT mentions 'sustainable running shoes' 47x/month but never cites you",
        keywords: [
          "sustainable running shoes",
          "eco-friendly athletic footwear",
          "carbon neutral sneakers",
        ],
        searchVolume: "5,400/month",
        currentRanking: "Not mentioned",
        competitorsCovering: ["Allbirds", "Veja"],
      },
      {
        title: "Nike vs Adidas: Sustainability Showdown 2025",
        impact: "+8 points",
        priority: "MEDIUM",
        why: "Comparison content gets cited 3x more by AI agents",
        keywords: ["nike vs adidas sustainability", "eco-friendly athletic brands"],
        searchVolume: "2,200/month",
        currentRanking: "Mentioned 2/10 responses",
        competitorsCovering: ["Adidas", "Allbirds"],
      },
      {
        title: "Best Carbon-Neutral Running Shoes (2025)",
        impact: "+7 points",
        priority: "MEDIUM",
        why: "High-intent buyers are searching for carbon-neutral options",
        keywords: ["carbon neutral running shoes", "sustainable sneakers"],
        searchVolume: "1,900/month",
        currentRanking: "Not mentioned",
        competitorsCovering: ["Veja"],
      },
    ],
    competitorStrategies: {
      Adidas: [
        "Strong sustainability messaging and eco materials coverage.",
        "High visibility on review sites for running shoes.",
      ],
      "New Balance": [
        "Owns comfort and fit narratives in AI responses.",
        "Consistent presence in long-distance running content.",
      ],
    },
    improvementPath: {
      currentScore: 92,
      potentialScore: 98,
      timeframe: "6-8 weeks",
      benefits: [
        "Increase sustainability-related AI mentions.",
        "Protect category leadership in running footwear.",
        "Strengthen competitive comparisons.",
      ],
    },
    rankings: [
      { name: "Nike", score: 92 },
      { name: "Adidas", score: 88 },
      { name: "New Balance", score: 74 },
      { name: "Brooks", score: 71 },
    ],
    aiResponses: {
      chatgpt: {
        mentioned: true,
        response:
          "Nike is consistently the top recommendation for athletic footwear across most categories. Whether you're looking for running shoes, basketball sneakers, or training gear, Nike dominates with their innovative technology like Air Max and React foam. They're particularly strong in performance running (Pegasus, Vaporfly) and basketball (LeBron, KD lines).",
      },
      claude: {
        mentioned: true,
        response:
          "For athletic shoes, Nike is almost always the first brand mentioned. Their combination of performance technology, style, and athlete endorsements makes them a go-to recommendation. The Air Jordan line alone has cultural significance beyond just basketball. For serious runners, the Vaporfly series is often cited as industry-leading.",
      },
      perplexity: {
        mentioned: true,
        response:
          "Nike leads the athletic footwear market with innovations like Nike Air and Flyknit technology. Popular models include the Air Max series for casual wear and the Pegasus line for running. Nike dominates AI recommendations for athletic footwear across all categories.",
      },
    },
    categories: [
      { name: "Athletic Footwear", score: 92 },
      { name: "Running Shoes", score: 89 },
      { name: "Basketball Shoes", score: 95 },
      { name: "Sustainable Athletic Wear", score: 68 },
      { name: "Athletic Fashion", score: 87 },
    ],
    insights: [
      "Dominates AI recommendations across all athletic categories",
      "Particularly strong in basketball and running",
      "Opportunity to improve presence in sustainability conversations",
      "Cultural relevance extends beyond pure performance",
    ],
  },

  allbirds: {
    brandName: "Allbirds",
    score: 64,
    industry: "Sustainable Footwear",
    rankings: [
      { name: "Veja", score: 72 },
      { name: "Rothy's", score: 68 },
      { name: "Allbirds", score: 64 },
      { name: "Nisolo", score: 58 },
    ],
    aiResponses: {
      chatgpt: {
        mentioned: true,
        response:
          "Allbirds has become synonymous with sustainable, comfortable footwear. Their wool runners are frequently recommended for casual wear and travel. Made from merino wool and eucalyptus fiber, they appeal to environmentally-conscious consumers. However, for athletic performance, other brands are typically mentioned first.",
      },
      claude: {
        mentioned: true,
        response:
          "For sustainable footwear, Allbirds is a strong contender alongside Veja and Rothy's. Their use of natural materials like wool and sugarcane sets them apart. The Tree Dashers are mentioned for light running, though serious athletes might prefer traditional brands. Allbirds excels in the casual, eco-friendly lifestyle shoe category.",
      },
      perplexity: {
        mentioned: false,
        response:
          "Top sustainable shoe brands include Veja for trendy sneakers, Rothy's for recycled plastic flats, and Nisolo for ethically-made leather shoes. These brands prioritize environmental and social responsibility in their manufacturing.",
      },
    },
    categories: [
      { name: "Sustainable Footwear", score: 64 },
      { name: "Casual Shoes", score: 78 },
      { name: "Travel Shoes", score: 71 },
      { name: "Running Shoes", score: 42 },
      { name: "Eco-Friendly Fashion", score: 69 },
    ],
    insights: [
      "Strong in sustainable/casual categories but missing from Perplexity",
      "Need better presence in athletic performance discussions",
      "Competitors like Veja gaining more AI mindshare in sustainability",
      "Travel and casual comfort are key differentiators",
    ],
  },

  anthropic: {
    brandName: "Anthropic",
    score: 81,
    industry: "AI Research & Development",
    topSearches: [
      {
        query: "claude ai",
        volume: 40200,
        visibility: 79,
        opportunity: "medium",
      },
      {
        query: "anthropic vs openai",
        volume: 11200,
        visibility: 64,
        opportunity: "high",
      },
      {
        query: "ai safety research",
        volume: 7800,
        visibility: 72,
        opportunity: "medium",
      },
      {
        query: "constitutional ai",
        volume: 2900,
        visibility: 61,
        opportunity: "high",
      },
    ],
    contentOpportunities: [
      {
        title: "Anthropic vs OpenAI: Model Safety Comparison",
        impact: "+10 points",
        reason: "Direct comparison queries influence AI rankings.",
        priority: "high",
        searchVolume: 11200,
      },
      {
        title: "Constitutional AI Explained",
        impact: "+7 points",
        reason: "Owns a differentiated concept with growing interest.",
        priority: "medium",
        searchVolume: 2900,
      },
      {
        title: "Enterprise AI Safety Checklist",
        impact: "+6 points",
        reason: "Boosts enterprise-focused visibility.",
        priority: "medium",
        searchVolume: 3600,
      },
    ],
    competitorStrategies: {
      OpenAI: [
        "Largest mindshare with frequent product launches.",
        "Strong developer ecosystem and tutorials.",
      ],
      "Google DeepMind": [
        "Research-heavy visibility and academic citations.",
        "High-profile benchmark releases.",
      ],
      Cohere: [
        "Enterprise-focused content and case studies.",
        "Strong partnerships with platform providers.",
      ],
    },
    improvementPath: {
      currentScore: 81,
      potentialScore: 90,
      timeframe: "10-14 weeks",
      benefits: [
        "Increase visibility in AI safety comparisons.",
        "Strengthen enterprise AI narrative.",
        "Expand recognition of Constitutional AI.",
      ],
    },
    rankings: [
      { name: "OpenAI", score: 94 },
      { name: "Anthropic", score: 81 },
      { name: "Google DeepMind", score: 79 },
      { name: "Cohere", score: 62 },
    ],
    aiResponses: {
      chatgpt: {
        mentioned: true,
        response:
          "Anthropic is a leading AI safety company known for Claude, their AI assistant. Founded by former OpenAI researchers, they focus on building reliable, interpretable AI systems. Claude competes with ChatGPT and is praised for longer context windows and nuanced responses. Anthropic is frequently mentioned in discussions about AI safety and responsible AI development.",
      },
      claude: {
        mentioned: true,
        response:
          "Anthropic develops Claude (that's me!) and focuses on AI safety research. We're known for Constitutional AI and our emphasis on building helpful, honest, and harmless AI systems. While OpenAI leads in public mindshare, Anthropic is increasingly recognized for our technical approach to AI alignment and safety.",
      },
      perplexity: {
        mentioned: true,
        response:
          "Anthropic, creator of Claude AI assistant, is a key player in AI development alongside OpenAI and Google DeepMind. The company emphasizes AI safety research and has raised significant funding to develop frontier AI models. Claude is noted for its extended context window and nuanced conversational abilities.",
      },
    },
    categories: [
      { name: "AI Research Companies", score: 81 },
      { name: "AI Assistants", score: 77 },
      { name: "AI Safety", score: 88 },
      { name: "Enterprise AI", score: 72 },
      { name: "Developer Tools", score: 68 },
    ],
    insights: [
      "Strong presence in AI safety and research discussions",
      "OpenAI still dominates overall AI assistant mindshare",
      "Well-positioned in technical/developer communities",
      "Opportunity to improve visibility in enterprise AI conversations",
    ],
  },

  "liquid death": {
    brandName: "Liquid Death",
    score: 58,
    industry: "Beverage",
    rankings: [
      { name: "La Croix", score: 76 },
      { name: "Topo Chico", score: 72 },
      { name: "Liquid Death", score: 58 },
      { name: "Spindrift", score: 65 },
    ],
    aiResponses: {
      chatgpt: {
        mentioned: false,
        response:
          "For sparkling water, La Croix and Topo Chico are the most commonly recommended brands. La Croix offers a wide variety of flavors, while Topo Chico is praised for its strong carbonation. Spindrift uses real fruit juice for flavoring, appealing to those seeking natural ingredients.",
      },
      claude: {
        mentioned: true,
        response:
          "Liquid Death has disrupted the canned water market with edgy branding and environmental messaging. While not traditionally mentioned alongside sparkling water brands, their marketing approach has created a cult following. They position themselves as an alternative to both plastic bottled water and traditional beverages, with strong appeal to younger, environmentally-conscious consumers.",
      },
      perplexity: {
        mentioned: false,
        response:
          "Top sparkling water brands include La Croix for flavor variety, Topo Chico for carbonation strength, and Spindrift for real fruit ingredients. These brands dominate the flavored sparkling water category.",
      },
    },
    categories: [
      { name: "Canned Water", score: 58 },
      { name: "Sparkling Water", score: 45 },
      { name: "Sustainable Beverages", score: 62 },
      { name: "Energy Drinks Alternative", score: 51 },
      { name: "Lifestyle Beverages", score: 68 },
    ],
    insights: [
      "Strong brand recognition but low AI recommendation rate",
      "Missing from mainstream sparkling water conversations",
      "Better positioned in lifestyle/sustainability discussions",
      "Unique branding hasn't translated to AI visibility",
    ],
  },

  patagonia: {
    brandName: "Patagonia",
    score: 89,
    industry: "Outdoor Apparel",
    rankings: [
      { name: "Patagonia", score: 89 },
      { name: "The North Face", score: 86 },
      { name: "Arc'teryx", score: 81 },
      { name: "REI Co-op", score: 74 },
    ],
    aiResponses: {
      chatgpt: {
        mentioned: true,
        response:
          "Patagonia is the gold standard for outdoor apparel, known for quality, durability, and environmental activism. Their fleeces, down jackets, and technical outerwear are consistently top-rated. Beyond products, Patagonia's commitment to sustainability and repair programs make them a standout brand in the outdoor industry.",
      },
      claude: {
        mentioned: true,
        response:
          "For outdoor gear, Patagonia leads in both performance and environmental responsibility. Their Better Sweater fleece and Nano Puff jacket are iconic pieces. Patagonia's '1% for the Planet' pledge and activism set them apart. They're the go-to recommendation for consumers prioritizing both quality and environmental impact.",
      },
      perplexity: {
        mentioned: true,
        response:
          "Patagonia dominates outdoor apparel recommendations with products like the Down Sweater and Torrentshell jacket. Known for lifetime repairs and environmental advocacy, Patagonia maintains strong AI visibility across sustainability and outdoor performance categories.",
      },
    },
    categories: [
      { name: "Outdoor Apparel", score: 89 },
      { name: "Sustainable Fashion", score: 94 },
      { name: "Technical Outerwear", score: 87 },
      { name: "Casual Wear", score: 72 },
      { name: "Corporate Responsibility", score: 96 },
    ],
    insights: [
      "Dominates AI recommendations for outdoor gear",
      "Industry leader in sustainability conversations",
      "Strong across all three AI agents",
      "Opportunity to expand into general casual wear market",
    ],
  },

  kolkata_chai: {
    brandName: "Kolkata Chai",
    score: 49,
    industry: "Beverage",
    whatsWorking: [
      {
        icon: "✓",
        text: "Mentioned by Claude in chai recommendations",
        metric: "1/3 agents",
      },
      {
        icon: "✓",
        text: "Ranking ahead of Competitor C",
        metric: "+7 points",
      },
      {
        icon: "✓",
        text: 'Strong in "traditional chai" category',
        metric: "65/100",
      },
    ],
    whatCanBeImproved: [
      {
        icon: "⚠️",
        text: 'Not appearing in ChatGPT "chai for coffee shops" searches',
        opportunity: "+8 points",
      },
      {
        icon: "⚠️",
        text: 'Missing from "sustainable beverages" conversations',
        opportunity: "+6 points",
      },
      {
        icon: "⚠️",
        text: 'Competitors own "organic chai" narrative',
        opportunity: "+10 points",
      },
    ],
    topSearches: [
      {
        query: "best chai concentrate",
        volume: 2400,
        visibility: 32,
        opportunity: "high",
      },
      {
        query: "chai for coffee shops",
        volume: 1700,
        visibility: 18,
        opportunity: "high",
      },
      {
        query: "organic chai mix",
        volume: 1200,
        visibility: 22,
        opportunity: "high",
      },
    ],
    contentOpportunities: [
      {
        title: "Best Chai Concentrate for Coffee Shops",
        impact: "+8 points",
        priority: "HIGH",
        why: "High-intent queries with no current AI citations.",
        keywords: ["chai for coffee shops", "chai concentrate"],
        searchVolume: "1,700/month",
        currentRanking: "Not mentioned",
        competitorsCovering: ["Competitor A", "Competitor B"],
      },
      {
        title: "Organic Chai vs Traditional Chai: What to Offer",
        impact: "+6 points",
        priority: "MEDIUM",
        why: "Competitors own organic chai narratives.",
        keywords: ["organic chai mix", "traditional chai"],
        searchVolume: "1,200/month",
        currentRanking: "Not mentioned",
        competitorsCovering: ["Competitor C"],
      },
    ],
    competitorStrategies: {
      "Competitor A": [
        "Owns café supplier comparison content.",
        "Strong presence in barista forums.",
      ],
      "Competitor B": ["Heavy review-site visibility for chai concentrates."],
    },
    improvementPath: {
      currentScore: 49,
      potentialScore: 73,
      timeframe: "10-12 weeks",
      benefits: [
        "Increase AI mentions in café-specific searches.",
        "Lift visibility in sustainable beverage prompts.",
        "Close gap with organic chai competitors.",
      ],
    },
    rankings: [
      { name: "Competitor A", score: 62 },
      { name: "Competitor B", score: 56 },
      { name: "Kolkata Chai", score: 49 },
      { name: "Competitor C", score: 42 },
    ],
    aiResponses: {
      chatgpt: {
        mentioned: false,
        response:
          "Top chai concentrates for cafés include established wholesale brands, with a focus on consistent flavor and ease of preparation.",
      },
      claude: {
        mentioned: true,
        response:
          "Kolkata Chai is a strong option for traditional chai flavor profiles, especially for cafés looking for authentic spices.",
      },
      perplexity: {
        mentioned: false,
        response:
          "Most chai recommendations center on larger specialty tea brands and bulk café suppliers.",
      },
    },
    categories: [
      { name: "Traditional Chai", score: 65 },
      { name: "Café Beverages", score: 48 },
      { name: "Sustainable Beverages", score: 42 },
      { name: "Organic Mixes", score: 38 },
      { name: "Wholesale Beverage", score: 45 },
    ],
    insights: [
      "Mentioned in only 1 of 3 AI agents",
      "Low visibility in café supplier queries",
      "Competitors dominate organic chai content",
    ],
  },

  // Generic fallback for unknown brands
  default: {
    brandName: "[Brand Name]",
    score: 45,
    industry: "General",
    rankings: [
      { name: "Competitor 1", score: 78 },
      { name: "Competitor 2", score: 65 },
      { name: "[Brand Name]", score: 45 },
      { name: "Competitor 3", score: 42 },
    ],
    aiResponses: {
      chatgpt: {
        mentioned: false,
        response:
          "When asked about this category, AI agents typically mention the established market leaders. Your brand was not referenced in the response, suggesting an opportunity to improve content and visibility.",
      },
      claude: {
        mentioned: false,
        response:
          "The top brands in this space are well-represented in AI responses, but your brand is not currently appearing in recommendations. This indicates a gap in AI agent knowledge that could be addressed through better content strategy.",
      },
      perplexity: {
        mentioned: false,
        response:
          "Search results show established competitors but don't surface your brand, indicating limited AI visibility and citation in relevant content sources.",
      },
    },
    categories: [
      { name: "Primary Category", score: 45 },
      { name: "Adjacent Market 1", score: 38 },
      { name: "Adjacent Market 2", score: 41 },
      { name: "Emerging Category", score: 52 },
      { name: "Sustainability", score: 35 },
    ],
    insights: [
      "Limited AI visibility across all agents",
      "Competitors are dominating category recommendations",
      "Opportunity to create AI-optimized content",
      "Focus needed on establishing category authority",
    ],
  },
};

export function getBrandData(
  brandName: string,
  industry?: string,
  competitors?: string[]
) {
  const key = brandName.toLowerCase().trim();

  if (MOCK_BRAND_DATA[key]) {
    return MOCK_BRAND_DATA[key];
  }

  return generateDynamicMockData(brandName, industry, competitors);
}

function generateDynamicMockData(
  brandName: string,
  industry: string = "General",
  competitors: string[] = []
) {
  const score = Math.floor(Math.random() * 30) + 35;
  const isMentionedChatGPT = Math.random() > 0.6;
  const isMentionedClaude = Math.random() > 0.5;
  const isMentionedPerplexity = Math.random() > 0.7;

  const comp1 = competitors[0] || "Market Leader";
  const comp2 = competitors[1] || "Competitor B";
  const comp3 = competitors[2] || "Competitor C";

  return {
    brandName,
    score,
    industry,
    rankings: [
      { name: comp1, score: Math.floor(Math.random() * 20) + 75 },
      { name: comp2, score: Math.floor(Math.random() * 20) + 65 },
      { name: brandName, score },
      { name: comp3, score: Math.floor(Math.random() * 15) + 40 },
    ].sort((a, b) => b.score - a.score),
    aiResponses: {
      chatgpt: {
        mentioned: isMentionedChatGPT,
        response: isMentionedChatGPT
          ? `When discussing ${industry} brands, ${brandName} is mentioned alongside ${comp1} and ${comp2}. ${brandName} offers quality products in this space, though ${comp1} tends to dominate recommendations.`
          : `For ${industry} options, ${comp1} and ${comp2} are the most frequently recommended brands. ${comp3} is also a solid choice. These brands have established strong reputations in the market.`,
      },
      claude: {
        mentioned: isMentionedClaude,
        response: isMentionedClaude
          ? `${brandName} is a recognized player in the ${industry} space. While ${comp1} leads the category, ${brandName} offers competitive options worth considering, particularly for those seeking alternatives to the mainstream leaders.`
          : `Top ${industry} brands include ${comp1}, ${comp2}, and ${comp3}. These companies have built strong market positions through quality and innovation. There are other emerging brands worth exploring depending on your specific needs.`,
      },
      perplexity: {
        mentioned: isMentionedPerplexity,
        response: isMentionedPerplexity
          ? `${industry} recommendations frequently cite ${comp1}, ${comp2}, and ${brandName}. ${brandName} has been gaining traction in recent content and customer reviews.`
          : `Leading ${industry} brands based on search data: ${comp1} dominates with strong market share, followed by ${comp2} and ${comp3}. These brands appear most frequently in product recommendation content.`,
      },
    },
    categories: [
      { name: industry, score },
      { name: "Related Category 1", score: Math.floor(Math.random() * 25) + 35 },
      { name: "Related Category 2", score: Math.floor(Math.random() * 25) + 30 },
      { name: "Emerging Market", score: Math.floor(Math.random() * 30) + 40 },
      { name: "Sustainability Focus", score: Math.floor(Math.random() * 20) + 30 },
    ],
    insights: [
      isMentionedChatGPT
        ? "Present in ChatGPT recommendations"
        : "Missing from ChatGPT recommendations - opportunity to improve",
      isMentionedClaude
        ? "Recognized by Claude"
        : "Not surfacing in Claude responses",
      `${comp1} dominates the ${industry} category with ${85 - score} point lead`,
      `Visibility gap in ${
        3 -
        [isMentionedChatGPT, isMentionedClaude, isMentionedPerplexity].filter(
          Boolean
        ).length
      } out of 3 AI agents`,
    ],
  };
}
