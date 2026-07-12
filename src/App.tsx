import { useState } from 'react';
import { DataTable } from './DataTable';
import { generateData } from './mockData';

const ROW_COUNT = 10000;

function App() {
  const [data] = useState(() => generateData(ROW_COUNT));

  return <DataTable data={data} />;
}

export default App;