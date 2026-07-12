import { useState } from 'react';
import type { UIEvent } from 'react';

interface UseVirtualRowsParams {
  rowCount: number;
  rowHeight: number;
  containerHeight: number;
  overscan?: number;
}

export function useVirtualRows({
  rowCount,
  rowHeight,
  containerHeight,
  overscan = 5,
}: UseVirtualRowsParams) {
  const [scrollTop, setScrollTop] = useState(0);

  const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
  const visibleCount = Math.ceil(containerHeight / rowHeight);
  const endIndex = Math.min(rowCount, startIndex + visibleCount + 2 * overscan);

  const paddingTop = startIndex * rowHeight;
  const paddingBottom = (rowCount - endIndex) * rowHeight;

  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  return { startIndex, endIndex, paddingTop, paddingBottom, onScroll };
}