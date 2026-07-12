import type { CellValue, Column } from './types';

type ColumnType = 'string' | 'number' | 'boolean' | 'selection';

export function renderCell(column: Column, value: CellValue) {
  switch (column.type as ColumnType) {
    case 'boolean':
      return <input type="checkbox" checked={Boolean(value)} readOnly />;

    case 'selection': {
      const option = column.options?.find((opt) => opt.value === value);
      return option ? option.label : String(value ?? '');
    }

    case 'string':
    case 'number':
    default:
      return String(value ?? '');
  }
}

export function renderEditor(
  column: Column,
  value: CellValue,
  onCommit: (newValue: CellValue) => void, 
) {
  switch (column.type as ColumnType) {
    case 'boolean': 
      return ( 
        <input
          type="checkbox" 
          checked={Boolean(value)}
          autoFocus
          onChange={(e) => onCommit(e.target.checked)}
        />
      );

    case 'selection': 
      return (
        <select
          value={String(value ?? '')}
          autoFocus
          onChange={(e) => onCommit(e.target.value)} 
        >
          {column.options?.map((opt) => ( 
            <option key={opt.value} value={opt.value}> 
              {opt.label}
            </option>
          ))}
        </select>
      );

    case 'number':
      return (
        <input
          type="number"
          defaultValue={String(value ?? '')}
          autoFocus
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          onBlur={(e) => onCommit(e.target.value === '' ? null : Number(e.target.value))}
        />
      );

    case 'string':
    default:
      return (
        <input
          type="text"
          defaultValue={String(value ?? '')}
          autoFocus
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          onBlur={(e) => onCommit(e.target.value)}
        />
      );
  }
}