const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const withBasePath = (path) => `${basePath}${path}`;

export const gymConfig = {
  name: 'Royal Fitness',
  localName: 'রয়্যাল ফিটনেস',
  shortName: 'Royal Fitness',
  eyebrow: 'NOW ENROLLING · CHAMPADANGA',
  heroLines: ['STRENGTH.', 'STAMINA.', 'ROYALTY.'],
  tagline: 'Strength, cardio, and guided floor training on College Road, Champadanga.',
  heroDescription:
    'Champadanga’s dedicated strength and cardio training floor on College Road. Free weights, commercial cardio, functional conditioning, and supportive trainers — open late until 11:30 PM.',
  demoNotice: 'Demo showcase — contact numbers and social handles shown are non-active placeholders.',

  siteUrl: 'https://shadowninja271828.github.io/D3',

  branding: {
    logo: withBasePath('/images/royal-fitness-logo.jpg'),
    ogImage:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&h=630&q=85',
    heroImage:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
    heroImageAlt: 'Athlete gripping a heavy barbell in a dark strength gym',
  },

  marqueeItems: [
    'STRENGTH TRAINING',
    'CARDIO & CONDITIONING',
    'FREE WEIGHTS',
    'FLOOR COACHING',
    'FUNCTIONAL ZONE',
    'ONLINE CLASSES',
    'DIET GUIDANCE',
    'OPEN TILL 11:30 PM',
  ],

  contact: {
    phoneDisplay: '+91 98000 00000',
    phoneHref: 'tel:+919800000000',
    whatsappNumber: '919800000000',
    defaultTrialMessage:
      'Hi Royal Fitness, I would like to book a free trial session at your College Road, Champadanga branch.',
    instagramHandle: '@royalfitness.champadanga',
    instagramUrl: 'https://instagram.com/royalfitness.champadanga',
  },

  location: {
    streetAddress: 'College Road, Champadanga, West Bengal 712401',
    shortArea: 'College Road, Champadanga',
    landmark: 'Near Champadanga College More',
    googleMapsUrl: 'https://maps.app.goo.gl/oDvhSvVhMQURyAA88',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Royal+Fitness+College+Road+Champadanga+West+Bengal+712401&output=embed',
    coordinatesLabel: 'Champadanga, Hooghly · 712401',
  },

  hours: {
    summary: '5:30 AM – 11:30 PM',
    shifts: [
      { label: 'Morning Shift', time: '5:30 AM – 11:30 AM', days: 'Mon – Sat' },
      { label: 'Evening Shift', time: '4:00 PM – 11:30 PM', days: 'Mon – Sat' },
      { label: 'Sunday Open Floor', time: '6:00 AM – 11:00 AM', days: 'Sunday' },
    ],
  },

  trust: {
    googleRating: '4.9',
    reviewCount: 232,
    reviewSummaryText:
      'Members consistently highlight the well-maintained cardio and weight-training equipment, supportive trainers, motivating floor atmosphere, and affordable fees.',
  },

  facilities: [
    {
      id: 'strength',
      icon: 'Dumbbell',
      title: 'Strength & Free Weights',
      badge: 'Free Weights',
      image:
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
      description:
        'Full dumbbell racks, Olympic barbells, squat racks, and plate-loaded machines kept clean and serviceable.',
    },
    {
      id: 'cardio',
      icon: 'Activity',
      title: 'Cardio & Conditioning',
      badge: 'Fat Loss & Stamina',
      image:
        'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1000&q=80',
      description:
        'Commercial treadmills, cross-trainers, and rowing machines built for daily endurance and conditioning.',
    },
    {
      id: 'coaching',
      icon: 'Users',
      title: 'Guided Training Floor',
      badge: 'Supportive Coaches',
      image:
        'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80',
      description:
        'Approachable trainers on the floor to correct form, guide beginners, and structure weekly workout splits.',
    },
    {
      id: 'functional',
      icon: 'Flame',
      title: 'Functional & Core Zone',
      badge: 'Mobility & Core',
      image: null,
      description:
        'Dedicated space for kettlebells, resistance bands, mobility drills, and bodyweight conditioning.',
    },
    {
      id: 'online',
      icon: 'MonitorPlay',
      title: 'Online Classes Support',
      badge: 'Hybrid Access',
      image: null,
      description:
        'Guided remote workout sessions for days you cannot make it to the College Road floor.',
    },
    {
      id: 'nutrition',
      icon: 'ClipboardList',
      title: 'Diet & Routine Guidance',
      badge: 'Practical Plans',
      image: null,
      description:
        'Home-friendly Bengali meal charts and progressive workout logs tailored to your body goal.',
    },
  ],

  plans: [
    {
      id: 'monthly',
      tierLabel: 'STARTER',
      name: 'Monthly Plan',
      duration: '1 Month',
      price: '₹800',
      monthlyEquivalent: '₹800',
      billingSuffix: '/month',
      savingsTag: null,
      summary: 'Flexible month-to-month access with no long lock-in.',
      features: [
        'Full strength & cardio floor access',
        'Morning & evening shift flexibility',
        'Basic floor trainer assistance',
        'Locker & changing area access',
      ],
      featured: false,
    },
    {
      id: 'quarterly',
      tierLabel: 'QUARTERLY',
      name: 'Quarterly Plan',
      duration: '3 Months',
      price: '₹2,100',
      monthlyEquivalent: '₹700',
      billingSuffix: '/3 months',
      savingsTag: 'SAVE 12%',
      summary: 'Ideal 90-day block to build a steady training habit.',
      features: [
        'Everything in Starter floor access',
        'Structured 12-week workout split',
        'Home-friendly diet guidance chart',
        'Monthly progress & form check-in',
      ],
      featured: true,
    },
    {
      id: 'annual',
      tierLabel: 'ROYAL',
      name: 'Annual Plan',
      duration: '12 Months',
      price: '₹7,500',
      monthlyEquivalent: '₹625',
      billingSuffix: '/year',
      savingsTag: 'SAVE 22%',
      summary: 'Lowest monthly rate for year-round regular lifters.',
      features: [
        'Unlimited floor access all year',
        'Quarterly body & strength check-ins',
        'Priority online class & routine support',
        'Personalised diet & split updates',
      ],
      featured: false,
    },
  ],

  reviews: [
    {
      id: 'rev-1',
      author: 'Sayan Mukherjee',
      rating: 5,
      context: 'Regular Member · Strength & Cardio',
      text: 'Well-maintained machines and plenty of weights even during evening peak hours. Trainers actually pay attention to posture instead of leaving beginners on their own.',
    },
    {
      id: 'rev-2',
      author: 'Priyanka Das',
      rating: 5,
      context: 'Member · Morning Shift',
      text: 'Clean floor, friendly crowd, and very reasonable monthly fees for Champadanga. Open late enough that you never have to skip a session after work or college.',
    },
    {
      id: 'rev-3',
      author: 'Arindam Ghosh',
      rating: 5,
      context: 'Member · 1+ Year',
      text: 'Modern cardio and weight equipment with a focused, motivating atmosphere. Good guidance on both workout routine and practical daily diet.',
    },
  ],
};
