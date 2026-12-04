export const WILDLIFE_DATA = {
  eyebrow: 'Wildlife & Biodiversity',
  heading: 'Guardians of the Brackish Delta.',
  subtitle:
    'From prehistoric estuarine crocodiles to over 200 resident and migratory bird species, terrestrial mammals, and nearby Olive Ridley nesting beaches.',
  featured: {
    eyebrow: 'Flagship Species · Crocodylus porosus',
    title: 'Estuarine Saltwater Crocodiles',
    description:
      'Bhitarkanika sustains roughly 70% of India’s wild estuarine crocodile population — over 1,800 individuals recorded in official Odisha Forest Department winter censuses, including giant adults exceeding 20 feet and rare white (Sankhua) morphs.',
    stats: [
      { label: 'Official Census', value: '1,800+' },
      { label: 'Share of India Total', value: '~70%' },
      { label: 'Conservation Start', value: '1975' },
    ],
    image: {
      basePath: '/images/optimized/hero-saltwater-crocodile',
      alt: 'Estuarine saltwater crocodile resting along a tidal mangrove bank in Bhitarkanika',
      width: 1376,
      height: 768,
    },
  },
  speciesGroups: [
    {
      id: 'avian',
      category: 'Migratory Birds & Birdwatching',
      title: '200+ Avian Species & Eight Kingfishers',
      description:
        'Known across Asia for mixed-species heronries at Bagagahana and Matha-Adia, the sanctuary shelters eight kingfisher species alongside winter influxes of Siberian and Himalayan migratory waterfowl from November to February.',
      highlights: [
        'Bagagahana & Matha-Adia Heronries',
        'Brown-winged & Collared Kingfishers',
        'Winter Migratory Waterfowl (Nov – Feb)',
      ],
      image: {
        basePath: '/images/optimized/hero-kingfisher-wetlands',
        alt: 'Brown-winged Kingfisher perched on a mangrove branch at Bhitarkanika',
        width: 1376,
        height: 768,
      },
    },
    {
      id: 'terrestrial',
      category: 'Terrestrial & Creek Fauna',
      title: 'Spotted Deer, Otters & Monitor Lizards',
      description:
        'Quiet forest glades and brackish river edges sustain herds of spotted deer (Chital), wild boars, water monitor lizards, smooth-coated otters, rhesus macaques, and elusive fishing cats.',
      highlights: [
        'Chital (Spotted Deer) & Wild Boars',
        'Water Monitor Lizards along Mudflats',
        'Smooth-Coated Otters & Fishing Cats',
      ],
      image: {
        basePath: '/images/optimized/wildlife-spotted-deer',
        alt: 'Spotted deer standing quietly in a sunlit Bhitarkanika mangrove clearing',
        width: 1376,
        height: 768,
      },
    },
    {
      id: 'marine-flora',
      category: 'Coastal & Botanical Web',
      title: '60+ Mangrove Species & Gahirmatha Coast',
      description:
        'Specialized breathing roots (pneumatophores) of Sundari, Avicennia marina, Rhizophora mucronata, and Bruguiera gymnorhiza border Gahirmatha Marine Wildlife Sanctuary — the world’s largest mass-nesting shore for Olive Ridley sea turtles.',
      highlights: [
        '60+ True & Associate Mangrove Species',
        'Gahirmatha Olive Ridley Arribada Coast',
        'Pneumatophore Tidal Root Systems',
      ],
      image: {
        basePath: '/images/optimized/place-habalikhati-shore',
        alt: 'Pristine coastal shoreline where Bhitarkanika mangroves meet the Bay of Bengal',
        width: 1376,
        height: 768,
      },
    },
  ],
};
