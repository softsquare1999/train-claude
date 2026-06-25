/** Shared types for the dashboard chart widgets */

export interface ChartSeries {
  label: string;
  data: number[];
  color: string;
  /** Optional fill color (used by area/radar); falls back to a translucent color */
  fill?: string;
}

export interface FunnelStep {
  label: string;
  value: number;
  color: string;
}

export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'muted';

export interface StatusRow {
  code: string;
  type: string;
  date: string;
  statusLabel: string;
  tone: StatusTone;
}

export interface ScatterSeries {
  label: string;
  color: string;
  points: { x: number; y: number }[];
}

export interface TargetItem {
  label: string;
  value: number;
  target: number;
  unit?: string;
  color: string;
}

export interface ActivityItem {
  icon: string;
  /** Tailwind bg-* class for the timeline dot */
  dotClass: string;
  title: string;
  time: string;
}

export interface LeaderItem {
  name: string;
  value: string;
  sub?: string;
}

export interface EventItem {
  day: string;
  month: string;
  title: string;
  time?: string;
  location?: string;
  /** Tailwind bg-* class for the date block */
  accent?: string;
}

export interface NotificationItem {
  icon: string;
  iconClass: string;
  title: string;
  message: string;
  time: string;
}
