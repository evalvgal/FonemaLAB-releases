/** Filtre de zones de la pestanya «Botons de FonemaLAB» (files amb data-zona). */

import { initMultiSelectFilter } from './multi-select-filter.js';

export function initButtonFilters() {
  initMultiSelectFilter({
    prefix: 'button-zone',
    tableId: 'buttons-table',
    allLabel: 'Totes les zones',
    selectedLabel: 'zones',
    valueOf: (row) => row.dataset.zona,
    groupOf: () => 'Zones de l\'aplicació',
  });
}
