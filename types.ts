
export type LayerType = 'boundary' | 'native' | 'invasive' | 'wildlife' | 'community' | 'user' | 'corridor';

export interface PointFeature {
  id: string;
  type: LayerType;
  lat: number;
  lng: number;
  label: string;
  photoBefore?: string;
  photoAfter?: string;
  speciesId?: string;
}

export interface ZoneFeature {
  id: string;
  type: LayerType;
  coordinates: [number, number][];
  label: string;
  intensity?: number;
  image?: string; // New field for identifying images of the area
}

export interface PathFeature {
  id: string;
  type: 'corridor';
  coordinates: [number, number][];
  label: string;
}

export interface Species {
  id: string;
  name: string;
  scientificName: string;
  type: 'native' | 'invasive';
  description: string;
  image: string;
}

export interface LiveFeedEntry {
  id: string;
  source: 'drone' | 'camera';
  timestamp: string;
  image: string;
  label: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface MapViewState {
  center: [number, number];
  zoom: number;
}
