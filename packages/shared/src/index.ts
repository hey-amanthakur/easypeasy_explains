import { z } from 'zod';

export const CategoryEnum = z.enum(['Personal Finance', 'Tech & Hardware']);
export type Category = z.infer<typeof CategoryEnum>;

export const ExplainerSchema = z.object({
  slug: z.string().min(2),
  category: CategoryEnum,
  updatedAt: z.string(),
  videoTitle: z.string().min(3),
  videoSummary: z.string().min(5),
  videoDuration: z.string().default('0:60'),
  featuredVideo: z.boolean().default(true),
  youtubeUrl: z.string().url(),
  instagramUrl: z.string().url(),
  question: z.string().min(5),
  tldr: z.string().min(10),
  analogyTitle: z.string().min(3),
  analogyText: z.string().min(10),
  takeaways: z.array(z.string()).min(1),
  details: z.array(z.string()).default([]),
});

export type ExplainerItem = z.infer<typeof ExplainerSchema>;

export const UpsertExplainerSchema = ExplainerSchema.extend({
  slug: z.string().optional(),
  updatedAt: z.string().optional(),
});

export type UpsertExplainerInput = z.infer<typeof UpsertExplainerSchema>;

export const PartnerInquirySchema = z.object({
  brand: z.string().min(2, 'Brand name is required'),
  email: z.string().email('Valid work email is required'),
  format: z.string().min(2).default('60s Explainer Integration'),
  brief: z.string().optional().default(''),
});

export const SuggestTopicSchema = z.object({
  category: z.string().min(2).default('Personal Finance'),
  topic: z.string().min(3, 'Please enter a topic or question'),
});

export const NewsletterSchema = z.object({
  email: z.string().email('Valid email address is required'),
});

export const SITE = {
  brandName: 'Easy Peasy Explains',
  handle: '@easypeasy_explains',
  tagline: "Complex Finance & Tech, Explained Like You're Five.",
  description:
    'Making complex finance and tech concepts dead-simple, zero jargon, 100% relatable analogies with Coco the Chimp.',
  email: 'hello@easypeasyexplains.com',
  youtubeChannelUrl: 'https://www.youtube.com/@easypeasy_explains',
  instagramProfileUrl: 'https://www.instagram.com/easypeasy_explains/',
  metrics: [
    { label: 'Explainers', value: '15+' },
    { label: 'Avg Length', value: '60 sec' },
    { label: 'Mascot', value: 'Coco 🐒' },
    { label: 'Brand Collabs', value: 'Open' },
  ],
  sponsorshipTiers: [
    {
      title: '60s Explainer Integration',
      badge: 'MOST POPULAR · SHORTS & REELS',
      description:
        'A native 15–20 second brand integration woven naturally into a high-retention 60-second finance or tech explainer.',
      bullets: [
        'Cross-posted on YouTube Shorts & Instagram Reels',
        'Custom analogy tying your product to the topic',
        'Pinned comment & link-in-bio tracking',
      ],
      note: 'Best for: Fintech apps, SaaS tools, consumer tech & accessories.',
    },
    {
      title: 'Dedicated Deep-Dive Explainer',
      badge: 'FULL SPOTLIGHT · 60-90 SEC',
      description:
        'A standalone explainer video breaking down your product, feature, or category using our signature ELI5 visual style.',
      bullets: [
        '100% share of voice with custom script & storyboard',
        'Includes companion AEO glossary article on this site',
        '30-day usage rights for paid social ads',
      ],
      note: 'Best for: Product launches, new hardware, fintech platforms.',
    },
    {
      title: '3-Part Branded Series',
      badge: 'HIGH IMPACT CAMPAIGN',
      description:
        'Three interconnected weekly explainers that educate your target audience from awareness to product adoption.',
      bullets: [
        'Consistent multi-week brand recall across Shorts & Reels',
        'Dedicated AEO hub linking all 3 videos',
        'Priority scheduling & performance recap',
      ],
      note: 'Best for: Category leadership & sustained quarterly campaigns.',
    },
  ],
};

export const SEED_EXPLAINERS: ExplainerItem[] = [
  {
    slug: 'home-loan-low-emi-trap',
    category: 'Personal Finance',
    updatedAt: '2026-12-09',
    videoTitle: 'The Home Loan "Low EMI" Trap! (30 Years vs 1 Extra EMI)',
    videoSummary:
      'A tiny 30-year EMI on a ₹50L loan quietly costs ~₹95L in interest alone. Paying 1 extra EMI a year chops ~6 years off your loan.',
    videoDuration: '0:58',
    featuredVideo: true,
    youtubeUrl: 'https://www.youtube.com/shorts/zQUpHN2yias',
    instagramUrl: 'https://www.instagram.com/easypeasy_explains/reels/',
    question: 'Why is a 30-year low EMI home loan a trap, and how does 1 extra EMI help?',
    tldr: 'Stretching a ₹50 Lakh home loan to 30 years lowers your monthly EMI slightly, but makes you pay ~₹95 Lakhs in interest—nearly double the loan itself. Paying just 1 extra EMI every year cuts ~6 years off the tenure and saves ₹25 Lakhs+ in interest.',
    analogyTitle: 'The Analogy: The Slow-Drip Bucket',
    analogyText:
      'A 30-year low EMI is like paying rent on a borrowed bucket of water that keeps refilling with interest every month. Dropping 1 extra EMI a year punches straight into the principal so the interest stops compounding.',
    takeaways: [
      'A 30-year tenure on a ₹50L loan can cost ~₹95L in interest alone.',
      'Prepaying just 1 extra EMI per year shaves ~6 years off a typical loan.',
      'Every rupee prepaid in the first 5 years saves multiples in future interest.',
    ],
    details: [
      'Banks love pitching 25–30 year tenures because the monthly EMI looks comfortable, while front-loading interest payments in the early years.',
      'If you cannot afford a shorter tenure upfront, automate a 5% annual EMI step-up or pay one extra EMI every year from your bonus.',
    ],
  },
  {
    slug: 'mutual-fund-2-percent-fee-trap',
    category: 'Personal Finance',
    updatedAt: '2026-12-05',
    videoTitle: 'How a "Tiny" 2% Mutual Fund Fee Eats ₹54 Lakhs of Your Wealth!',
    videoSummary:
      'A 2% Regular plan expense ratio sounds harmless—until compounding turns it into ₹54 Lakhs lost over 25 years.',
    videoDuration: '0:59',
    featuredVideo: true,
    youtubeUrl: 'https://www.youtube.com/shorts/5EAPRrof2q0',
    instagramUrl: 'https://www.instagram.com/easypeasy_explains/reels/',
    question: 'How much does a 2% mutual fund expense ratio actually cost over time?',
    tldr: 'A 2% annual fee (common in Regular mutual fund plans) does not just take 2% of your gains—it compounds against you every year. Over 25 years on a long-term SIP, that extra ~1%–1.5% commission compared to a Direct plan can silently eat ₹50 Lakhs+ of your final corpus.',
    analogyTitle: 'The Analogy: The Tiny Leak in Your Banana Basket',
    analogyText:
      'A 2% expense ratio looks like losing 2 bananas out of 100—but when your basket grows for 25 years, the distributor takes 2% of the entire tree every single season.',
    takeaways: [
      'Always check if your mutual fund says "Direct" instead of "Regular".',
      'Expense ratios are deducted daily from your NAV, even in down markets.',
      'Switching to low-cost Direct index or mutual funds keeps compounding on your side.',
    ],
    details: [
      'Regular plans include distributor commissions baked into the expense ratio every year for as long as you stay invested.',
      'Direct plans invest in the exact same portfolio with the exact same fund manager—just without the ongoing commission drag.',
    ],
  },
  {
    slug: 'term-insurance-vs-ulip',
    category: 'Personal Finance',
    updatedAt: '2026-12-02',
    videoTitle: 'Never Mix Insurance and Investment! (Term vs Endowment & ULIP)',
    videoSummary:
      'Mixing insurance and investing gives you low life cover and poor returns. Keep protection and wealth strictly separate.',
    videoDuration: '0:57',
    featuredVideo: true,
    youtubeUrl: 'https://www.youtube.com/shorts/CnirTG6q18s',
    instagramUrl: 'https://www.instagram.com/easypeasy_explains/reels/',
    question: 'Should you buy Term Insurance or a ULIP / Endowment plan?',
    tldr: 'Never mix insurance and investment. Buy a pure Term Life Insurance policy for high coverage (10x–15x annual income) at a low premium, and invest the rest in low-cost mutual funds or index funds. ULIPs and endowment plans lock your money in with high charges and weak returns.',
    analogyTitle: 'The Analogy: The Combination Toothbrush-and-Hammer',
    analogyText:
      'Buying a ULIP is like buying a 2-in-1 toothbrush and hammer. You pay extra for the gimmick, it is awkward to brush your teeth with, and it is terrible at driving nails.',
    takeaways: [
      'Pure Term Insurance gives 10x–20x higher life cover for a fraction of the premium.',
      'ULIPs & endowment policies deduct allocation, mortality, and management fees.',
      'Separating protection (Term) and wealth creation (Index/Mutual Funds) gives full liquidity.',
    ],
    details: [
      'Insurance agents pitch "money back" policies because commissions are far higher than on pure term plans.',
      'If something happens to you, your family needs a large payout—not a tiny sum-assured paired with a 5%–6% return.',
    ],
  },
  {
    slug: 'gaming-laptop-tgp-trap',
    category: 'Tech & Hardware',
    updatedAt: '2026-12-08',
    videoTitle: "Don't Buy a Gaming Laptop Without Checking TGP! (115W vs 45W)",
    videoSummary:
      'Why a full-wattage 115W RTX 5060 laptop crushes a power-starved 45W RTX 5070 in real games.',
    videoDuration: '0:58',
    featuredVideo: true,
    youtubeUrl: 'https://www.youtube.com/shorts/69Bui-um4q4',
    instagramUrl: 'https://www.instagram.com/easypeasy_explains/reels/',
    question: 'Why does GPU TGP matter more than just the RTX model number on gaming laptops?',
    tldr: 'TGP (Total Graphics Power, measured in Watts) decides how much electricity and speed a laptop GPU actually gets. A thin laptop with a 45W RTX 5070 is power-starved and will often lose in FPS to a thicker laptop running a full 115W RTX 5060.',
    analogyTitle: 'The Analogy: A Ferrari Engine Fed Through a Drinking Straw',
    analogyText:
      'Putting a higher-tier GPU chip at 45W inside an ultra-thin chassis is like dropping a Ferrari engine into a car and feeding it fuel through a coffee straw—it cannot breathe or hit top speed.',
    takeaways: [
      'Always check the GPU TGP (in Watts) in the laptop spec sheet before buying.',
      'A higher-wattage mid-tier GPU often beats a low-wattage higher-tier GPU.',
      'Check cooling vents and charger wattage (180W–240W+) as quick TGP clues.',
    ],
    details: [
      'Laptop makers are not always prominent with TGP numbers on storefront banners—check the manufacturer spec sheet or NVIDIA Control Panel.',
      'Thin-and-light creator laptops intentionally cap GPU wattage to keep heat and fan noise down.',
    ],
  },
  {
    slug: 'ssd-pcie-gen4-vs-gen5',
    category: 'Tech & Hardware',
    updatedAt: '2026-11-28',
    videoTitle: 'SSD Types & PCIe Generations Decoded in 60 Seconds',
    videoSummary:
      'M.2 is just the gum-stick shape! Learn NVMe vs SATA, PCIe Gen 3 vs Gen 4 vs Gen 5, and why TLC + DRAM beats cheap QLC.',
    videoDuration: '0:59',
    featuredVideo: true,
    youtubeUrl: 'https://www.youtube.com/shorts/DE12IzLZX6M',
    instagramUrl: 'https://www.instagram.com/easypeasy_explains/reels/',
    question: 'Do you actually need a PCIe Gen 5 SSD over Gen 4?',
    tldr: 'For 95% of users—including gamers, programmers, and 4K editors—a PCIe Gen 4 NVMe SSD (up to 7,400 MB/s) is the sweet spot. M.2 is only the physical gum-stick shape: always pick NVMe over M.2 SATA, and choose TLC flash with DRAM cache over cheap QLC drives.',
    analogyTitle: 'The Analogy: Shape vs. Highway Lane',
    analogyText:
      'M.2 is just the gum-stick shape of the car; SATA (550 MB/s) is a village dirt road while NVMe PCIe is a multi-lane expressway. Buying Gen 5 (14,000 MB/s) for normal gaming is like driving an F1 car in city traffic.',
    takeaways: [
      'M.2 is only the form factor—verify it is NVMe, not slow M.2 SATA.',
      'PCIe Gen 4 (up to 7,400 MB/s) is the sweet spot for PCs and PS5.',
      'Pick TLC flash with DRAM cache (or HMB) so speeds do not tank when the drive fills up.',
    ],
    details: [
      'PCIe slots are backward-compatible: a Gen 4 SSD works in a Gen 3 or Gen 5 slot, running at the slower of the two.',
      'Gen 5 drives run very hot and usually require chunky heatsinks for sustained workloads like 8K video or local AI.',
    ],
  },
  {
    slug: 'gaming-mouse-30000-dpi-myth',
    category: 'Tech & Hardware',
    updatedAt: '2026-12-09',
    videoTitle: 'Don\'t Fall for "30,000 DPI & 8000Hz" Gaming Mice!',
    videoSummary:
      '30,000 DPI is not accuracy and 8000Hz drains battery & CPU. Stick to 400–1600 DPI, 1000Hz, and a comfortable lightweight shape.',
    videoDuration: '0:56',
    featuredVideo: true,
    youtubeUrl: 'https://www.youtube.com/shorts/TMSEkXddiPw',
    instagramUrl: 'https://www.instagram.com/easypeasy_explains/reels/',
    question: 'Do you actually need a 30,000 DPI or 8000Hz polling rate gaming mouse?',
    tldr: 'No. 30,000 DPI just makes your cursor fly across the screen uncontrollably—almost all esports pros play between 400 and 1600 DPI. Similarly, 8000Hz polling drains wireless battery fast and stresses your CPU for a ~0.8ms difference over 1000Hz that humans cannot reliably feel.',
    analogyTitle: 'The Analogy: Steering Wheel Sensitivity',
    analogyText:
      'Cranking a mouse to 30,000 DPI is like making a car steering wheel turn 180 degrees when you sneeze—it is not precision, it is chaos.',
    takeaways: [
      'Stick to 400–1600 DPI and tune your in-game sensitivity instead.',
      '1000Hz polling (1ms) is plenty for competitive gaming without killing battery life.',
      'Mouse shape, weight, and clean skates matter far more than box-art sensor numbers.',
    ],
    details: [
      'Sensor marketing numbers sell boxes, but modern mid-range optical sensors already track faster than human hands can move.',
      'If you play on a 1080p or 1440p monitor, 800 DPI or 1600 DPI gives smooth pixel tracking without skipping.',
    ],
  },
];
