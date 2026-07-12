export interface SelectOption {
  value: string;
  label: string;
}

export type CellValue = string | number | boolean | null;

export interface Column {
  id: string;
  ordinalNo: number;
  title: string;
  type: string;
  width?: number; 
  options?: SelectOption[]; // choices for 'selection' columns
}

export interface Row {
  id: string;
  [columnId: string]: CellValue;
}

export interface TableData {
  columns: Column[];
  data: Row[];
}