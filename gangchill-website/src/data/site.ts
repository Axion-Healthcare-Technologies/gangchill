export const site = {
  name: 'Gangchill',
  tagline: 'Connecting Producers. Empowering Markets. Building Sustainable Value.',
  // Fill in once management confirms official details; empty values are hidden.
  contact: { address: '', email: '', phone: '', linkedin: '', facebook: '' },
};
export const nav = [
  { label: 'Home', href: '/' }, { label: 'About Us', href: '/about-us' },
  { label: 'What We Do', href: '/what-we-do' }, { label: 'Our Impact', href: '/training-development' },
  { label: 'Partnerships', href: '/partnerships' }, { label: 'Contact Us', href: '/contact' },
];
export const partnerHref = '/contact?type=Partnership%20Opportunity';
export interface Item { title: string; text?: string }
export interface Block { heading: string; intro?: string; layout: 'grid' | 'steps' | 'list'; items: Item[]; note?: string }
export interface Page { slug: string; seoTitle: string; description: string; headline: string; lead: string; blocks: Block[]; cta: { heading: string; label: string; href: string } }

export const areas = [
  { title: 'Agriculture & Agri-tech', text: 'Exploring opportunities to strengthen agricultural productivity, market access and technology-enabled value chains.', href: '/agriculture-agritech', cta: 'Explore Agriculture' },
  { title: 'Fisheries & Blue Economy', text: 'Connecting fisheries producers with commercial markets through aggregation, sourcing and B2B supply relationships.', href: '/fisheries-blue-economy', cta: 'Explore Fisheries' },
  { title: 'Products & Services', text: 'Supporting market-oriented sourcing, product aggregation and business-to-business supply arrangements.', href: '/products-services', cta: 'Explore Our Offerings' },
];
export const steps: Item[] = [
  { title: 'Producer Network', text: 'Connecting with small-scale producers and suppliers.' },
  { title: 'Product Aggregation', text: 'Organizing product sourcing and aggregation to address commercial requirements.' },
  { title: 'Market Linkage', text: 'Building relationships with institutional and corporate buyers.' },
  { title: 'Value Creation', text: 'Supporting stronger commercial participation across agricultural and fisheries value chains.' },
];
export const products = ['Fresh Fish', 'Sun-Dried Fish', 'Other agricultural products, subject to portfolio confirmation'];
export const trainingAreas = ['Modern agricultural practices', 'Climate-smart agriculture', 'Agricultural technology awareness', 'Post-harvest management', 'Market-oriented production', 'Agribusiness and entrepreneurship'];

const cta = (heading: string, label: string, href = '/contact') => ({ heading, label, href });

export const pages: Page[] = [
  {
    slug: 'about-us', seoTitle: 'About Gangchill – Our Business and Mission',
    description: 'Gangchill is a Bangladesh-based enterprise connecting producers and markets across agriculture, AgriTech, fisheries and the Blue Economy.',
    headline: 'Building Connections Across Agriculture and Fisheries',
    lead: 'Gangchill is a Bangladesh-based enterprise working across agriculture, AgriTech, fisheries and the Blue Economy. We build stronger connections between producers and markets, create commercial opportunities and explore innovative approaches to value-chain development.',
    blocks: [
      { heading: 'Our story', layout: 'list', items: [{ title: 'Driven by opportunity. Built around connection.', text: 'Gangchill emerged from the recognition that producers and markets need stronger, more efficient connections. Gaps in market access, aggregation and commercial coordination can limit the opportunities available to small-scale producers. We bridge these gaps through market-oriented solutions, strategic relationships and practical value-chain development, with ambitions across agriculture, fisheries and emerging Blue Economy opportunities.' }] },
      { heading: 'Vision and mission', layout: 'grid', items: [
        { title: 'Our vision', text: 'A more connected, resilient and sustainable agricultural and fisheries ecosystem where producers can access opportunities and markets can source responsibly.' },
        { title: 'Our mission', text: 'To strengthen agricultural and fisheries value chains through market connectivity, commercial partnerships, responsible sourcing and practical development initiatives.' }] },
      { heading: 'Core values', layout: 'grid', items: [
        { title: 'Integrity', text: 'Building trust through transparency, accountability and responsible business practices.' },
        { title: 'Innovation', text: 'Exploring practical solutions to agricultural and fisheries value-chain challenges.' },
        { title: 'Collaboration', text: 'Working with producers, businesses, institutions and development partners.' },
        { title: 'Sustainability', text: 'Supporting responsible and resilient business practices.' },
        { title: 'Inclusion', text: 'Creating opportunities for participation across agricultural and fisheries value chains.' },
        { title: 'Excellence', text: 'Maintaining professionalism, quality and continuous improvement.' }] },
      { heading: 'Our approach', intro: 'Understanding. Connecting. Developing. Scaling.', layout: 'steps', items: [
        { title: 'Understand', text: 'Local production systems and market requirements.' },
        { title: 'Connect', text: 'Producers, suppliers and commercial buyers.' },
        { title: 'Develop', text: 'Practical business relationships and value-chain solutions.' },
        { title: 'Scale', text: 'Through collaboration, operational improvement and innovation.' }] },
    ],
    cta: cta('Building Better Connections Starts With a Conversation.', 'Contact Gangchill'),
  },
  {
    slug: 'what-we-do', seoTitle: 'Our Business – Agriculture, AgriTech & Fisheries | Gangchill',
    description: 'Market connectivity, product aggregation, commercial sourcing and technology-enabled solutions across agricultural and fisheries value chains.',
    headline: 'Creating Value Across Agricultural and Fisheries Supply Chains',
    lead: 'We work across interconnected sectors that contribute to food production, market access, commercial supply and sustainable economic development.',
    blocks: [
      { heading: 'Our business pillars', layout: 'grid', items: [
        { title: 'Agriculture & Agri-tech', text: 'Exploring opportunities in agricultural value-chain development, productivity and technology adoption.' },
        { title: 'Fisheries & Blue Economy', text: 'Developing market connections and commercial supply opportunities across fisheries value chains.' },
        { title: 'Product Aggregation & B2B Supply', text: 'Connecting fragmented supply with institutional and corporate market demand.' },
        { title: 'Training & Capacity Development', text: 'Facilitating knowledge and skills development for producers and value-chain participants.' }] },
      { heading: 'Our business model', intro: 'A market-oriented value-chain approach connecting small-scale fisheries suppliers with corporate buyers.', layout: 'steps', items: [
        { title: 'Supplier and producer engagement' }, { title: 'Product aggregation and coordination' },
        { title: 'Bulk sourcing and B2B supply' }, { title: 'Commercial buyer relationships' }],
        note: 'We are also exploring trade-finance-enabled supply-chain solutions, a developing capability.' },
      { heading: 'Geographic focus', intro: 'Our fisheries activities connect to these areas.', layout: 'grid', items: [{ title: "Satkhira" }, { title: 'Khulna' }, { title: "Cox's Bazar" }] },
    ],
    cta: cta('Looking for a sourcing or supply partner?', 'Discuss Your Requirements'),
  },
  {
    slug: 'agriculture-agritech', seoTitle: 'Agriculture & AgriTech – Gangchill',
    description: 'Gangchill explores market-oriented, technology-enabled approaches to agricultural value-chain development in Bangladesh.',
    headline: 'Advancing Agricultural Value Chains Through Innovation and Opportunity',
    lead: 'Agriculture is central to livelihoods, food security and economic development. We explore market-oriented solutions, encourage knowledge sharing and identify opportunities for technology-enabled agricultural development.',
    blocks: [
      { heading: 'Our focus areas', layout: 'grid', items: [
        { title: 'Agricultural Value-Chain Development', text: 'Supporting stronger connections between producers, suppliers and markets.' },
        { title: 'AgriTech & Innovation', text: 'Applying technology to improve coordination, information access and value-chain efficiency.' },
        { title: 'Market Access & Commercial Linkages', text: 'Connecting agricultural production with demand.' },
        { title: 'Sustainable Agricultural Practices', text: 'Promoting resource-efficient, environmentally responsible and climate-conscious approaches.' }] },
      { heading: 'Strategic areas', layout: 'grid', items: [
        { title: 'Smart Farming', text: 'Technology-enabled agricultural practices and awareness.' },
        { title: 'Crop Production', text: 'Improved production systems and agricultural productivity.' },
        { title: 'Post-Harvest Management', text: 'Reducing avoidable losses and improving handling and storage.' },
        { title: 'Farmer Development', text: 'Knowledge sharing and practical capacity building.' }] },
      { heading: 'Our commitment', layout: 'list', items: [{ title: 'More than production growth', text: 'Agricultural development requires stronger market connections, informed decision-making, practical innovation and collaboration across the entire value chain.' }] },
    ],
    cta: cta('Discuss agricultural collaboration', 'Discuss Agricultural Collaboration'),
  },
  {
    slug: 'fisheries-blue-economy', seoTitle: 'Fisheries & Blue Economy – Gangchill Bangladesh',
    description: 'Connecting small-scale fisheries suppliers with commercial buyers through aggregation, sourcing coordination and B2B supply in Bangladesh.',
    headline: 'Connecting Fisheries Producers with Growing Markets',
    lead: 'We strengthen fisheries value chains by connecting small-scale suppliers with commercial buyers through product aggregation, sourcing coordination and B2B market relationships.',
    blocks: [
      { heading: 'Understanding the challenge', layout: 'list', items: [{ title: 'Fragmented supply, uneven demand', text: 'Fisheries value chains involve multiple participants and fragmented supply networks. Small-scale suppliers may struggle to access consistent commercial demand, while institutional buyers need dependable sourcing and organized supply. We develop structured connections between the two.' }] },
      { heading: 'Our business approach', layout: 'steps', items: [
        { title: 'Supplier Engagement', text: 'Building relationships with small-scale fisheries suppliers.' },
        { title: 'Product Aggregation', text: 'Coordinating sourcing and aggregation to meet buyer requirements.' },
        { title: 'Commercial Supply', text: 'Facilitating bulk supply and B2B relationships with institutional buyers.' },
        { title: 'Market Development', text: 'Exploring ways to strengthen relationships and expand market access.' }] },
      { heading: 'Product categories', layout: 'grid', items: [
        { title: 'Fresh Fish', text: 'For commercial sourcing and bulk supply inquiries, subject to species, quality specifications and supply arrangements.' },
        { title: 'Sun-Dried Fish', text: 'Sourced for commercial buyers and B2B requirements, with attention to handling and buyer specifications.' }] },
      { heading: 'Blue Economy and sustainability', intro: 'We recognize the importance of responsible fisheries practices and sustainable use of aquatic resources.', layout: 'grid', items: [
        { title: 'Responsible fisheries sourcing' }, { title: 'Improved post-harvest handling' }, { title: 'Market transparency and coordination' },
        { title: 'Coastal livelihood development' }, { title: 'Reduced avoidable supply-chain losses' }, { title: 'Sustainable aquatic resource management' }],
        note: 'These are strategic focus areas, not certified sustainability outcomes.' },
    ],
    cta: cta('Looking for a reliable fisheries supply partner?', 'Discuss Bulk Supply'),
  },
  {
    slug: 'products-services', seoTitle: 'Products & B2B Supply – Gangchill',
    description: 'Fresh fish, sun-dried fish and B2B bulk supply, sourcing and aggregation services for commercial buyers in Bangladesh.',
    headline: 'Market-Ready Products. Business-Focused Supply Solutions.',
    lead: 'We connect product availability with commercial demand through sourcing coordination, aggregation and B2B supply arrangements.',
    blocks: [
      { heading: 'Our products', layout: 'grid', items: [
        { title: 'Fresh Fish', text: 'Fresh fisheries products for commercial sourcing and bulk supply inquiries.' },
        { title: 'Sun-Dried Fish', text: 'Sun-dried fish sourced for commercial buyers and B2B requirements.' },
        { title: 'Agricultural Products', text: 'Potential future categories, subject to confirmation of our active portfolio.' }] },
      { heading: 'Our services', layout: 'grid', items: [
        { title: 'Product Sourcing & Aggregation', text: 'Coordinating sourcing and aggregation from supplier networks to meet commercial requirements.' },
        { title: 'B2B Bulk Supply', text: 'Facilitating supply relationships between suppliers and institutional or corporate buyers.' },
        { title: 'Market Linkage', text: 'Connecting producers and suppliers with market opportunities.' },
        { title: 'Supply-Chain Coordination', text: 'Supporting sourcing, aggregation and delivery activities.' },
        { title: 'Trade Finance-Enabled Solutions', text: 'Exploring financial mechanisms that can support product movement and commercial transactions.' }] },
      { heading: 'How to work with us', layout: 'steps', items: [
        { title: 'Submit an inquiry', text: 'Share your product and sourcing requirements.' },
        { title: 'Discuss specifications', text: 'Identify quantity, product type, quality requirements and delivery expectations.' },
        { title: 'Review supply feasibility', text: 'Discuss sourcing availability and commercial arrangements.' },
        { title: 'Establish an arrangement', text: 'Agree on terms and proceed subject to mutual approval.' }] },
    ],
    cta: cta('Ready to share your sourcing requirements?', 'Submit a Business Inquiry', '/contact?type=Product%20Sourcing'),
  },
  {
    slug: 'training-development', seoTitle: 'Farmer Training & Development – Gangchill',
    description: 'Gangchill aims to facilitate farmer training, responsible sourcing and capacity development across agricultural and fisheries value chains in Bangladesh.',
    headline: 'Empowering Farmers Through Knowledge, Skills and Opportunity',
    lead: 'Meaningful progress goes beyond business growth. Through capacity development, responsible sourcing and market connectivity, we aim to contribute to a more productive, inclusive and sustainable agri-food ecosystem in Bangladesh.',
    blocks: [
      { heading: 'Our training areas', intro: 'Agriculture keeps evolving. We aim to facilitate accessible, application-oriented training with technical experts, institutions and development partners.', layout: 'grid', items: [
        { title: 'Modern Farming Practices', text: 'Improved production methods and practical techniques.' },
        { title: 'AgriTech Awareness', text: 'Digital tools and emerging agricultural technologies.' },
        { title: 'Climate-Smart Agriculture', text: 'Climate-resilient and resource-efficient practices.' },
        { title: 'Post-Harvest Management', text: 'Handling, storage and loss-reduction awareness.' },
        { title: 'Agribusiness Development', text: 'Business fundamentals, cost awareness and market participation.' },
        { title: 'Market Linkage & Awareness', text: 'Buyer requirements and agricultural value chains.' }] },
      { heading: 'Delivery approach', intro: 'Practical. Collaborative. Market-oriented.', layout: 'list', items: [
        { title: 'Proposed formats', text: 'Field-based workshops, expert-led sessions, group training, institutional collaboration, and digital learning resources.' },
        { title: 'Who it is for', text: 'Small-scale farmers, agricultural entrepreneurs, fisheries producers, farmer groups and cooperatives, young people interested in agribusiness, and community organizations.' }] },
      { heading: 'Upcoming training programmes', layout: 'list', items: [],
        note: 'Details of upcoming training sessions, registration opportunities and programme schedules will be published here when confirmed.' },
      { heading: 'Sustainability and responsible sourcing', layout: 'grid', items: [
        { title: 'Responsible Sourcing', text: 'Sourcing relationships that consider quality, supplier reliability and responsible practices.' },
        { title: 'Producer Engagement', text: 'Stronger connections with farmers, fisheries suppliers and value-chain participants.' },
        { title: 'Post-Harvest Efficiency', text: 'Better handling, storage and preservation to minimize avoidable losses.' },
        { title: 'Quality and Traceability', text: 'Working towards stronger quality processes and visibility across sourcing.' },
        { title: 'Resource Awareness', text: 'Efficient resource use and environmentally responsible practices.' },
        { title: 'Inclusive Market Participation', text: 'Market connections and opportunities for small-scale producers.' }] },
      { heading: 'Future projects and initiatives', intro: 'Shaped by market needs, operational capacity, collaboration and opportunities to create measurable value.', layout: 'grid', items: [
        { title: 'Producer Capacity-Building Programmes' }, { title: 'Digital Agriculture Solutions' }, { title: 'Value Addition & Post-Harvest Innovation' },
        { title: 'Market Access Initiatives' }, { title: 'Sustainable Fisheries & Blue Economy' }, { title: 'Strategic Collaboration' }] },
    ],
    cta: cta('Help build knowledge-driven agricultural communities.', 'Partner on Training Programmes', '/contact?type=Training%20%26%20Development'),
  },
  {
    slug: 'partnerships', seoTitle: 'Partnership Opportunities – Gangchill',
    description: 'Partner with Gangchill on sourcing, farmer training, investment and technology across Bangladesh’s agricultural and fisheries value chains.',
    headline: 'Collaboration That Creates Lasting Value',
    lead: 'Sustainable agricultural and fisheries development requires collective effort. We seek partnerships that combine expertise, resources, market access and innovation to create practical business and development opportunities.',
    blocks: [
      { heading: 'Partnership opportunities', layout: 'list', items: [
        { title: 'Corporate & B2B', text: 'Food processors, seafood distributors, wholesalers and retailers, hotels, restaurants and institutional buyers, agricultural input and technology businesses. Product sourcing, bulk supply, market linkages and supply-chain coordination.' },
        { title: 'Development & Institutional', text: 'Development organizations, NGOs, research institutions, universities, training providers and government bodies. Farmer training, capacity development, field-level initiatives and research collaboration.' },
        { title: 'Financial & Investment', text: 'Impact investors, venture capital, agribusiness investors, financial institutions and trade-finance providers. Business expansion, working capital, value-chain financing and financial innovation.' },
        { title: 'Technology & Innovation', text: 'AgriTech companies, digital platform and supply-chain technology providers, research organizations. Digital market connectivity, traceability and operational efficiency.' }] },
      { heading: 'Why partner with Gangchill', layout: 'grid', items: [
        { title: 'Access to Bangladesh’s agricultural and fisheries ecosystem' }, { title: 'Opportunities to connect with small-scale producers and suppliers' },
        { title: 'Market-oriented business collaboration' }, { title: 'Scope for joint initiatives across agriculture and fisheries' },
        { title: 'Potential to contribute to inclusive, sustainable value chains' }],
        note: 'These are partnership propositions, not guaranteed reach or verified outcomes.' },
    ],
    cta: cta('Let’s explore opportunities together.', 'Start a Partnership Discussion', '/contact?type=Partnership%20Opportunity'),
  },
];
