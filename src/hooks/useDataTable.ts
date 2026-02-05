import { useState, useMemo, useCallback } from "react";

export interface Column<T> {
  key: string;
  header: string;
  sortable?: boolean;
  cell?: (row: T) => React.ReactNode;
}

interface UseDataTableProps<T> {
  data: T[];
  searchKeys?: (keyof T)[];
  initialPageSize?: number;
}

interface UseDataTableReturn<T> {
  filteredData: T[];
  paginatedData: T[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortColumn: string | null;
  sortDirection: "asc" | "desc";
  toggleSort: (column: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  pageSize: number;
  setPageSize: (size: number) => void;
  totalPages: number;
   totalItems: number;
  selectedRows: Set<string>;
  toggleRowSelection: (id: string) => void;
  toggleAllSelection: () => void;
  isAllSelected: boolean;
  clearSelection: () => void;
}

export function useDataTable<T extends { id: string }>({
  data,
  searchKeys = [],
  initialPageSize = 10,
}: UseDataTableProps<T>): UseDataTableReturn<T> {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());

  const filteredData = useMemo(() => {
    let result = [...data];

    // Search
    if (searchQuery && searchKeys.length > 0) {
      const query = searchQuery.toLowerCase();
      result = result.filter((item) =>
        searchKeys.some((key) => {
          const value = item[key];
          return String(value).toLowerCase().includes(query);
        })
      );
    }

    // Sort
    if (sortColumn) {
      result.sort((a, b) => {
        const aVal = (a as any)[sortColumn];
        const bVal = (b as any)[sortColumn];
        const comparison = String(aVal).localeCompare(String(bVal));
        return sortDirection === "asc" ? comparison : -comparison;
      });
    }

    return result;
  }, [data, searchQuery, searchKeys, sortColumn, sortDirection]);

  const totalPages = Math.ceil(filteredData.length / pageSize);

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  const toggleSort = useCallback((column: string) => {
    if (sortColumn === column) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
  }, [sortColumn]);

  const toggleRowSelection = useCallback((id: string) => {
    setSelectedRows((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const toggleAllSelection = useCallback(() => {
    if (selectedRows.size === paginatedData.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(paginatedData.map((item) => item.id)));
    }
  }, [paginatedData, selectedRows.size]);

  const isAllSelected = paginatedData.length > 0 && selectedRows.size === paginatedData.length;

  const clearSelection = useCallback(() => {
    setSelectedRows(new Set());
  }, []);

  return {
    filteredData,
    paginatedData,
    searchQuery,
    setSearchQuery,
    sortColumn,
    sortDirection,
    toggleSort,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalPages,
     totalItems: filteredData.length,
    selectedRows,
    toggleRowSelection,
    toggleAllSelection,
    isAllSelected,
    clearSelection,
  };
}
