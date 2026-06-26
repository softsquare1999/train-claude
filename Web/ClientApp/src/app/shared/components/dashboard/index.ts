import { Chart } from 'chart.js';

// Disable chart.js entry animations for every dashboard chart. The dashboard
// mounts ~13 charts at once and each plays a ~1s grow/sweep on render — all
// firing together, this dominated the Animations track and main-thread work on
// load. Static charts render instantly with no per-frame cost.
Chart.defaults.animation = false as any;

export { KpiCardComponent } from './kpi-card.component';
export { TrendChartComponent } from './trend-chart.component';
export { DonutChartComponent } from './donut-chart.component';
export { RevenueBarsComponent } from './revenue-bars.component';
export { TopAreasTableComponent } from './top-areas-table.component';
export { GaugeChartComponent } from './gauge-chart.component';
export { AreaChartComponent } from './area-chart.component';
export { BarRankChartComponent } from './bar-rank-chart.component';
export { SparklineStatComponent } from './sparkline-stat.component';
export { StackedBarChartComponent } from './stacked-bar-chart.component';
export { MultiLineChartComponent } from './multi-line-chart.component';
export { RadarChartComponent } from './radar-chart.component';
export { FunnelChartComponent } from './funnel-chart.component';
export { StatusTableComponent } from './status-table.component';
export { PieChartComponent } from './pie-chart.component';
export { PolarAreaChartComponent } from './polar-area-chart.component';
export { GroupedBarChartComponent } from './grouped-bar-chart.component';
export { ScatterChartComponent } from './scatter-chart.component';
export { TargetProgressComponent } from './target-progress.component';
export { ActivityFeedComponent } from './activity-feed.component';
export { HeatmapComponent } from './heatmap.component';
export { LeaderboardComponent } from './leaderboard.component';
export { EventListComponent } from './event-list.component';
export { NotificationListComponent } from './notification-list.component';

export type { DonutSegment } from './donut-chart.component';
export type { RevenueBar } from './revenue-bars.component';
export type { TopArea } from './top-areas-table.component';
export type {
  ChartSeries, FunnelStep, StatusRow, StatusTone,
  ScatterSeries, TargetItem, ActivityItem, LeaderItem, EventItem, NotificationItem,
} from './dashboard.models';
