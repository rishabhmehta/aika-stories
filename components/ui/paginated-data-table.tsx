'use client';

import * as React from 'react';
import {
  ColumnDef,
  Row,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  RowSelectionState,
} from '@tanstack/react-table';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { TableSkeleton } from '@/components/ui/skeletons/table-skeleton';
import type { OnChangeFn } from '@tanstack/react-table';

interface DataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
  onRowClick?: (row: Row<TData>) => void;
  onPageChange?: (page: number) => void;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
  isLoading?: boolean;
  totalCount?: number;
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: OnChangeFn<RowSelectionState>;
  pageSize?: number;
  currentPage?: number;
}

function PaginatedDataTable<TData>({
  data,
  columns,
  onRowClick,
  onPageChange,
  hasNextPage,
  hasPreviousPage,
  isLoading = false,
  totalCount,
  rowSelection = {},
  onRowSelectionChange,
  pageSize = 10,
  currentPage = 1,
}: DataTableProps<TData>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    ...(onPageChange ? {} : { getPaginationRowModel: getPaginationRowModel() }),
    getSortedRowModel: getSortedRowModel(),
    onRowSelectionChange,
    // Default columns should fit content unless an explicit size is provided in ColumnDef
    defaultColumn: { maxSize: 600, minSize: 20 },
    state: {
      rowSelection,
    },
    enableRowSelection: true,
    initialState: {
      pagination: {
        pageSize: pageSize,
        pageIndex: currentPage - 1,
      },
    },
  });

  const handlePreviousPage = () => {
    if (onPageChange) {
      onPageChange(currentPage - 1);
    } else {
      table.previousPage();
    }
  };

  const handleNextPage = () => {
    if (onPageChange) {
      onPageChange(currentPage + 1);
    } else {
      table.nextPage();
    }
  };

  const canGoNext = onPageChange
    ? hasNextPage !== false
    : table.getCanNextPage();

  const canGoPrevious = onPageChange
    ? hasPreviousPage !== false
    : table.getCanPreviousPage();

  // Calculate the range of rows being shown
  const startRow = (currentPage - 1) * pageSize + 1;
  const endRow = Math.min(currentPage * pageSize, totalCount || data.length);
  const totalRows = totalCount || data.length;

  return (
    <div className="w-full">
      {isLoading ? (
        <TableSkeleton columns={columns.length} />
      ) : (
        <>
          <div className="rounded-md border">
            <Table>
              <TableHeader className="bg-table-header">
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead
                        key={header.id}
                        style={{
                          width: header.column.columnDef.size,
                          minWidth: header.column.columnDef.minSize,
                          maxWidth: header.column.columnDef.maxSize,
                        }}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      onClick={() => onRowClick && onRowClick(row)}
                      className={
                        onRowClick ? 'hover:bg-muted/50 cursor-pointer' : ''
                      }
                      data-state={row.getIsSelected() && 'selected'}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell
                          key={cell.id}
                          style={{
                            width: cell.column.columnDef.size,
                            minWidth: cell.column.columnDef.minSize,
                            maxWidth: cell.column.columnDef.maxSize,
                          }}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      No results.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between border-t bg-gray-50 px-4 py-3">
            <div className="text-sm text-gray-700">
              Showing {startRow} to {endRow} of {totalRows} rows
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePreviousPage}
                disabled={!canGoPrevious || isLoading}
                className="h-8 w-8 p-0"
              >
                <FaChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleNextPage}
                disabled={!canGoNext || isLoading}
                className="h-8 w-8 p-0"
              >
                <FaChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default PaginatedDataTable;
