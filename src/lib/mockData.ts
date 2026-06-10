interface MockReportInput {
  idea: string;
  industry: string;
  stage: string;
  targetCustomer: string;
  revenueModel: string;
  competitor: string;
  unfairAdvantage: string;
  whyYou: string;
}

export function generateMockReport(input: MockReportInput) {
  const { idea, industry, stage, targetCustomer, competitor } = input;
  
  // Clean up title
  const cleanIdea = idea.split('.')[0] || "Startup Project";
  const title = cleanIdea.length < 30 ? cleanIdea : "Project " + industry;

  // Let's create some custom, realistic mock data depending on industry
  let gtmChannel = "Cold outbound email sequence + LinkedIn automation targeting VP of Sales";
  let gtmMessaging = `"Stop losing 10 hours a week on manual workflow routing. Automated workflows custom built for your team in under 5 minutes."`;
  let gtmPricing = "$49/month per seat, with a 14-day free trial to reduce friction.";
  let gtmBeachhead = "Mid-market software companies (50-200 employees) based in North America.";
  
  const harshTruths = [
    `The space is heavily crowded, and direct competitors like ${competitor || 'existing incumbents'} have deep capital reserves and existing customer relationships.`,
    `Customer acquisition costs (CAC) for ${industry} solutions are at an all-time high, making organic growth extremely difficult.`,
    `Vague value propositions will lead to high user churn; founders often overestimate willingness-to-pay for "nice-to-have" utilities.`,
    `Relying on public APIs or third-party platforms creates significant platform risk and minimal technical defensibility.`,
    `Founder-market fit is thin if you don't have direct, unfair channel access to the decision-makers in this specific niche.`
  ];

  const realOpportunities = [
    `There is a clear underserved micro-niche within ${targetCustomer || 'the target demographic'} that find existing tools too bloated or expensive.`,
    `Integrating lightweight AI automations can slash the time-to-value for new signups down to less than 2 minutes.`,
    `The macro trend of rising operational costs makes workflow automation highly appealing to corporate buyers.`,
    `A product-led growth (PLG) motion with self-serve onboarding could bypass long corporate sales cycles entirely.`,
    `The current stage (${stage}) offers a massive advantage to pivot quickly and co-design the MVP directly with your first 10 beta users.`
  ];

  const firstMove = "Identify 20 people matching your exact target customer profile on LinkedIn. Send them a personalized message asking for a 15-minute feedback call on their current daily bottlenecks—do NOT pitch them your solution yet.";
  
  const whatToReadNext = [
    "The Mom Test by Rob Fitzpatrick (learn how to talk to customers without asking them if they like your idea)",
    "Product-Led Growth by Wes Bush (understand how to build self-serve loops)",
    "Zero to One by Peter Thiel (on building defensible niches and avoiding head-on competition)"
  ];

  let clarityScore = 7;
  let verdict = "A promising concept in a highly competitive market—your success hinges entirely on hyper-focusing on a narrow niche rather than going broad.";
  
  const market = 7;
  let execution = 6;
  const timing = 8;
  let differentiation = 5;

  // Customize if the idea mentions something specific
  if (idea.toLowerCase().includes("ai") || idea.toLowerCase().includes("artificial")) {
    gtmChannel = "Product Hunt launch accompanied by high-quality video demonstrations on X (Twitter) and developer forums.";
    gtmMessaging = `"Real-time AI reasoning customized to your company's internal documentation, deployed in 1 click."`;
    gtmPricing = "Usage-based pricing (per 1,000 API calls) with a generous free tier of 10,000 tokens.";
    gtmBeachhead = "Solo builders and small indie hacker teams seeking immediate productivity boosts.";
    
    harshTruths[1] = "OpenAI, Anthropic, or Google can release a native feature next week that renders your core wrapper tool obsolete overnight.";
    harshTruths[3] = "Inference costs and rate limits could crush your profit margins if you do not implement aggressive caching and usage caps.";
    
    realOpportunities[1] = "You can leverage pre-trained large language models to build and launch a fully functional MVP within 48 hours.";
    realOpportunities[2] = "The developer community is actively seeking specialized, single-purpose AI micro-tools rather than massive, complex platforms.";
    
    clarityScore = 6;
    verdict = "High velocity concept with massive platform risk—validate willingness to pay immediately before writing complex custom code.";
    differentiation = 4;
  }

  // Adjust scores to look highly realistic
  if (stage.toLowerCase().includes("launch")) {
    clarityScore += 1;
    execution += 2;
  }
  
  return {
    title: title.substring(0, 40) + (title.length > 40 ? "..." : ""),
    tagline: `AI-powered automation tailored for ${industry}`,
    description: `A smart solution aimed at resolving key efficiency bottlenecks for ${targetCustomer}. The platform intends to streamline operational workflows, providing direct value-add to users at the ${stage} stage. Built around a core of modern web technologies, the solution aims to differentiate by offering extreme simplicity and fast setup times.`,
    harshTruths,
    realOpportunities,
    gtm: {
      channel: gtmChannel,
      messaging: gtmMessaging,
      pricing: gtmPricing,
      beachhead: gtmBeachhead
    },
    firstMove,
    clarityScore: Math.min(Math.max(clarityScore, 1), 10),
    verdict,
    scoreBreakdown: {
      market: Math.min(market, 10),
      execution: Math.min(execution, 10),
      timing: Math.min(timing, 10),
      differentiation: Math.min(differentiation, 10)
    },
    whatToReadNext
  };
}
