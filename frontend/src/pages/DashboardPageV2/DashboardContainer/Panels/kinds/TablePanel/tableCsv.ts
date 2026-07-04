import type { PrecisionOption } from 'components/Graph/types';
import type { PanelTable } from 'pages/DashboardPageV2/DashboardContainer/queryV5/types';

import { getColumnUnit } from '../../utils/getColumnUnit';

import { formatTableCellText } from './tableColumns';

interface BuildTableCsvRowsArgs {
	table: PanelTable;
	/** Per-column display unit (`formatting.columnUnits`), keyed by column key. */
	columnUnits: Record<string, string>;
	decimalPrecision?: PrecisionOption;
}

/**
 * Flattens a prepared table into CSV rows keyed by column name, reusing the
 * on-screen cell formatting in display column order. Exports the full result
 * set, not the paginated view (V1 parity).
 */
export function buildTableCsvRows({
	table,
	columnUnits,
	decimalPrecision,
}: BuildTableCsvRowsArgs): Record<string, string>[] {
	return table.rows.map((row) => {
		const csvRow: Record<string, string> = {};
		table.columns.forEach((col) => {
			const key = col.id || col.name;
			const unit = getColumnUnit(key, columnUnits);
			csvRow[col.name] = formatTableCellText(
				col,
				row.data[key],
				unit,
				decimalPrecision,
			);
		});
		return csvRow;
	});
}
