export interface Property {
  id: string;
  name: string;
  location: string;
  city: string;
  country: string;
  image: string;
  status: 'open' | 'rented' | 'sold';
  apy: number;
  tokenPrice: number;
  totalTokens: number;
  availableTokens: number;
  fundedPercent: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  description: string;
  monthlyRent: number;
}

export interface Investor {
  id: string;
  name: string;
  walletAddress: string;
  investedAmount: number;
  propertiesCount: number;
  status: 'active' | 'inactive';
}

export interface RentalIncome {
  id: string;
  propertyName: string;
  monthlyRent: number;
  distributedAmount: number;
  distributionDate: string;
  status: 'distributed' | 'pending';
}

export const properties: Property[] = [
  {
    id: '1',
    name: 'Palm Haven Airbnb',
    location: 'Lagos, Florida, USA',
    city: 'Florida',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
    status: 'open',
    apy: 12.4,
    tokenPrice: 250,
    totalTokens: 1000,
    availableTokens: 350,
    fundedPercent: 65,
    bedrooms: 3,
    bathrooms: 2,
    area: 2400,
    description: 'Luxurious waterfront property with stunning ocean views. This premium Airbnb investment offers exceptional returns with high occupancy rates year-round.',
    monthlyRent: 4500,
  },
  {
    id: '2',
    name: 'Falling View Airbnb',
    location: 'East Stroudsburg, Pennsylvania, USA',
    city: 'Pennsylvania',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    status: 'open',
    apy: 13.1,
    tokenPrice: 250,
    totalTokens: 800,
    availableTokens: 200,
    fundedPercent: 75,
    bedrooms: 3,
    bathrooms: 2,
    area: 2100,
    description: 'Mountain retreat property with breathtaking valley views. Perfect for vacation rentals with consistent booking throughout the seasons.',
    monthlyRent: 3800,
  },
  {
    id: '3',
    name: 'Lizella Airbnb Villa',
    location: 'Lizella, Georgia, USA',
    city: 'Georgia',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
    status: 'sold',
    apy: 15.7,
    tokenPrice: 250,
    totalTokens: 1200,
    availableTokens: 0,
    fundedPercent: 100,
    bedrooms: 5,
    bathrooms: 3,
    area: 3200,
    description: 'Elegant villa with modern amenities and private pool. Fully funded and generating consistent rental income for token holders.',
    monthlyRent: 6200,
  },
  {
    id: '4',
    name: 'Lakeview Bungalow',
    location: 'Humble, Texas, USA',
    city: 'Texas',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    status: 'rented',
    apy: 15,
    tokenPrice: 250,
    totalTokens: 600,
    availableTokens: 0,
    fundedPercent: 100,
    bedrooms: 3,
    bathrooms: 2,
    area: 1800,
    description: 'Cozy lakefront bungalow with private dock. Currently fully rented with long-term tenants providing stable income.',
    monthlyRent: 3200,
  },
  {
    id: '5',
    name: 'Luxe Airbnb in Glendale',
    location: 'Glendale, Arizona, USA',
    city: 'Arizona',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
    status: 'sold',
    apy: 14.1,
    tokenPrice: 250,
    totalTokens: 900,
    availableTokens: 0,
    fundedPercent: 100,
    bedrooms: 3,
    bathrooms: 2,
    area: 2000,
    description: 'Modern desert oasis with stunning sunset views. Premium location near entertainment and dining venues.',
    monthlyRent: 4100,
  },
  {
    id: '6',
    name: 'Premium Home in Richmond',
    location: 'Richmond, Virginia, USA',
    city: 'Virginia',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800',
    status: 'sold',
    apy: 15.3,
    tokenPrice: 250,
    totalTokens: 1100,
    availableTokens: 0,
    fundedPercent: 100,
    bedrooms: 4,
    bathrooms: 3,
    area: 2800,
    description: 'Historic district property with modern renovations. High demand location with excellent rental yields.',
    monthlyRent: 5500,
  },
  {
    id: '7',
    name: 'Deluxe Home in Tempe',
    location: 'Tempe, Arizona, USA',
    city: 'Arizona',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800',
    status: 'sold',
    apy: 13.2,
    tokenPrice: 250,
    totalTokens: 750,
    availableTokens: 0,
    fundedPercent: 100,
    bedrooms: 3,
    bathrooms: 2,
    area: 1950,
    description: 'University area property with consistent student and visitor demand. Excellent location near ASU campus.',
    monthlyRent: 3600,
  },
  {
    id: '8',
    name: 'Upscale Airbnb in Dallas',
    location: 'Dallas, Texas, USA',
    city: 'Texas',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800',
    status: 'sold',
    apy: 15,
    tokenPrice: 250,
    totalTokens: 1000,
    availableTokens: 0,
    fundedPercent: 100,
    bedrooms: 4,
    bathrooms: 2,
    area: 2600,
    description: 'Downtown Dallas luxury condo with city views. Prime location for business travelers and tourists.',
    monthlyRent: 5200,
  },
  {
    id: '9',
    name: 'The Johnson II',
    location: 'Austin, Texas, USA',
    city: 'Texas',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800',
    status: 'sold',
    apy: 14.4,
    tokenPrice: 250,
    totalTokens: 850,
    availableTokens: 0,
    fundedPercent: 100,
    bedrooms: 3,
    bathrooms: 2,
    area: 2200,
    description: 'Austin hill country retreat with modern amenities. Popular destination for music festivals and tech conferences.',
    monthlyRent: 4800,
  },
];

export const investors: Investor[] = [
  { id: '1', name: 'John Smith', walletAddress: '0x1234...5678', investedAmount: 25000, propertiesCount: 4, status: 'active' },
  { id: '2', name: 'Sarah Johnson', walletAddress: '0x2345...6789', investedAmount: 15000, propertiesCount: 2, status: 'active' },
  { id: '3', name: 'Mike Williams', walletAddress: '0x3456...7890', investedAmount: 50000, propertiesCount: 8, status: 'active' },
  { id: '4', name: 'Emily Brown', walletAddress: '0x4567...8901', investedAmount: 8000, propertiesCount: 1, status: 'inactive' },
  { id: '5', name: 'David Lee', walletAddress: '0x5678...9012', investedAmount: 32000, propertiesCount: 5, status: 'active' },
];

export const rentalIncomes: RentalIncome[] = [
  { id: '1', propertyName: 'Palm Haven Airbnb', monthlyRent: 4500, distributedAmount: 4200, distributionDate: '2024-01-15', status: 'distributed' },
  { id: '2', propertyName: 'Falling View Airbnb', monthlyRent: 3800, distributedAmount: 3600, distributionDate: '2024-01-15', status: 'distributed' },
  { id: '3', propertyName: 'Lakeview Bungalow', monthlyRent: 3200, distributedAmount: 0, distributionDate: '2024-02-15', status: 'pending' },
  { id: '4', propertyName: 'Luxe Airbnb in Glendale', monthlyRent: 4100, distributedAmount: 3900, distributionDate: '2024-01-15', status: 'distributed' },
  { id: '5', propertyName: 'The Johnson II', monthlyRent: 4800, distributedAmount: 0, distributionDate: '2024-02-15', status: 'pending' },
];

export const platformStats = {
  assetsOriginated: 12370000,
  propertiesListed: 48,
  totalInvestors: 6200,
  averageApy: 13.6,
  monthlyRentalIncome: 156000,
  totalInvestmentValue: 8500000,
};

export const partners = [
  { name: 'Arbitrum', logo: 'arbitrum' },
  { name: 'Circle', logo: 'circle' },
  { name: 'Plume', logo: 'plume' },
  { name: 'Chainlink', logo: 'chainlink' },
  { name: 'Socket', logo: 'socket' },
];

export const faqs = [
  {
    question: 'What is tokenized real estate?',
    answer: 'Tokenized real estate is a modern investment approach where property ownership is divided into digital tokens on a blockchain. Each token represents a fraction of the property, allowing investors to own portions of high-value real estate with lower capital requirements.',
  },
  {
    question: 'How do returns work?',
    answer: 'Returns come from two sources: rental income distributions (paid monthly to token holders proportionally) and potential property appreciation. Our platform handles all property management and distributes net rental income directly to your connected wallet.',
  },
  {
    question: 'Can I sell my tokens?',
    answer: 'Yes, tokens can be sold on supported secondary markets or transferred to other wallets. The liquidity depends on market demand, but we are working on integrated trading features to make this process seamless.',
  },
  {
    question: 'What are the risks?',
    answer: 'Like any investment, tokenized real estate carries risks including market fluctuations, vacancy periods, maintenance costs, and regulatory changes. We mitigate these through careful property selection, professional management, and transparent reporting.',
  },
  {
    question: 'How do I start investing?',
    answer: 'Simply connect your Web3 wallet, browse available properties, select the number of tokens you wish to purchase, and complete the transaction. Our platform guides you through each step of the process.',
  },
  {
    question: 'What properties are available?',
    answer: 'We focus on institutional-grade properties including vacation rentals, residential homes, and commercial properties in high-demand locations across the United States. Each property undergoes rigorous due diligence before listing.',
  },
];
