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

interface DataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
  onRowClick?: (row: Row<TData>) => void;
  onPageChange?: (page: number) => void;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
  isLoading?: boolean;
  totalCount?: number;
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
}: DataTableProps<TData>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    ...(onPageChange ? {} : { getPaginationRowModel: getPaginationRowModel() }),
    getSortedRowModel: getSortedRowModel(),
  });

  const handlePreviousPage = () => {
    if (onPageChange) {
      onPageChange(-1);
    } else {
      table.previousPage();
    }
  };

  const handleNextPage = () => {
    if (onPageChange) {
      onPageChange(+1);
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
                      <TableHead key={header.id}>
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
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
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
          <div className="flex items-center justify-between py-4">
            <p className="text-gray-500">
              Showing {table.getRowModel().rows.length} of {totalCount} rows
            </p>
            <div className="flex items-center space-x-2">
              <Button
                variant="transparent"
                size="icon"
                onClick={handlePreviousPage}
                disabled={!canGoPrevious || isLoading}
              >
                <FaChevronLeft />
              </Button>
              <Button
                variant="transparent"
                size="icon"
                onClick={handleNextPage}
                disabled={!canGoNext || isLoading}
              >
                <FaChevronRight />
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default PaginatedDataTable;
