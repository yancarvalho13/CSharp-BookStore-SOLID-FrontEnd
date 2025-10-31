export interface OSRMResponse {
  code: string;
  routes: OSRMRoute[];
  waypoints: OSRMWaypoint[];
}

export interface OSRMRoute {
  geometry: string; // polyline codificada
  distance: number;
  duration: number;
  weight: number;
  weight_name: string;
  legs: OSRMLeg[];
}

export interface OSRMLeg {
  steps: any[]; // geralmente vazio se não pedir `steps=true`
  summary: string;
  distance: number;
  duration: number;
  weight: number;
}

export interface OSRMWaypoint {
  hint: string;
  name: string;
  distance: number;
  location: [number, number]; // [lng, lat]
}
