import { create } from 'zustand';
import type {
  ChartDataPoint,
  DashboardActiveRoute,
  DashboardRecentOrder,
  DashboardStats,
} from '../types';
import { api, isNetworkError } from '../lib/api';
import { enrichStatusChartPoints } from '../lib/dashboardStatusBreakdown';

const emptyStats: DashboardStats = {
  totalOrders: 0,
  ordersTotal: 0,
  ordersThisMonth: 0,
  ordersInTransit: 0,
  ordersDelivered: 0,
  ordersPending: 0,
  activeRoutes: 0,
  totalClients: 0,
  deliveryRate: 0,
  avgDeliveryTime: 0,
};

interface DashboardResponse {
  stats?: Partial<DashboardStats>;
  ordersChart?: ChartDataPoint[];
  statusChart?: ChartDataPoint[];
  routeStatusChart?: ChartDataPoint[];
  recentOrders?: DashboardRecentOrder[];
  activeRoutes?: DashboardActiveRoute[];
}

interface DashboardStore {
  stats: DashboardStats;
  ordersChart: ChartDataPoint[];
  statusChart: ChartDataPoint[];
  routeStatusChart: ChartDataPoint[];
  recentOrders: DashboardRecentOrder[];
  activeRoutesList: DashboardActiveRoute[];
  loading: boolean;
  loaded: boolean;
  fetchDashboard: () => Promise<void>;
}

function normalizeStats(partial?: Partial<DashboardStats>): DashboardStats {
  const merged = { ...emptyStats, ...(partial ?? {}) };
  const ordersTotal = Number(merged.ordersTotal ?? merged.totalOrders ?? 0) || 0;
  const ordersThisMonth = Number(merged.ordersThisMonth ?? 0) || 0;
  return {
    ...merged,
    ordersTotal,
    ordersThisMonth,
    totalOrders: ordersTotal,
  };
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  stats: emptyStats,
  ordersChart: [],
  statusChart: [],
  routeStatusChart: [],
  recentOrders: [],
  activeRoutesList: [],
  loading: false,
  loaded: false,

  fetchDashboard: async () => {
    set({ loading: true });
    try {
      const data = await api.get<DashboardResponse>('/dashboard/stats');
      set({
        stats: normalizeStats(data?.stats),
        ordersChart: Array.isArray(data?.ordersChart) ? data.ordersChart : [],
        statusChart: Array.isArray(data?.statusChart)
          ? enrichStatusChartPoints(data.statusChart)
          : [],
        routeStatusChart: Array.isArray(data?.routeStatusChart)
          ? data.routeStatusChart
          : [],
        recentOrders: Array.isArray(data?.recentOrders) ? data.recentOrders : [],
        activeRoutesList: Array.isArray(data?.activeRoutes) ? data.activeRoutes : [],
        loaded: true,
      });
    } catch (err) {
      if (isNetworkError(err)) {
        set({
          stats: emptyStats,
          ordersChart: [],
          statusChart: [],
          routeStatusChart: [],
          recentOrders: [],
          activeRoutesList: [],
        });
        return;
      }
      set({
        stats: emptyStats,
        ordersChart: [],
        statusChart: [],
        routeStatusChart: [],
        recentOrders: [],
        activeRoutesList: [],
        loaded: true,
      });
    } finally {
      set({ loading: false });
    }
  },
}));
