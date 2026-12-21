import {
  Download, FileSpreadsheet, LayoutGrid, LayoutList, ListChecks, Plus, RefreshCw,
  Search, SlidersHorizontal,
} from 'lucide-react';
import { clsx } from 'clsx';
import { Button } from '../../components/ui/Button';
import { LAYOUT_KEY } from './routesShared';
import type { RoutesPageState } from './useRoutesPage';

export function RoutesPageToolbar(s: RoutesPageState) {
  const {
    search,
    setSearch,
    showFilters,
    setShowFilters,
    hasActiveFilters,
    fetchRoutes,
    fetchOrders,
    filteredRoutes,
    bulkDeleteMode,
    closeBulkDeleteMode,
    setBulkDeleteMode,
    handleExportRoutes,
    exportRangeDescription,
    layout,
    setLayout,
    showImportExcel,
    setShowImportExcel,
    showNewRoute,
    setShowNewRoute,
  } = s;

  return (
    <div className="shrink-0 border-b border-stone-200/80 dark:border-stone-800/80 glass backdrop-blur-md px-6 py-3 space-y-3">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div className="relative min-w-0">
          <label htmlFor="routes-search" className="sr-only">
            Buscar
          </label>
          <Search
            size={14}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 dark:text-stone-500"
            aria-hidden
          />
          <input
            id="routes-search"
            type="search"
            name="route-search"
            placeholder="Buscar n° ruta, nombre, chofer…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoComplete="off"
            className="h-10 w-full rounded-lg border border-stone-300/80 bg-white/70 pl-8 pr-3 text-sm text-stone-800 shadow-sm backdrop-blur-md placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-stone-700/70 dark:bg-stone-950/40 dark:text-stone-100 dark:placeholder:text-stone-500"
          />
        </div>

        <div className="flex h-10 items-center justify-end gap-2">
          <Button
            variant={showImportExcel ? 'primary' : 'secondary'}
            size="sm"
            icon={<FileSpreadsheet size={14} />}
            onClick={() => setShowImportExcel(true)}
            aria-expanded={showImportExcel}
            aria-pressed={showImportExcel}
          >
            Importar Excel
          </Button>

          <Button
            size="sm"
            onClick={() => setShowNewRoute(true)}
            icon={<Plus size={14} />}
            aria-expanded={showNewRoute}
            aria-pressed={showNewRoute}
            className={clsx(showNewRoute && 'ring-2 ring-offset-2 ring-primary-300 dark:ring-primary-400')}
          >
            Nueva ruta
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div className="flex h-10 flex-wrap items-center gap-2 md:flex-nowrap">
          <Button
            variant={showFilters ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setShowFilters((v) => !v)}
            icon={<SlidersHorizontal size={14} />}
            aria-expanded={showFilters}
            aria-pressed={showFilters}
            className={clsx(!showFilters && hasActiveFilters && 'border-primary-400 dark:border-primary-600')}
          >
            Filtros
            {hasActiveFilters && !showFilters ? (
              <span className="ml-1 size-1.5 rounded-full bg-primary-500" aria-hidden />
            ) : null}
          </Button>

          <Button
            variant="primary"
            size="sm"
            icon={<RefreshCw size={14} />}
            onClick={() => {
              void fetchRoutes();
              void fetchOrders();
            }}
            className="!bg-emerald-600 !text-white !shadow-emerald-600/25 hover:!bg-emerald-700 active:!bg-emerald-800"
          >
            Actualizar
          </Button>

          {filteredRoutes.length > 0 ? (
            <Button
              variant={bulkDeleteMode ? 'primary' : 'secondary'}
              size="sm"
              icon={<ListChecks size={14} />}
              onClick={() => {
                if (bulkDeleteMode) closeBulkDeleteMode();
                else setBulkDeleteMode(true);
              }}
              aria-pressed={bulkDeleteMode}
            >
              {bulkDeleteMode ? 'Cancelar selección' : 'Seleccionar'}
            </Button>
          ) : null}

          <Button
            variant="secondary"
            size="sm"
            icon={<Download size={14} aria-hidden />}
            onClick={handleExportRoutes}
            disabled={filteredRoutes.length === 0}
            title={exportRangeDescription.short}
            aria-describedby="routes-export-range-hint"
          >
            Exportar Excel
          </Button>
          <span id="routes-export-range-hint" className="sr-only">
            {exportRangeDescription.short}
          </span>
        </div>

        <div className="flex h-10 items-center justify-end gap-3">
          <p
            id="routes-export-range-visible"
            className="hidden text-[11px] leading-none text-stone-500 dark:text-stone-400 sm:block"
          >
            {exportRangeDescription.short}
          </p>
          <div
            className="inline-flex h-10 items-stretch overflow-hidden rounded-lg border border-stone-300 dark:border-stone-600"
            role="group"
            aria-label="Cambiar vista"
          >
            <button
              type="button"
              onClick={() => {
                setLayout('cards');
                localStorage.setItem(LAYOUT_KEY, 'cards');
              }}
              aria-label="Vista tarjetas"
              aria-pressed={layout === 'cards'}
              className={clsx(
                'flex items-center justify-center px-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500',
                layout === 'cards'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-stone-500 hover:bg-stone-50 dark:bg-stone-900 dark:text-stone-400 dark:hover:bg-stone-800',
              )}
            >
              <LayoutGrid size={14} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => {
                setLayout('table');
                localStorage.setItem(LAYOUT_KEY, 'table');
              }}
              aria-label="Vista tabla"
              aria-pressed={layout === 'table'}
              className={clsx(
                'flex items-center justify-center border-l border-stone-300 px-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500 dark:border-stone-600',
                layout === 'table'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-stone-500 hover:bg-stone-50 dark:bg-stone-900 dark:text-stone-400 dark:hover:bg-stone-800',
              )}
            >
              <LayoutList size={14} aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
