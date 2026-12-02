const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const withBasePath = (path) => `${basePath}${path}`;

export const gymConfig = {
  name: 'Royal Fitness',
  localName: 'রয়্যাল ফিটনেস',
  shortName: 'Royal Fitness',
  tagline: 'Strength, cardio, and guided floor training on College Road, Champadanga.',
  heroDescription:
    'Well-maintained free weights, commercial cardio machines, and supportive trainers open late until 11:30 PM—built for everyday consistency at honest local fees.',
  demoNotice: 'Demo showcase — contact numbers and social handles shown are non-active placeholders.',

  branding: {
    logo: withBasePath('/images/royal-fitness-logo.jpg'),
    heroImage: withBasePath('/images/hero-gym.jpg'),
    heroImageAlt: 'Royal Fitness training floor with cardio treadmills, power racks, and dumbbell racks',
  },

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
      description:
        'Full dumbbell racks, Olympic barbells, squat racks, and plate-loaded machines kept clean and serviceable.',
    },
    {
      id: 'cardio',
      icon: 'Activity',
      title: 'Cardio & Conditioning',
      description:
        'Commercial treadmills, cross-trainers, and upright bikes for daily fat-loss and stamina sessions.',
    },
    {
      id: 'coaching',
      icon: 'Users',
      title: 'Supportive Floor Coaching',
      description:
        'Approachable trainers on the floor to correct form, guide beginners, and structure weekly splits.',
    },
    {
      id: 'functional',
      icon: 'Flame',
      title: 'Functional & Core Zone',
      description:
        'Dedicated space for kettlebells, resistance bands, mobility drills, and bodyweight conditioning.',
    },
    {
      id: 'online',
      icon: 'MonitorPlay',
      title: 'Online Classes Support',
      description:
        'Guided remote workout sessions for days you cannot make it to the College Road floor.',
    },
    {
      id: 'nutrition',
      icon: 'ClipboardList',
      title: 'Diet & Routine Guidance',
      description:
        'Practical Bengali-home-friendly meal charts and progressive workout logs tailored to your goal.',
    },
  ],

  plans: [
    {
      id: 'monthly',
      name: 'Monthly Plan',
      duration: '1 Month',
      price: '₹800',
      effectiveMonthly: '₹800 / month',
      summary: 'Flexible month-to-month access with no long lock-in.',
      features: [
        'Full strength & cardio floor access',
        'Morning & evening shift flexibility',
        'Basic floor trainer assistance',
      ],
      featured: false,
    },
    {
      id: 'quarterly',
      name: 'Quarterly Plan',
      duration: '3 Months',
      price: '₹2,100',
      effectiveMonthly: '₹700 / month',
      summary: 'Ideal 90-day block to build a steady training habit.',
      features: [
        'Full strength, cardio & functional zone',
        'Structured 12-week workout split',
        'Home-friendly diet guidance included',
      ],
      featured: true,
    },
    {
      id: 'annual',
      name: 'Annual Plan',
      duration: '12 Months',
      price: '₹7,500',
      effectiveMonthly: '₹625 / month',
      summary: 'Lowest monthly rate for year-round regular lifters.',
      features: [
        'Unlimited floor access all year',
        'Quarterly progress & body check-ins',
        'Priority online class & routine support',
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
