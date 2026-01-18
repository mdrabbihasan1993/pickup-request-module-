export type Status = 'Pending' | 'Accepted' | 'Completed' | 'Declined';
export type ServiceType = 'Regular' | 'Express';

export interface Shipment {
  id: string;
  service: ServiceType;
  items: number;
  weight: string;
  status: Status;
  date: string;
  location: string;
  recipient?: string;
  riderName?: string;
  riderNumber?: string;
}

export interface StatItem {
  label: string;
  value: string;
  change: string;
  icon: any;
  color: string;
  bg: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}