import { exportPanelCsv, registerPanelCsvExport } from '../panelCsvExport';

describe('panelCsvExport registry', () => {
	it('runs the registered export for a panel', () => {
		const exportCsv = jest.fn();
		registerPanelCsvExport('panel-1', exportCsv);

		exportPanelCsv('panel-1');

		expect(exportCsv).toHaveBeenCalledTimes(1);
	});

	it('no-ops when no export is registered', () => {
		expect(() => exportPanelCsv('unknown-panel')).not.toThrow();
	});

	it('cleanup deregisters the export', () => {
		const exportCsv = jest.fn();
		const cleanup = registerPanelCsvExport('panel-2', exportCsv);

		cleanup();
		exportPanelCsv('panel-2');

		expect(exportCsv).not.toHaveBeenCalled();
	});

	it('a stale cleanup does not clobber a re-registered export', () => {
		const first = jest.fn();
		const second = jest.fn();
		const cleanupFirst = registerPanelCsvExport('panel-3', first);
		registerPanelCsvExport('panel-3', second);

		// A late cleanup (e.g. after a remount) must not remove the current export.
		cleanupFirst();
		exportPanelCsv('panel-3');

		expect(second).toHaveBeenCalledTimes(1);
		expect(first).not.toHaveBeenCalled();
	});
});
