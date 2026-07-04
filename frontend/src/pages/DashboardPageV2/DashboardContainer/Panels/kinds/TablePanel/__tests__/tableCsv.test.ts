import type { PanelTable } from 'pages/DashboardPageV2/DashboardContainer/queryV5/types';

import { buildTableCsvRows } from '../tableCsv';

// Stub number/unit formatting so assertions cover only the row-building.
jest.mock('../../../utils/formatPanelValue', () => ({
	formatPanelValue: (value: number, unit?: string): string =>
		`${value}${unit ?? ''}`,
}));

const table: PanelTable = {
	queryName: 'A',
	legend: '',
	columns: [
		{ name: 'service', queryName: 'A', isValueColumn: false, id: 'service' },
		{ name: 'p99', queryName: 'A', isValueColumn: true, id: 'A' },
	],
	rows: [
		{ data: { service: 'frontend', A: 1234 } },
		{ data: { service: 'cart', A: 56 } },
	],
};

describe('buildTableCsvRows', () => {
	it('keys rows by column name in display order and formats value columns', () => {
		const rows = buildTableCsvRows({
			table,
			columnUnits: { A: 'ms' },
			decimalPrecision: undefined,
		});

		expect(rows).toStrictEqual([
			{ service: 'frontend', p99: '1234ms' },
			{ service: 'cart', p99: '56ms' },
		]);
		expect(Object.keys(rows[0])).toStrictEqual(['service', 'p99']);
	});

	it('renders group columns and non-numeric value cells as raw text', () => {
		const rows = buildTableCsvRows({
			table: {
				...table,
				rows: [{ data: { service: 'api', A: 'n/a' } }],
			},
			columnUnits: {},
			decimalPrecision: undefined,
		});

		expect(rows).toStrictEqual([{ service: 'api', p99: 'n/a' }]);
	});
});
