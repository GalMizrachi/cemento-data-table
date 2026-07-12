import { faker } from '@faker-js/faker';
import type { Column, Row, SelectOption, TableData } from './types';

const ROLE_OPTIONS: SelectOption[] = [
  { value: 'admin', label: 'Admin' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
];

const columns: Column[] = [
  { id: 'name', ordinalNo: 1, title: 'Name', type: 'string', width: 200 },
  { id: 'age', ordinalNo: 2, title: 'Age', type: 'number', width: 100 },
  { id: 'isActive', ordinalNo: 3, title: 'Active', type: 'boolean', width: 100 },
  { id: 'role', ordinalNo: 4, title: 'Role', type: 'selection', width: 150, options: ROLE_OPTIONS },
];

export function generateData(rowCount = 10000): TableData {
  const data: Row[] = [];
  for (let i = 0; i < rowCount; i++) {
    data.push({
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      age: faker.number.int({ min: 18, max: 80 }),
      isActive: faker.datatype.boolean(),
      role: faker.helpers.arrayElement(ROLE_OPTIONS).value,
    });
  }
  return { columns, data };
}