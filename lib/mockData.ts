export interface Donor {
  id: string;
  name: string;
  age: number;
  bloodGroup: string;
  phone: string;
  email: string;
  location: string;
  active?: boolean;
  lastDonationDays?: number; // days since last donation (mock)
  rating?: number; // 1-5 mock rating
}

export interface Event {
  id: string;
  title: string;
  date: string;
  description: string;
  images: string[];
}

export interface Receiver {
  id: string;
  name: string;
  bloodGroup: string;
  phone: string;
  location: string;
  requested?: boolean; // has asked for donation
  success?: boolean; // recent donation successful
  lastActivityDays?: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'website' | 'organization';
}

export const mockDonors: Donor[] = [
  {
    id: '1',
    name: 'John Smith',
    age: 28,
    bloodGroup: 'O+',
    phone: '+1234567890',
    email: 'john.smith@email.com',
    location: 'New York, NY',
    active: true,
    lastDonationDays: 30,
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    age: 32,
    bloodGroup: 'A+',
    phone: '+1234567891',
    email: 'sarah.johnson@email.com',
    location: 'Los Angeles, CA',
    active: true,
    lastDonationDays: 45,
    rating: 4.6,
  },
  {
    id: '3',
    name: 'Michael Brown',
    age: 25,
    bloodGroup: 'B+',
    phone: '+1234567892',
    email: 'michael.brown@email.com',
    location: 'Chicago, IL',
    active: false,
    lastDonationDays: 20,
    rating: 4.7,
  },
  {
    id: '4',
    name: 'Emily Davis',
    age: 29,
    bloodGroup: 'AB+',
    phone: '+1234567893',
    email: 'emily.davis@email.com',
    location: 'Houston, TX',
    active: true,
    lastDonationDays: 60,
    rating: 4.9,
  },
  {
    id: '5',
    name: 'David Wilson',
    age: 35,
    bloodGroup: 'O-',
    phone: '+1234567894',
    email: 'david.wilson@email.com',
    location: 'Phoenix, AZ',
    active: true,
    lastDonationDays: 10,
    rating: 4.5,
  }
];

export const mockReceivers: Receiver[] = [
  { id: 'r1', name: 'Priya Nair', bloodGroup: 'O+', phone: '+14085551234', location: 'New York, NY', requested: true, success: true, lastActivityDays: 2 },
  { id: 'r2', name: 'Carlos Diaz', bloodGroup: 'A+', phone: '+14085552345', location: 'Los Angeles, CA', requested: true, success: false, lastActivityDays: 5 },
  { id: 'r3', name: 'Mei Chen', bloodGroup: 'B+', phone: '+14085553456', location: 'Chicago, IL', requested: false, success: false, lastActivityDays: 12 },
  { id: 'r4', name: 'Fatima Ali', bloodGroup: 'AB+', phone: '+14085554567', location: 'Houston, TX', requested: true, success: true, lastActivityDays: 1 },
];

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Community Blood Drive 2024',
    date: '2024-03-15',
    description: 'Annual community blood drive at the local community center',
    images: [
      'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop'
    ]
  },
  {
    id: '2',
    title: 'University Campus Drive',
    date: '2024-02-20',
    description: 'Blood donation camp organized at the university campus',
    images: [
      'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=600&fit=crop'
    ]
  },
  {
    id: '3',
    title: 'Corporate Partnership Event',
    date: '2024-01-10',
    description: 'Special blood donation event with corporate partners',
    images: [
      'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop'
    ]
  }
];

export const mockFAQs: FAQ[] = [
  {
    id: '1',
    question: 'Who can donate blood?',
    answer: 'Generally, healthy individuals aged 18-65 years, weighing at least 50kg (110 lbs), can donate blood. Specific eligibility criteria may vary.',
    category: 'organization'
  },
  {
    id: '2',
    question: 'How often can I donate blood?',
    answer: 'You can donate whole blood every 56 days (8 weeks). For platelets, you can donate every 7 days, up to 24 times per year.',
    category: 'organization'
  },
  {
    id: '3',
    question: 'Is blood donation safe?',
    answer: 'Yes, blood donation is completely safe. We use sterile, single-use equipment for each donor, and the process is conducted by trained medical professionals.',
    category: 'organization'
  },
  {
    id: '4',
    question: 'How do I register as a donor on this website?',
    answer: 'Click on the "Donate Blood" button, select "Register as Donor", and fill out the registration form with your details.',
    category: 'website'
  },
  {
    id: '5',
    question: 'How can I find a blood donor?',
    answer: 'Use our "Find a Donor" feature by specifying the blood group needed and location. Our system will show available donors.',
    category: 'website'
  },
  {
    id: '6',
    question: 'What should I do before donating blood?',
    answer: 'Get a good night\'s sleep, eat a healthy meal, drink plenty of fluids, and avoid alcohol 24 hours before donation.',
    category: 'organization'
  },
  {
    id: '7',
    question: 'How long does the donation process take?',
    answer: 'The entire process typically takes about 45-60 minutes, including registration, health screening, and the actual donation.',
    category: 'organization'
  },
  {
    id: '8',
    question: 'Can I update my donor information?',
    answer: 'Yes, you can log into your account and update your contact information, availability status, and other details.',
    category: 'website'
  }
];

export const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];