const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const withBasePath = (path) => `${basePath}${path}`;

export const gymConfig = {
  name: 'Royal Fitness',
  localName: 'রয়্যাল ফিটনেস',
  shortName: 'Royal Fitness',
  eyebrow: 'NOW ENROLLING · CHAMPADANGA',
  heroLines: ['TRAIN HARD.', 'BUILD REAL.', 'STAY STRONG.'],
  tagline: 'Strength, cardio, and guided floor training on College Road, Champadanga.',
  heroDescription:
    'College Road’s dedicated strength and conditioning floor in Champadanga. Heavy free weights, commercial cardio, and attentive coaches open daily until 11:30 PM.',
  demoNotice: 'Demo showcase — contact numbers and social handles shown are non-active placeholders.',

  branding: {
    logo: withBasePath('/images/royal-fitness-logo.jpg'),
    heroImage:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
    heroImageAlt: 'Athlete gripping a loaded barbell in a dark strength gym',
  },

  highlightTags: [
    'STRENGTH TRAINING',
    'FREE WEIGHTS',
    'FAT LOSS',
    'CONDITIONING',
    'PERSONAL COACHING',
    'DIET GUIDANCE',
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
    coordinatesLabel: 'CHAMPADANGA · HOOGHLY · 712401',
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
      title: 'Strength Training',
      pill: 'Included',
      image:
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
      description: 'Squat racks, Olympic bars, and plate-loaded machines built for heavy progression.',
    },
    {
      id: 'free-weights',
      icon: 'Weight',
      title: 'Free Weights Floor',
      pill: 'Included',
      image:
        'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1000&q=80',
      description: 'Full dumbbell racks, adjustable benches, and cable stations kept clean and ready.',
    },
    {
      id: 'fat-loss',
      icon: 'Activity',
      title: 'Cardio & Fat Loss',
      pill: 'Included',
      image:
        'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1000&q=80',
      description: 'Commercial treadmills, upright bikes, and structured calorie-burn conditioning.',
    },
    {
      id: 'conditioning',
      icon: 'Flame',
      title: 'Functional & Core',
      pill: 'Included',
      image:
        'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1000&q=80',
      description: 'Kettlebells, mobility drills, and core conditioning for real-world stamina.',
    },
    {
      id: 'coaching',
      icon: 'Users',
      title: 'Personal Coaching',
      pill: 'from ₹1,500/mo',
      image:
        'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80',
      description: 'Hands-on form correction, beginner onboarding, and 1-on-1 strength coaching.',
    },
    {
      id: 'diet',
      icon: 'ClipboardList',
      title: 'Diet Guidance',
      pill: 'Included in 3M+',
      image:
        'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1000&q=80',
      description: 'Practical Bengali-home-friendly nutrition charts tailored to your weekly routine.',
    },
  ],

  plans: [
    {
      id: 'starter',
      name: 'STARTER',
      subtitle: 'Full gym floor access to build a steady habit.',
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
        'Locker & changing area access',
      ],
      featured: false,
    },
    {
      id: 'pro',
      name: 'ROYAL PRO',
      subtitle: 'Guided training splits + nutrition for faster results.',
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
        'Home-friendly diet guidance chart',
        'Monthly progress & form check-in',
      ],
      featured: true,
    },
    {
      id: 'elite',
      name: 'PERSONAL COACHING',
      subtitle: 'Dedicated coach supervision every session.',
      monthly: {
        price: '₹2,200',
        duration: '1 Month',
        suffix: '/month',
        note: 'Billed monthly · Priority slots',
      },
      quarterly: {
        price: '₹1,900',
        duration: '3 Months (₹5,700)',
        suffix: '/month',
        note: '₹5,700 billed quarterly · Save 14%',
      },
      features: [
        'Everything in Royal Pro',
        'Dedicated 1-on-1 floor coaching',
        'Weekly body & strength tracking',
        'Online workout support on travel days',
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
