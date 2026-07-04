export interface Voter {
  id: string;
  name: string;
  age: number;
  state: string;
  party: string;
  sentiment: 'uncertain' | 'concerned' | 'excited' | 'cautiously optimistic';
  quote: string;
  region: string;
}

export interface StatCard {
  label: string;
  value: string | number;
  trend?: 'up' | 'down' | 'neutral';
  color: string;
}

export const voters: Voter[] = [
  {
    id: 'v1',
    name: 'Maria Gonzales',
    age: 34,
    state: 'AZ',
    party: 'Independent',
    sentiment: 'cautiously optimistic',
    quote: 'I see a lot of potential, but we have to be realistic about the challenges ahead.',
    region: 'Southwest',
  },
  {
    id: 'v2',
    name: 'James Thompson',
    age: 52,
    state: 'PA',
    party: 'Democrat',
    sentiment: 'excited',
    quote: 'This is a moment for renewal. I feel the energy in my community.',
    region: 'Northeast',
  },
  {
    id: 'v3',
    name: 'Linda Chen',
    age: 28,
    state: 'GA',
    party: 'Republican',
    sentiment: 'concerned',
    quote: 'The direction worries me. We need more stability and less division.',
    region: 'Southeast',
  },
  {
    id: 'v4',
    name: 'Robert Davis',
    age: 45,
    state: 'OH',
    party: 'Independent',
    sentiment: 'uncertain',
    quote: 'I honestly don\'t know what to think anymore. Everything feels up in the air.',
    region: 'Midwest',
  },
  {
    id: 'v5',
    name: 'Sarah Miller',
    age: 39,
    state: 'CO',
    party: 'Democrat',
    sentiment: 'cautiously optimistic',
    quote: 'There\'s reason for hope, but I\'m watching closely. Actions matter more than words.',
    region: 'West',
  },
  {
    id: 'v6',
    name: 'David Wilson',
    age: 61,
    state: 'FL',
    party: 'Republican',
    sentiment: 'concerned',
    quote: 'We\'ve lost something fundamental. I worry about what we\'re leaving our grandchildren.',
    region: 'Southeast',
  },
  {
    id: 'v7',
    name: 'Amara Okafor',
    age: 31,
    state: 'MI',
    party: 'Independent',
    sentiment: 'excited',
    quote: 'The diversity and creativity I see gives me so much hope for the next 250 years.',
    region: 'Midwest',
  },
  {
    id: 'v8',
    name: 'Tom Harrison',
    age: 58,
    state: 'TX',
    party: 'Republican',
    sentiment: 'uncertain',
    quote: 'I\'m waiting to see which direction we actually go. Talk is cheap.',
    region: 'Southwest',
  },
]

export const statCards: StatCard[] = [
  {
    label: 'Total Swing Voters Surveyed',
    value: 842,
    trend: 'neutral',
    color: 'blue',
  },
  {
    label: 'Cautiously Optimistic',
    value: '34%',
    trend: 'up',
    color: 'emerald',
  },
  {
    label: 'Concerned',
    value: '28%',
    trend: 'down',
    color: 'amber',
  },
  {
    label: 'Excited',
    value: '22%',
    trend: 'up',
    color: 'indigo',
  },
  {
    label: 'Uncertain',
    value: '16%',
    trend: 'neutral',
    color: 'slate',
  },
]

export const sentimentColors: Record<string, string> = {
  'cautiously optimistic': 'text-emerald-400',
  'concerned': 'text-amber-400',
  'excited': 'text-indigo-400',
  'uncertain': 'text-slate-400',
}

export const partyColors: Record<string, string> = {
  Democrat: 'text-blue-400',
  Republican: 'text-red-400',
  Independent: 'text-purple-400',
}

export const regions = ['All', 'Northeast', 'Southeast', 'Midwest', 'Southwest', 'West']
export const sentiments = ['All', 'cautiously optimistic', 'concerned', 'excited', 'uncertain']
// good enough
