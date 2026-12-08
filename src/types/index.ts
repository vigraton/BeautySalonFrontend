export interface Service {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: number;
}

export interface Services {
  services: Service;
  mode?: "default" | "form";
  selected?: boolean
  onClick?: () => void;
}

export interface Stylist {
  id: string;
  name: string;
  specialistIn: string;
  description: string;
}

export interface Stylists {
  stylists: Stylist;
  mode?: "default" | "form";
  selected?: boolean
  onClick?: () => void;
}

export interface Timetable {
  id?: string
  time: string
}
