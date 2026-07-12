# Generic Data Table

A reusable, virtualized data table built with React + TypeScript. It renders
arbitrary datasets described by a column schema, with per-type cell rendering,
column show/hide, inline editing with local save, and is optimized for large
datasets (10,000+ rows).

## Getting started

    npm install
    npm run dev

Then open the URL printed in the terminal (default http://localhost:5173).

Other scripts:

- `npm run build` – type-check and build for production
- `npm run lint` – run ESLint

## Features

- **Per-type cell rendering** – string, number, boolean (checkbox) and
  selection (dropdown) columns.
- **Show / hide columns** – toggle any column via the checkboxes above the table.
- **Inline editing** – click a cell to edit; the editor matches the column type.
  Changes are saved locally in component state (not persisted, per the assignment).
- **Optimized for large datasets** – row virtualization renders only the visible
  rows, and rows are memoized to avoid unnecessary re-renders.
- **Generic** – `DataTable` depends only on the `TableData` shape, so it works
  with any columns/rows.

## Project structure

- `types.ts` – shared type definitions (the data contract).
- `mockData.ts` – generates demo data with faker (one column per required type).
- `cellTypes.tsx` – per-type cell display (`renderCell`) and editors (`renderEditor`).
- `useVirtualRows.ts` – virtualization hook (computes the visible row window).
- `TableRow.tsx` – a memoized table row.
- `DataTable.tsx` – the main generic table component.

## Schema changes

Adding properties is allowed by the assignment; no existing properties were
removed, and `type` was intentionally kept as `string`.

1. **Added `options?: SelectOption[]` to `Column`.**
   Selection columns need their list of options. The assignment leaves the
   format open, so options are attached to the column definition.
2. **Row cell values typed as `string | number | boolean | null` instead of `any`.**
   Using the optional TypeScript bonus, cell values are constrained to the
   supported types for stronger type safety.
