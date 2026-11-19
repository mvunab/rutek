import { useEffect, useMemo, useState } from 'react';
import {
  Package, Truck, CheckCircle2, AlertCircle, Map,
} from 'lucide-react';
import { StatCard } from '../../components/ui/Card';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { useDashboardStore } from '../../store/useDashboardStore';
import { EntityStatusBreakdown } from '../../components/dashboard/EntityStatusBreakdown';
import {
  chartPointsToStatusBreakdown,
  kpiOrdersTotalSubtitleFromStats,
  enrichStatusChartPoints,
  ordersWeeklyChartHasActivity,
} from '../../lib/dashboardStatusBreakdown';
import { DashboardActiveRoutes } from './DashboardActiveRoutes';
import { ACTIVE_ROUTES_PAGE_SIZE } from './dashboardActiveRoutesConstants';
import { DashboardOrdersChart } from './DashboardOrdersChart';
import { DashboardRecentOrders } from './DashboardRecentOrders';
import { DashboardSecondaryStats } from './DashboardSecondaryStats';
import { DashboardStatusPieChart } from './DashboardStatusPieChart';
import { DashboardWelcome } from './DashboardWelcome';

export function Dashboard() {
  const navigate = useNavigate();
  const { user, isSuperAdmin } = useAuthStore();
  const {
    stats,
    ordersChart,
    statusChart,
    routeStatusChart,
    recentOrders,
    activeRoutesList,
    loading,
    loaded,
    fetchDashboard,
  } = useDashboardStore();

  useEffect(() => {
    if (!isSuperAdmin) {
      void fetchDashboard();
    }
  }, [isSuperAdmin, fetchDashboard]);

  const [activeRoutesPage, setActiveRoutesPage] = useState(1);
  const activeRoutesTotalPages = Math.max(
    1,
    Math.ceil(activeRoutesList.length / ACTIVE_ROUTES_PAGE_SIZE),
  );
  const paginatedActiveRoutes = useMemo(() => {
    const start = (activeRoutesPage - 1) * ACTIVE_ROUTES_PAGE_SIZE;
    return activeRoutesList.slice(start, start + ACTIVE_ROUTES_PAGE_SIZE);
  }, [activeRoutesList, activeRoutesPage]);

  useEffect(() => {
    setActiveRoutesPage((p) => Math.min(p, activeRoutesTotalPages));
  }, [activeRoutesList.length, activeRoutesTotalPages]);

  const ordersTotal = stats.ordersTotal ?? stats.totalOrders ?? 0;
  const ordersThisMonth = stats.ordersThisMonth ?? 0;
  const showSkeletons = loading && !loaded;

  const routeStatusRows = useMemo(
    () => chartPointsToStatusBreakdown(routeStatusChart, 'route'),
    [routeStatusChart],
  );
  const orderStatusRows = useMemo(
    () => chartPointsToStatusBreakdown(statusChart, 'order'),
    [statusChart],
  );
  const routesTotal = useMemo(
    () => routeStatusRows.reduce((sum, row) => sum + row.count, 0),
    [routeStatusRows],
  );
  const ordersBreakdownTotal = useMemo(
    () => orderStatusRows.reduce((sum, row) => sum + row.count, 0),
    [orderStatusRows],
  );

  const effectiveStatusChart = useMemo(
    () => enrichStatusChartPoints(statusChart),
    [statusChart],
  );

  const ordersTotalSubtitle = useMemo(
    () => kpiOrdersTotalSubtitleFromStats(ordersThisMonth, ordersTotal),
    [ordersThisMonth, ordersTotal],
  );

  const hasOrdersChart = ordersChart.length > 0 || ordersWeeklyChartHasActivity(ordersChart);
  const hasStatusChart = effectiveStatusChart.some((p) => p.value > 0);
  const ordersChartWeekEmpty =
    ordersTotal > 0 && !ordersWeeklyChartHasActivity(ordersChart);

  if (isSuperAdmin) {
    return <Navigate to="/super-admin" replace />;
  }

  return (
    <div className="space-y-6">
      <DashboardWelcome userName={user?.name.split(' ')[0] ?? ''} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Pedidos totales"
          value={ordersTotal}
          subtitle={ordersTotalSubtitle}
          icon={<Package size={20} />}
          color="blue"
          loading={showSkeletons}
        />
        <StatCard
          title="En tránsito"
          value={stats.ordersInTransit}
          subtitle="Estado: en ruta"
          icon={<Truck size={20} />}
          color="violet"
          loading={showSkeletons}
        />
        <StatCard
          title="Entregados"
          value={stats.ordersDelivered}
          subtitle={`${stats.deliveryRate}% de efectividad`}
          icon={<CheckCircle2 size={20} />}
          color="emerald"
          loading={showSkeletons}
        />
        <StatCard
          title="Pendientes"
          value={stats.ordersPending}
          subtitle="Estado: pendiente"
          icon={<AlertCircle size={20} />}
          color="amber"
          loading={showSkeletons}
        />
      </div>

      <DashboardSecondaryStats
        activeRoutes={stats.activeRoutes}
        totalClients={stats.totalClients}
        deliveryRate={stats.deliveryRate}
        avgDeliveryTime={stats.avgDeliveryTime}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <EntityStatusBreakdown
          title="Rutas por estado"
          subtitle="Distribución de todos los itinerarios"
          icon={<Map size={18} />}
          total={routesTotal}
          rows={routeStatusRows}
          emptyMessage="No hay rutas registradas"
          onViewAll={() => navigate('/rutas')}
          viewAllLabel="Ver rutas"
        />
        <EntityStatusBreakdown
          title="Pedidos por estado"
          subtitle="Distribución de todos los pedidos"
          icon={<Package size={18} />}
          total={ordersBreakdownTotal || ordersTotal}
          rows={orderStatusRows}
          emptyMessage="No hay pedidos registrados"
          onViewAll={() => navigate('/pedidos')}
          viewAllLabel="Ver pedidos"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <DashboardOrdersChart
          data={ordersChart}
          hasOrdersChart={hasOrdersChart}
          ordersChartWeekEmpty={ordersChartWeekEmpty}
          ordersCount={ordersTotal}
        />
        <DashboardStatusPieChart
          data={effectiveStatusChart}
          hasStatusChart={hasStatusChart}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DashboardRecentOrders
          recentOrders={recentOrders}
          onViewRoutes={() => navigate('/rutas')}
        />
        <DashboardActiveRoutes
          activeRoutes={activeRoutesList}
          paginatedRoutes={paginatedActiveRoutes}
          activeRoutesPage={activeRoutesPage}
          activeRoutesTotalPages={activeRoutesTotalPages}
          onPageChange={setActiveRoutesPage}
          onViewRoutes={() => navigate('/rutas')}
        />
      </div>
    </div>
  );
}
