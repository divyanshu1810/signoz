// The renderer registers its export and the menu triggers it by id, so the
// generic menu needs no table-specific data (as the image download does via DOM).
const registry = new Map<string, () => void>();

/** Registers a panel's CSV export; returns a cleanup that deregisters it. */
export function registerPanelCsvExport(
	panelId: string,
	exportCsv: () => void,
): () => void {
	registry.set(panelId, exportCsv);
	return (): void => {
		// A stale cleanup must not clobber a re-registered export.
		if (registry.get(panelId) === exportCsv) {
			registry.delete(panelId);
		}
	};
}

/** Runs the registered CSV export for a panel; no-op when none is registered. */
export function exportPanelCsv(panelId: string): void {
	registry.get(panelId)?.();
}
