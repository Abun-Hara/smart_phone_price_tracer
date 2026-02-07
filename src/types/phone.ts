export type OperatingSystem =
  | 'Android'
  | 'iOS'
  | 'HarmonyOS'
  | 'KaiOS'
  | 'Tizen'
  | 'Other';

export interface Phone {
  id: string;
  name: string;
  brand: string;
  operatingSystem: OperatingSystem;
  price: number;
  previousPrice: number;
  currency: string;
  description?: string;
  cameraDescription?: string;
  imageUrl?: string;
  images?: string[];
  frontCameraMP?: number;
  backCameraMP?: number;
  cameraCount?: number;
  specs?: {
    ram?: string;
    battery?: string;
    storage?: string;
    screenSize?: string;
    weight?: string;
    chargerType?: string;
    network?: string;
  };
  releaseYear?: number;
}

export type PriceChangeDirection = 'up' | 'down' | 'unchanged';

export interface PriceUpdate {
  phoneId: string;
  price: number;
  previousPrice: number;
  timestamp: number;
}
