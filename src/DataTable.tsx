import { useCallback, useMemo, useState } from 'react';
import type { CellValue, Row, TableData } from './types';
import { TableRow } from './TableRow';
import { useVirtualRows } from './useVirtualRows';

interface DataTableProps {
  data: TableData;
}

const ROW_HEIGHT = 35;
const CONTAINER_HEIGHT = 500;

export function DataTable({ data }: DataTableProps) {
  const columns = useMemo(
    () => [...data.columns].sort((a, b) => a.ordinalNo - b.ordinalNo),
    [data.columns],
  );

  const [rows, setRows] = useState<Row[]>(data.data);
  const [hiddenColumns, setHiddenColumns] = useState<Set<string>>(new Set());
  const [editingCell, setEditingCell] = useState<{ rowId: string; columnId: string } | null>(null);

  const { startIndex, endIndex, paddingTop, paddingBottom, onScroll } = useVirtualRows({
    rowCount: rows.length,
    rowHeight: ROW_HEIGHT,
    containerHeight: CONTAINER_HEIGHT,
  });

  const toggleColumn = (columnId: string) => {
    setHiddenColumns((prev) => {
      const next = new Set(prev);
      if (next.has(columnId)) {
        next.delete(columnId);
      } else {
        next.add(columnId);
      }
      return next;
    });
  };

  const visibleColumns = useMemo(
    () => columns.filter((column) => !hiddenColumns.has(column.id)),
    [columns, hiddenColumns],
  );

  const handleStartEdit = useCallback((rowId: string, columnId: string) => {
    setEditingCell({ rowId, columnId });
  }, []);

  const commitEdit = useCallback((rowId: string, columnId: string, newValue: CellValue) => {
    setRows((prev) =>
      prev.map((row) => (row.id === rowId ? { ...row, [columnId]: newValue } : row)),
    );
    setEditingCell(null);
  }, []);

  const visibleRows = rows.slice(startIndex, endIndex);

  return (
    <div>
      <div className="column-toggles">
        {columns.map((column) => (
          <label key={column.id}>
            <input
              type="checkbox"
              checked={!hiddenColumns.has(column.id)}
              onChange={() => toggleColumn(column.id)}
            />
            {column.title}
          </label>
        ))}
      </div>

      <div
        className="table-scroll"
        style={{ height: CONTAINER_HEIGHT, overflow: 'auto' }}
        onScroll={onScroll}
      >
        <table>
          <thead>
            <tr>
              {visibleColumns.map((column) => (
                <th key={column.id} style={{ width: column.width }}>
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paddingTop > 0 && (
              <tr>
                <td colSpan={visibleColumns.length} style={{ height: paddingTop, padding: 0 }} />
              </tr>
            )}
            {visibleRows.map((row) => (
              <TableRow
                key={row.id}
                row={row}
                columns={visibleColumns}
                rowHeight={ROW_HEIGHT}
                editingColumnId={editingCell?.rowId === row.id ? editingCell.columnId : null}
                onStartEdit={handleStartEdit}
                onCommit={commitEdit}
              />
            ))}
            {paddingBottom > 0 && (
              <tr>
                <td colSpan={visibleColumns.length} style={{ height: paddingBottom, padding: 0 }} />
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}