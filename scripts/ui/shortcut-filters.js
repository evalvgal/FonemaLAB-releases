/** Filtre de modes de la pestanya «Dreceres de teclat» (columna «Mode» de la taula). */

import { initMultiSelectFilter } from './multi-select-filter.js';

const cellText = (row, label) =>
  row.querySelector(`td[data-label="${label}"]`)?.textContent.trim() ?? '';

export function initShortcutFilters() {
  initMultiSelectFilter({
    prefix: 'shortcut-mode',
    tableId: 'apps-shortcut-table',
    allLabel: 'Tots els modes',
    selectedLabel: 'modes',
    valueOf: (row) => cellText(row, 'Mode'),
    groupOf: () => 'Modes de l\'aplicació',
  });
}
