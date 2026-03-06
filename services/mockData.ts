
import { PointFeature, ZoneFeature, PathFeature, Species, LiveFeedEntry } from '../types';

export const CENTER_LAT = 11.35;
export const CENTER_LNG = 76.55;

export const TOTAL_AREA_HA = 2000;
export const INVADED_HA = 1400;
export const HEALTHY_HA = 600;

export const SPECIES_DATABASE: Species[] = [
  {
    id: 's1',
    name: 'Wattle (Black Wattle)',
    scientificName: 'Acacia mearnsii',
    type: 'invasive',
    description: 'Highly invasive species that consumes massive amounts of groundwater.',
    image: 'https://images.unsplash.com/photo-1596200215000-853378943f11?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 's2',
    name: 'Shola Tree',
    scientificName: 'Syzygium arnottianum',
    type: 'native',
    description: 'Keystone species of the Nilgiris shola forests.',
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=400'
  }
];

export const LIVE_FEEDS: LiveFeedEntry[] = [
  {
    id: 'f1',
    source: 'camera',
    timestamp: '2 mins ago',
    image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&q=80&w=400',
    label: 'Bengal Tiger near NH181'
  },
  {
    id: 'f2',
    source: 'drone',
    timestamp: '15 mins ago',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=400',
    label: 'Orthomosaic: Block B Clearing'
  }
];

export const BOUNDARY: ZoneFeature = {
  id: 'b1',
  type: 'boundary',
  label: 'Project Area (2,000 ha)',
  coordinates: [
    [11.33, 76.53], [11.37, 76.53], [11.37, 76.57], [11.33, 76.57], [11.33, 76.53]
  ]
};

export const ELEPHANT_PATHS: PathFeature[] = [
  {
    id: 'ep-main',
    type: 'corridor',
    label: 'Main Elephant Migration Corridor',
    // Adjusted for a "more slanted" trajectory across the map
    coordinates: [[11.368, 76.532], [11.350, 76.548], [11.332, 76.568]]
  }
];

const generateDots = (count: number, type: 'native' | 'invasive' | 'community', latRange: [number, number], lngRange: [number, number]): PointFeature[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${type}-dot-${i}`,
    type: type,
    lat: latRange[0] + Math.random() * (latRange[1] - latRange[0]),
    lng: lngRange[0] + Math.random() * (lngRange[1] - lngRange[0]),
    label: type === 'native' ? `Native Shola Sighting #${i + 1}` : 
           type === 'invasive' ? `Invasive Wattle Sighting #${i + 1}` : 
           `Community Location #${i + 1}`
  }));
};

export const NATIVE_TREES: PointFeature[] = generateDots(15, 'native', [11.335, 11.365], [76.535, 76.565]);
export const INVASIVE_TREES: PointFeature[] = generateDots(40, 'invasive', [11.335, 11.365], [76.535, 76.565]);

// --- NATIVE BLOBS (Irregular shapes like the image) ---
export const NATIVE_ZONES: ZoneFeature[] = [
  {
    id: 'nz-blob-1',
    type: 'native',
    label: 'Shola Blob Alpha',
    coordinates: [
      [11.338, 76.538], [11.342, 76.535], [11.346, 76.537], [11.348, 76.541],
      [11.345, 76.545], [11.341, 76.546], [11.337, 76.543], [11.336, 76.540], [11.338, 76.538]
    ]
  },
  {
    id: 'nz-blob-2',
    type: 'native',
    label: 'Healthy Core Cluster',
    coordinates: [
      [11.352, 76.558], [11.355, 76.556], [11.358, 76.559], [11.357, 76.563],
      [11.353, 76.564], [11.350, 76.561], [11.352, 76.558]
    ]
  }
];

// --- MUTHULAKSHMI'S FIELDS ---
export const GRAZING_ZONES: ZoneFeature[] = [
  {
    id: 'gz-field-1',
    type: 'community',
    label: "Muthulakshmi's North Grazing Field",
    coordinates: [
      [11.360, 76.540], [11.362, 76.543], [11.361, 76.547], [11.358, 76.548], 
      [11.356, 76.545], [11.357, 76.542], [11.360, 76.540]
    ]
  },
  {
    id: 'gz-field-2',
    type: 'community',
    label: "Muthulakshmi's Valley Pasture",
    coordinates: [
      [11.345, 76.550], [11.347, 76.554], [11.346, 76.558], [11.342, 76.559], 
      [11.339, 76.556], [11.340, 76.552], [11.345, 76.550]
    ]
  }
];

// --- INVASIVE BLOBS (Overlapping fields and corridors) ---
export const INVASIVE_ZONES: ZoneFeature[] = [
  {
    id: 'iz-blob-1',
    type: 'invasive',
    label: 'North Infestation Splatter',
    image: 'https://images.unsplash.com/photo-1596200215000-853378943f11?auto=format&fit=crop&q=80&w=600',
    coordinates: [
      [11.359, 76.542], [11.363, 76.541], [11.366, 76.544], [11.365, 76.548],
      [11.361, 76.550], [11.358, 76.547], [11.357, 76.543], [11.359, 76.542]
    ]
  },
  {
    id: 'iz-blob-2',
    type: 'invasive',
    label: 'Valley Encroachment Blob',
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=600',
    coordinates: [
      [11.342, 76.552], [11.346, 76.551], [11.349, 76.554], [11.348, 76.558],
      [11.344, 76.559], [11.341, 76.556], [11.340, 76.553], [11.342, 76.552]
    ]
  },
  {
    id: 'iz-blob-3',
    type: 'invasive',
    label: 'Corridor Pressure Area',
    image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=600',
    coordinates: [
      [11.353, 76.547], [11.356, 76.550], [11.355, 76.554], [11.351, 76.553], [11.350, 76.550], [11.353, 76.547]
    ]
  }
];

export const WILDLIFE_POINTS: PointFeature[] = [
  { id: 'w1', type: 'wildlife', lat: 11.352, lng: 76.542, label: 'Elephant Corridor Alpha' },
  { id: 'w2', type: 'wildlife', lat: 11.360, lng: 76.550, label: 'Tahr Grazing Point' }
];

export const COMMUNITY_POLYGONS: ZoneFeature[] = [
  ...GRAZING_ZONES
];

export const COMMUNITY_POINTS: PointFeature[] = [
  { id: 'cpt1', type: 'community', lat: 11.365, lng: 76.535, label: 'Community Nursery' }
];
