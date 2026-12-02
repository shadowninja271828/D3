const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const withBasePath = (path) => `${basePath}${path}`;

export const gymConfig = {
  name: 'Royal Fitness',
  localName: 'রয়্যাল ফিটনেস',
  shortName: 'Royal Fitness',
  tagline: 'Strength, cardio, and guided floor training on College Road, Champadanga.',
  heroSubhead:
    'Built for lifters and beginners who show up consistently. Commercial free weights, full cardio deck, and attentive floor coaches open until 11:30 PM.',
  demoNotice: 'Demo showcase — contact numbers and social handles shown are non-active placeholders.',

  branding: {
    logo: withBasePath('/images/royal-fitness-logo.jpg'),
    heroImage: withBasePath('/images/hero-gym.jpg'),
    heroImageAlt: 'Royal Fitness Champadanga strength and cardio training floor',
    heroFallbackHighlights: [
      { label: 'Strength Floor', detail: 'Olympic racks, barbells & 2.5–40 kg dumbbells' },
      { label: 'Cardio Deck', detail: 'Commercial treadmills, bikes & conditioning zone' },
      { label: 'Floor Coaching', detail: 'Supportive trainers for form & progressive splits' },
      { label: 'Late Hours', detail: 'Open morning & evening shifts till 11:30 PM' },
    ],
  },

  heroStats: [
    { index: '01', value: '4.9 ★', label: '232 Google Reviews' },
    { index: '02', value: '11:30 PM', label: 'Late Evening Closing' },
    { index: '03', value: '₹625/mo', label: 'Starting Annual Rate' },
    { index: '04', value: 'COLLEGE RD', label: 'Champadanga · 712401' },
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
    coordinatesLabel: 'HOOGHLY · WEST BENGAL · 712401',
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
      code: '01',
      icon: 'Dumbbell',
      title: 'Strength & Free Weights',
      spec: 'Racks · Olympic Bars · 2.5–40 kg Dumbbells',
      description:
        'Full dumbbell racks, Olympic barbells, squat racks, and plate-loaded machines kept clean and serviceable.',
    },
    {
      id: 'cardio',
      code: '02',
      icon: 'Activity',
      title: 'Cardio & Conditioning',
      spec: 'Commercial Treadmills · Rowers · Bikes',
      description:
        'Commercial treadmills, cross-trainers, and rowing machines maintained for daily endurance and fat-loss work.',
    },
    {
      id: 'coaching',
      code: '03',
      icon: 'Users',
      title: 'Supportive Floor Coaching',
      spec: 'Form Correction · Beginner Splits · Spotting',
      description:
        'Approachable trainers on the floor to correct posture, guide beginners, and build progressive weekly splits.',
    },
    {
      id: 'functional',
      code: '04',
      icon: 'Flame',
      title: 'Functional & Core Zone',
      spec: 'Kettlebells · Bands · Mobility Floor',
      description:
        'Dedicated space for kettlebells, resistance bands, mobility drills, and bodyweight conditioning.',
    },
    {
      id: 'online',
      code: '05',
      icon: 'MonitorPlay',
      title: 'Online Classes Support',
      spec: 'Remote Guided Sessions · Home Fallback',
      description:
        'Guided remote workout sessions for travel or busy days when you cannot make it to the College Road floor.',
    },
    {
      id: 'nutrition',
      code: '06',
      icon: 'ClipboardList',
      title: 'Diet & Routine Guidance',
      spec: 'Bengali Home Meals · Workout Logs',
      description:
        'Practical home-friendly meal charts and progressive workout logs tailored to fat loss or lean muscle gain.',
    },
  ],

  plans: [
    {
      id: 'monthly',
      code: 'PLAN 01',
      name: 'Monthly',
      duration: '1 Month',
      price: '₹800',
      monthlyRate: 800,
      effectiveLabel: '₹800 / mo',
      savingsLabel: 'Standard flexible rate',
      barPercent: 100,
      summary: 'Month-to-month access with zero long-term commitment.',
      features: [
        'Full strength & cardio floor access',
        'Morning & evening shift flexibility',
        'On-floor trainer form assistance',
        'Locker & changing area access',
      ],
      featured: false,
    },
    {
      id: 'quarterly',
      code: 'PLAN 02',
      name: 'Quarterly',
      duration: '3 Months',
      price: '₹2,100',
      monthlyRate: 700,
      effectiveLabel: '₹700 / mo',
      savingsLabel: 'Save 12% vs monthly',
      barPercent: 87,
      summary: 'Structured 90-day training block to build measurable habits.',
      features: [
        'Everything in Monthly floor access',
        'Structured 12-week workout split',
        'Home-friendly diet guidance chart',
        'Monthly progress & posture check-in',
      ],
      featured: true,
    },
    {
      id: 'annual',
      code: 'PLAN 03',
      name: 'Annual',
      duration: '12 Months',
      price: '₹7,500',
      monthlyRate: 625,
      effectiveLabel: '₹625 / mo',
      savingsLabel: 'Save 22% vs monthly',
      barPercent: 78,
      summary: 'Lowest effective monthly fee for year-round consistency.',
      features: [
        'Unlimited floor access all year',
        'Quarterly body & strength check-ins',
        'Priority online class & routine support',
        'Updated diet & split adjustments',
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
