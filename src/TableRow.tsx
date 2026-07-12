import { memo } from 'react';
import type { CellValue, Column, Row } from './types';
import { renderCell, renderEditor } from './cellTypes';

interface TableRowProps {
  row: Row;
  columns: Column[];
  rowHeight: number;
  editingColumnId: string | null;
  onStartEdit: (rowId: string, columnId: string) => void;
  onCommit: (rowId: string, columnId: string, newValue: CellValue) => void;
}

export const TableRow = memo(function TableRow({
  row,
  columns,
  rowHeight,
  editingColumnId,
  onStartEdit,
  onCommit,
}: TableRowProps) {
  return (
    <tr style={{ height: rowHeight }}>
      {columns.map((column) => {
        const isEditing = editingColumnId === column.id;
        return (
          <td key={column.id} onClick={() => onStartEdit(row.id, column.id)}>
            {isEditing
              ? renderEditor(column, row[column.id], (newValue) =>
                  onCommit(row.id, column.id, newValue),
                )
              : renderCell(column, row[column.id])}
          </td>
        );
      })}
    </tr>
  );
});