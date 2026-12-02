const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const withBasePath = (path) => `${basePath}${path}`;

export const gymConfig = {
  name: 'Royal Fitness',
  shortName: 'Royal Fitness',
  tagline: 'Strength, cardio, and guided floor training on College Road, Champadanga.',
  heroHeadline: {
    lead: 'BUILT FOR THOSE WHO',
    accent: 'SHOW UP EVERY DAY.',
  },
  heroPitch:
    'Commercial free weights, full cardio deck, and supportive floor coaches on College Road, Champadanga—open morning and late evening until 11:30 PM.',
  demoNotice: 'Demo showcase — contact numbers and social handles shown are non-active placeholders.',

  branding: {
    logo: withBasePath('/images/royal-fitness-logo.jpg'),
    heroImage:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80',
    heroImageAlt: 'Royal Fitness dark strength and conditioning training floor',
    quoteImage:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80',
    quoteImageAlt: 'Athlete preparing for a heavy barbell lift in a dark gym',
  },

  standardQuote: {
    eyebrow: 'THE ROYAL FITNESS STANDARD',
    quote:
      "YOUR BODY CAN STAND ALMOST ANYTHING. IT'S YOUR MIND YOU HAVE TO CONVINCE.",
    author: 'ROYAL FITNESS COACHING TEAM',
    role: 'College Road, Champadanga · Open till 11:30 PM',
  },

  contact: {
    phoneDisplay: '+91 98000 00000',
    phoneHref: 'tel:+919800000000',
    whatsappNumber: '919800000000',
    defaultTrialMessage:
      'Hi Royal Fitness, I would like to book my free trial session at your College Road, Champadanga branch.',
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
    coordinatesLabel: 'CHAMPADANGA · HOOGHLY · 712401',
  },

  hours: {
    summary: '5:30 AM – 11:30 AM · 4:00 PM – 11:30 PM',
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

  trainingWays: [
    {
      id: 'strength',
      number: '01',
      tag: 'POWER',
      title: 'STRENGTH TRAINING',
      description:
        'Build real-world power with progressive free-weight programs, squat racks, dumbbells, and coaches who know when to push.',
    },
    {
      id: 'conditioning',
      number: '02',
      tag: 'ENDURANCE',
      title: 'CONDITIONING',
      description:
        'Move faster and last longer through commercial cardio machines, fat-loss circuits, and functional conditioning built for daily stamina.',
    },
    {
      id: 'coaching',
      number: '03',
      tag: 'FOCUS',
      title: 'PERSONAL COACHING',
      description:
        'A one-to-one training and home-friendly diet plan engineered around your body, your College Road shift schedule, and your exact goal.',
    },
  ],

  plans: [
    {
      id: 'foundation',
      name: 'FOUNDATION',
      ctaLabel: 'CHOOSE FOUNDATION',
      tagline: 'Everything you need to build consistency.',
      monthly: {
        price: '800',
        duration: '1 Month',
        suffix: '/ month',
      },
      quarterly: {
        price: '700',
        duration: '3 Months (₹2,100)',
        suffix: '/ month',
      },
      features: [
        'Full gym floor & cardio access',
        'Morning & evening shift flexibility',
        'On-floor trainer form assistance',
      ],
      popular: false,
    },
    {
      id: 'all-access',
      name: 'ALL ACCESS',
      ctaLabel: 'CHOOSE ALL ACCESS',
      tagline: 'For members ready to train without limits.',
      monthly: {
        price: '1,200',
        duration: '1 Month',
        suffix: '/ month',
      },
      quarterly: {
        price: '1,000',
        duration: '3 Months (₹3,000)',
        suffix: '/ month',
      },
      features: [
        'Unlimited strength & cardio floor',
        'Structured 12-week workout split',
        'Home-friendly diet & monthly review',
      ],
      popular: true,
    },
    {
      id: 'performance',
      name: 'PERFORMANCE',
      ctaLabel: 'CHOOSE PERFORMANCE',
      tagline: 'Maximum accountability. Maximum progress.',
      monthly: {
        price: '2,200',
        duration: '1 Month',
        suffix: '/ month',
      },
      quarterly: {
        price: '1,900',
        duration: '3 Months (₹5,700)',
        suffix: '/ month',
      },
      features: [
        'Everything in All Access',
        'Dedicated 1-on-1 floor coaching',
        'Weekly body & strength tracking',
      ],
      popular: false,
    },
  ],

  reviews: [
    {
      id: 'rev-1',
      initials: 'SM',
      author: 'Sayan Mukherjee',
      rating: 5,
      context: 'Member since 2023 · Strength & Cardio',
      text: 'I came in wanting to build consistency after college. Twelve months later, the well-maintained machines and attentive trainers helped me lift heavier and stay disciplined every single week.',
    },
    {
      id: 'rev-2',
      initials: 'PD',
      author: 'Priyanka Das',
      rating: 5,
      context: 'Member · Morning Shift',
      text: 'Clean floor, friendly crowd, and very reasonable monthly fees for Champadanga. Open late enough that you never have to skip a session after work or college.',
    },
    {
      id: 'rev-3',
      initials: 'AG',
      author: 'Arindam Ghosh',
      rating: 5,
      context: 'Member · 1+ Year',
      text: 'Modern cardio and weight equipment with a focused, motivating atmosphere. Good guidance on both workout routine and practical daily diet.',
    },
  ],
};
