import { Modal } from '../../../components/ui/Modal';
import { ImportExcelErrorAlerts } from './ImportExcelErrorAlerts';
import { ImportExcelFileDropzone } from './ImportExcelFileDropzone';
import { ImportExcelFormatPicker } from './ImportExcelFormatPicker';
import { ImportExcelPreviewPanel } from './ImportExcelPreviewPanel';
import { ImportExcelSuccessStep } from './ImportExcelSuccessStep';
import type { RoutesDateRangeFilter } from '../../../lib/routesExport';
import { useImportExcelModal } from './useImportExcelModal';

export function ImportExcelModal({
  open,
  onClose,
  onImported,
  listRange,
}: {
  open: boolean;
  onClose: () => void;
  onImported: () => void;
  listRange?: RoutesDateRangeFilter;
}) {
  const m = useImportExcelModal(open, onClose, onImported, listRange);

  if (!open) return null;

  return (
    <Modal open={open} onClose={m.handleClose} title="Importar desde Excel" size="2xl">
      <div className="space-y-5">
        {m.step !== 'done' && (
          <ImportExcelFormatPicker
            formatId={m.formatId}
            formatAutoPicked={m.formatAutoPicked}
            excelFormats={m.excelFormats}
            formatEval={m.formatEval}
            formatSelectOptions={m.formatSelectOptions}
            previewLoading={m.previewLoading}
            confirmLoading={m.confirmLoading}
            evaluateLoading={m.evaluateLoading}
            onFormatChange={m.handleFormatChange}
          />
        )}

        {m.step !== 'done' && (
          <ImportExcelFileDropzone
            fileInputRef={m.fileInputRef}
            file={m.file}
            previewLoading={m.previewLoading}
            confirmLoading={m.confirmLoading}
            evaluateLoading={m.evaluateLoading}
            onFileChange={(e) => void m.handleFileChange(e)}
          />
        )}

        <ImportExcelErrorAlerts
          previewError={m.previewError}
          confirmError={m.confirmError}
          duplicateSequenceError={m.duplicateSequenceError}
        />

        {m.step === 'preview' && m.mappingSource && (
          <div className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-3 text-sm text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200">
            <p>
              {m.mappingSource === 'template'
                ? 'Mapeo de una plantilla guardada.'
                : m.mappingSource === 'agent'
                  ? 'Mapeo propuesto por el asistente para este archivo. Confirmar la importación no crea una plantilla.'
                  : 'Detección automática del archivo. El asistente no alcanzó a proponer un mapeo.'}
            </p>
            {m.mappingWarning ? (
              <p className="mt-1 text-xs text-amber-800 dark:text-amber-200">{m.mappingWarning}</p>
            ) : null}
            {m.canSaveTemplate ? (
              <div className="mt-3 flex flex-wrap items-end gap-2">
                <label className="flex min-w-48 flex-1 flex-col gap-1 text-xs">
                  Nombre de la plantilla
                  <input
                    value={m.templateName}
                    onChange={(event) => m.setTemplateName(event.target.value)}
                    className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 dark:border-stone-600 dark:bg-stone-950 dark:text-stone-100"
                  />
                </label>
                <button
                  type="button"
                  disabled={m.savingTemplate || !m.templateName.trim()}
                  onClick={() => void m.handleSaveTemplate()}
                  className="rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium text-stone-800 hover:bg-white disabled:opacity-50 dark:border-stone-600 dark:text-stone-100"
                >
                  {m.savingTemplate ? 'Guardando…' : 'Guardar como plantilla'}
                </button>
              </div>
            ) : null}
          </div>
        )}

        {m.step === 'done' && m.lastResult && (
          <ImportExcelSuccessStep
            lastResult={m.lastResult}
            parsedRouteSequence={m.parsedRouteSequence}
            preview={m.preview}
            onClose={m.handleClose}
          />
        )}

        {m.step === 'preview' && m.preview && (
          <ImportExcelPreviewPanel
            preview={m.preview}
            previewRows={m.previewRows}
            visibleRows={m.visibleRows}
            showAllRows={m.showAllRows}
            onToggleShowAllRows={() => m.setShowAllRows((v) => !v)}
            clients={m.clients}
            accountClientId={m.accountClientId}
            onAccountClientIdChange={m.setAccountClientId}
            routeSequence={m.routeSequence}
            onRouteSequenceChange={m.setRouteSequence}
            parsedRouteSequence={m.parsedRouteSequence}
            duplicateSequenceError={m.duplicateSequenceError}
            suggestedRouteSequence={m.suggestedRouteSequence}
            excelRouteNumber={m.excelRouteNumber}
            routeName={m.routeName}
            onRouteNameChange={m.setRouteName}
            routeDate={m.routeDate}
            onRouteDateChange={m.setRouteDate}
            assignRules={m.assignRules}
            onAssignRulesChange={m.setAssignRules}
            onApplyRules={m.applyRules}
            drivers={m.drivers}
            vehiclesSorted={m.vehiclesSorted}
            rowDriverId={m.rowDriverId}
            onRowDriverIdChange={m.setRowDriverId}
            rowVehicleId={m.rowVehicleId}
            onRowVehicleIdChange={m.setRowVehicleId}
            assignBusy={m.assignBusy}
            assignProgress={m.assignProgress}
            confirmLoading={m.confirmLoading}
            onConfirm={m.handleConfirm}
            onClose={m.handleClose}
            onClearConfirmError={m.clearConfirmError}
          />
        )}
      </div>
    </Modal>
  );
}
