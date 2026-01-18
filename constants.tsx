
import { Shipment, StatItem } from './types';
import { Clock, Truck, CheckCircle, XCircle } from 'lucide-react';
import React from 'react';

export const COLORS = {
  darkBlue: '#1a3762',
  orange: '#ff751f',
  slateBlue: '#2d4a77',
};

export const INITIAL_SHIPMENTS: Shipment[] = [
  { id: 'PU-8821', service: 'Regular', items: 3, weight: '12.5kg', status: 'Pending', date: '2023-10-25 09:00', location: 'Main Warehouse', recipient: 'Amazon Hub' },
  { id: 'PU-8825', service: 'Express', items: 1, weight: '2.0kg', status: 'Accepted', date: '2023-10-24 14:30', location: 'Outlet B', recipient: 'Retail Store A' },
  { id: 'PU-8829', service: 'Regular', items: 5, weight: '45.0kg', status: 'Completed', date: '2023-10-23 11:15', location: 'Main Warehouse', recipient: 'Industrial Park' },
  { id: 'PU-8832', service: 'Regular', items: 2, weight: '5.5kg', status: 'Pending', date: '2023-10-25 10:45', location: 'Outlet A', recipient: 'City Center Storage' },
  { id: 'PU-8835', service: 'Express', items: 4, weight: '18.2kg', status: 'Declined', date: '2023-10-25 11:20', location: 'Main Warehouse', recipient: 'Port Terminal 3' },
  { id: 'PU-8840', service: 'Regular', items: 10, weight: '120.0kg', status: 'Accepted', date: '2023-10-25 13:00', location: 'North Dock', recipient: 'Export Zone' },
];

export const STATS_CONFIG: Omit<StatItem, 'value' | 'change'>[] = [
  { label: 'Pending', icon: Clock, color: 'text-[#ff751f]', bg: 'bg-orange-50' },
  { label: 'Accepted', icon: Truck, color: 'text-[#1a3762]', bg: 'bg-blue-50' },
  { label: 'Completed', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Declined', icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
];

export const CHART_DATA = [
  { name: 'Mon', volume: 45 },
  { name: 'Tue', volume: 52 },
  { name: 'Wed', volume: 38 },
  { name: 'Thu', volume: 65 },
  { name: 'Fri', volume: 48 },
  { name: 'Sat', volume: 24 },
  { name: 'Sun', volume: 15 },
];
