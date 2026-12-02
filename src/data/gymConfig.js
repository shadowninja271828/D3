const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const withBasePath = (path) => `${basePath}${path}`;

export const gymConfig = {
  name: 'Royal Fitness',
  localName: 'রয়্যাল ফিটনেস',
  shortName: 'Royal Fitness',
  tagline: 'Strength, cardio, and guided floor training on College Road, Champadanga.',
  heroHeadline: {
    lead: 'BUILT FOR',
    accent: 'REAL STRENGTH',
    tail: 'IN CHAMPADANGA.',
  },
  heroPitch:
    'Well-maintained free weights, commercial cardio machines, and supportive floor coaches on College Road—open morning and late evening until 11:30 PM.',
  demoNotice: 'Demo showcase — contact numbers and social handles shown are non-active placeholders.',

  branding: {
    logo: withBasePath('/images/royal-fitness-logo.jpg'),
    heroImage:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80',
    heroImageAlt: 'Royal Fitness dark iron strength and conditioning floor',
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

  featuredPrograms: [
    {
      id: 'strength',
      icon: 'Dumbbell',
      title: 'Strength & Free Weights',
      eyebrow: 'PRIMARY FLOOR',
      image:
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=80',
      description:
        'Squat racks, Olympic barbells, full dumbbell racks, and plate-loaded stations maintained for steady progressive overload.',
    },
    {
      id: 'coaching',
      icon: 'Users',
      title: 'Personal Coaching',
      eyebrow: 'GUIDED TRAINING',
      image:
        'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80',
      description:
        'Attentive floor trainers who correct posture, spot heavy sets, and structure practical weekly splits for beginners and regulars.',
    },
  ],

  compactPrograms: [
    {
      id: 'cardio',
      icon: 'Activity',
      title: 'Cardio & Conditioning',
      description:
        'Commercial treadmills, upright bikes, and endurance circuits for daily heart health and stamina.',
    },
    {
      id: 'mobility',
      icon: 'Flame',
      title: 'Fat Loss & Mobility',
      description:
        'Structured calorie-burn routines, kettlebell work, and core mobility drills without joint strain.',
    },
    {
      id: 'diet',
      icon: 'ClipboardList',
      title: 'Diet & Routine Guidance',
      description:
        'Home-friendly Bengali meal plans and clear workout logs tailored to sustainable body recomposition.',
    },
  ],

  plans: [
    {
      id: 'starter',
      name: 'Starter',
      tagline: 'Full floor access to build a steady weekly habit.',
      monthly: {
        price: '₹800',
        duration: '1 Month',
        suffix: '/month',
        note: 'Billed monthly · Zero joining fee',
      },
      quarterly: {
        price: '₹700',
        duration: '3 Months (₹2,100)',
        suffix: '/month',
        note: '₹2,100 billed quarterly · Save 12%',
      },
      features: [
        'Full strength & cardio floor access',
        'Morning & evening shift flexibility',
        'On-floor trainer form assistance',
      ],
      popular: false,
    },
    {
      id: 'royal-pro',
      name: 'Royal Pro',
      tagline: 'Structured training splits plus practical nutrition guidance.',
      monthly: {
        price: '₹1,200',
        duration: '1 Month',
        suffix: '/month',
        note: 'Billed monthly · Zero joining fee',
      },
      quarterly: {
        price: '₹1,000',
        duration: '3 Months (₹3,000)',
        suffix: '/month',
        note: '₹3,000 billed quarterly · Save 17%',
      },
      features: [
        'Everything in Starter floor access',
        'Personalised 12-week workout split',
        'Home-friendly diet chart & monthly check-in',
      ],
      popular: true,
    },
    {
      id: 'coaching-1on1',
      name: '1-on-1 Coaching',
      tagline: 'Dedicated trainer supervision during every workout session.',
      monthly: {
        price: '₹2,200',
        duration: '1 Month',
        suffix: '/month',
        note: 'Billed monthly · Priority shift slots',
      },
      quarterly: {
        price: '₹1,900',
        duration: '3 Months (₹5,700)',
        suffix: '/month',
        note: '₹5,700 billed quarterly · Save 14%',
      },
      features: [
        'Everything in Royal Pro',
        'Dedicated 1-on-1 floor coaching & spotting',
        'Weekly body & strength progress tracking',
      ],
      popular: false,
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
