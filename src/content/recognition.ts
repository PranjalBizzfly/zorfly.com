export type Recognition = {
  id: string;
  status: "verified" | "potential";
  platform: string;
  /** Text monogram (no trademarked logos). */
  mark: string;
  title: string;
  category: string;
  description: string;
  year?: number;
  proofUrl?: string;
};

/** Add an entry here ONLY after the award is issued and can be checked on the issuing platform (exact title, issuer, year, proof link). */
export const verifiedAwards: Recognition[] = [];

const P = (id: string, platform: string, mark: string, title: string, description: string): Recognition => ({
  id, status: "potential", platform, mark, title, category: "Assessment software", description,
});

export const recognitionPlatforms: Recognition[] = [
  P("g2", "G2", "G2", "Software Reviews", "A peer review marketplace where verified users rate B2B software."),
  P("capterra", "Capterra", "Ca", "Software Reviews", "A software directory with user reviews to help businesses compare tools."),
  P("getapp", "GetApp", "GA", "Software Reviews", "A business app discovery site with user reviews and comparisons."),
  P("software-advice", "Software Advice", "SA", "Software Reviews", "A software review and advisory platform for business buyers."),
  P("clutch", "Clutch", "Cl", "B2B Service Reviews", "A B2B ratings and reviews platform based on verified client interviews."),
  P("goodfirms", "GoodFirms", "GF", "B2B Service Reviews", "A research and review platform for service providers and software."),
  P("designrush", "DesignRush", "DR", "Agency Directory", "A B2B marketplace that lists and ranks agencies by service."),
];

export const recognitionThemes: { title: string; description: string; platforms: string[] }[] = [
  { title: "Industry Awards", description: "Independent industry programmes that recognise assessment software.", platforms: ["G2", "Clutch"] },
  { title: "Best Service Provider", description: "Recognition earned through verified client feedback on delivery and support.", platforms: ["Clutch", "GoodFirms"] },
  { title: "Best Assessment Software Company", description: "Category listings for assessment software providers.", platforms: ["DesignRush", "Clutch"] },
  { title: "B2B Service Excellence", description: "Signals of consistent quality for business customers.", platforms: ["Clutch", "GoodFirms"] },
  { title: "Customer Choice Awards", description: "Recognition driven by what real users say in public reviews.", platforms: ["Capterra", "GetApp", "Software Advice"] },
  { title: "Industry Rankings", description: "Category rankings that compare providers on public review data.", platforms: ["G2", "DesignRush"] },
  { title: "Software & Platform Review Recognition", description: "Badges awarded by software review platforms to well reviewed products.", platforms: ["G2", "Capterra", "GetApp"] },
];
