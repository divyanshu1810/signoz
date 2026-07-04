import {
	CloudDownload,
	FileCode,
	FileImage,
	FileSpreadsheet,
} from '@signozhq/icons';
import type { MenuItem } from '@signozhq/ui/dropdown-menu';
import type {
	DownloadFormat,
	PanelActionCapabilities,
} from 'pages/DashboardPageV2/DashboardContainer/Panels/types/panelDefinition';
import { exportPanelCsv } from 'pages/DashboardPageV2/DashboardContainer/Panels/utils/panelCsvExport';

import type { PanelImageFormat } from './downloadPanelImage';

const DOWNLOAD_FORMAT_OPTIONS: {
	format: DownloadFormat;
	label: string;
	icon: JSX.Element;
}[] = [
	{
		format: 'csv',
		label: 'Download as CSV',
		icon: <FileSpreadsheet size={14} />,
	},
	{ format: 'png', label: 'Download as PNG', icon: <FileImage size={14} /> },
	{ format: 'svg', label: 'Download as SVG', icon: <FileCode size={14} /> },
];

interface DownloadMenuItemArgs {
	kindActions?: PanelActionCapabilities;
	panelId: string;
	panelName: string;
	downloadPanelImage: (
		panelId: string,
		panelName: string,
		format: PanelImageFormat,
	) => Promise<void>;
}

/**
 * The single "Download" entry: a submenu with one option per format the kind
 * supports (`actions.download`). Returns null when the kind supports none.
 */
export function buildDownloadMenuItem({
	kindActions,
	panelId,
	panelName,
	downloadPanelImage,
}: DownloadMenuItemArgs): MenuItem | null {
	const supported = kindActions?.download;
	if (!supported) {
		return null;
	}

	const children: MenuItem[] = DOWNLOAD_FORMAT_OPTIONS.filter(
		({ format }) => supported[format],
	).map(({ format, label, icon }) => ({
		key: `download-${format}`,
		label,
		icon,
		onClick: (): void => {
			// CSV exports the panel's data (registered by the renderer); PNG/SVG
			// capture the rendered panel.
			if (format === 'csv') {
				exportPanelCsv(panelId);
				return;
			}
			void downloadPanelImage(panelId, panelName, format);
		},
	}));

	if (children.length === 0) {
		return null;
	}
	return {
		key: 'download',
		label: 'Download',
		icon: <CloudDownload size={14} />,
		children,
	};
}
