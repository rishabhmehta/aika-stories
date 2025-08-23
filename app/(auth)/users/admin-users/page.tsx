'use client';

import PaginatedDataTable from '@/components/ui/paginated-data-table';
import {
  ColumnDef,
  // RowSelectionState,
  // OnChangeFn,
} from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Search } from '@/components/ui/search';
import {
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  PlusIcon,
  Shield,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import TopBar from '@/components/common/top-bar';
import { Select } from '@/components/ui/select';
import ViewAdminUserDialog from './_components/view-admin-user-dialog';
import EditAdminUserDialog from './_components/edit-admin-user-dialog';
import AddAdminUserDialog from './_components/add-admin-user-dialog';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { adminQueries } from '@/api/admin/admin';
import { Admin, USER_TYPE, UserType } from '@/interfaces/admin';
import { fetchAdmins } from '@/api/admin';
import MainLayout from '@/components/layout/main-layout';
import { Badge } from '@/components/ui/badge';
import { formatSentTo } from '@/utils/notification-utils';
import { useFilters } from '@/hooks/use-filters';

const uniqueRoles: UserType[] = [];
for (const role of Object.values(USER_TYPE)) {
  uniqueRoles.push(role);
}

export default function UsersTablePage() {
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [selectedAdminUser, setSelectedAdminUser] = useState<Admin | null>(
    null,
  );
  const { filters, updateFilter } = useFilters({
    initialFilters: {
      search: '',
      userType: '',
      page: 1,
    },
  });

  const { data: adminsData, isLoading } = useQuery({
    queryKey: [adminQueries.admin.key, filters],
    queryFn: () => {
      const params = {
        page: filters.page ? Number(filters.page) : 1,
        limit: 1,
        ...(filters.search && { search: String(filters.search) }),
        ...(filters.userType && { userType: String(filters.userType) }),
      };
      return fetchAdmins(params);
    },
    placeholderData: keepPreviousData,
  });

  console.log(adminsData);

  const adminUsers = adminsData?.data?.records;
  const totalCount = adminUsers?.length || 0;
  const hasNextPage =
    Number(filters.page) * 1 < (adminsData?.data?.lastPage || 1);
  const hasPreviousPage = Number(filters.page) > 1;

  // Define the columns
  const columns: ColumnDef<Admin>[] = [
    {
      size: 40,
      id: 'select',
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          // indeterminate={table.getIsSomePageRowsSelected()}
          onCheckedChange={(value: boolean | 'indeterminate') =>
            table.toggleAllPageRowsSelected(value === true)
          }
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value: boolean | 'indeterminate') =>
            row.toggleSelected(value === true)
          }
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'name',
      header: 'Name',
    },
    {
      accessorKey: 'email',
      header: 'Email',
    },
    {
      accessorKey: 'userType',
      header: 'Role',
      cell: ({ row }) => {
        const userType = row.getValue('userType') as UserType;
        return (
          <Badge variant={userType === USER_TYPE.ADMIN ? 'morning' : 'role'}>
            {formatSentTo(userType.toLowerCase())}
          </Badge>
        );
      },
    },
    {
      accessorKey: 'phone',
      header: 'Phone',
    },
    {
      accessorKey: 'createdAt',
      header: 'Joined On',
      cell: ({ row }) => {
        return (
          <div>
            {new Date(row.getValue('createdAt')).toLocaleDateString('en-IN', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
            })}
          </div>
        );
      },
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => {
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-gray-100">
                <MoreVertical className="h-4 w-4" />
                <span className="sr-only">Open menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem
                onClick={() => {
                  const u = row.original;
                  setSelectedAdminUser(u);
                  setViewDialogOpen(true);
                }}
              >
                <Eye className="mr-2 h-4 w-4" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  const u = row.original;
                  setSelectedAdminUser(u);
                  setEditDialogOpen(true);
                }}
                className="cursor-pointer"
              >
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer text-red-600 focus:text-red-600">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete User
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
      enableSorting: false,
      enableHiding: false,
    },
  ];

  return (
    <>
      <TopBar>
        <div className="flex grow items-center justify-between">
          <h1 className="hidden sm:block">Admin Users</h1>
          <div className="flex items-center gap-2">
            <Search
              placeholder="Search..."
              value={String(filters.search)}
              onChange={(e) => updateFilter('search', e.target.value)}
            />
            <Button
              className="rounded-full font-bold"
              onClick={() => setAddDialogOpen(true)}
            >
              <PlusIcon />
              <p className="hidden sm:block">Add New Admin</p>
            </Button>
          </div>
        </div>
      </TopBar>
      {/* Content */}
      <MainLayout className="items-start justify-start space-y-4">
        <div className="mb-6">
          <Select
            options={[
              { label: 'All Roles', value: 'all' },
              ...uniqueRoles.map((role) => ({ label: role, value: role })),
            ]}
            placeholder="All Roles"
            icon={Shield}
            value={String(filters.userType) || 'all'}
            onChange={(value) => updateFilter('userType', value)}
            className="w-48"
          />
        </div>

        <div className="rounded-lg">
          <PaginatedDataTable
            columns={columns}
            data={adminUsers || []}
            totalCount={totalCount || 0}
            isLoading={isLoading}
            // rowSelection={rowSelection}
            // onRowSelectionChange={handleRowSelectionChange}
            hasNextPage={hasNextPage}
            hasPreviousPage={hasPreviousPage}
            currentPage={Number(filters.page) || 1}
            onPageChange={(page) => {
              updateFilter('page', page);
            }}
          />
        </div>
        {selectedAdminUser && (
          <ViewAdminUserDialog
            open={viewDialogOpen}
            onOpenChange={(open) => {
              setViewDialogOpen(open);
              if (!open) setSelectedAdminUser(null);
            }}
            userData={{ data: selectedAdminUser }}
          />
        )}
        {selectedAdminUser && (
          <EditAdminUserDialog
            open={editDialogOpen}
            onOpenChange={(open) => {
              setEditDialogOpen(open);
              if (!open) setSelectedAdminUser(null);
            }}
            userData={{ data: selectedAdminUser }}
            onFormSubmit={(data) => {
              // Handle the edit form submission here
              console.log('Edit form submitted:', data);
              // TODO: Implement API call to update user
              // You can add your API call logic here
            }}
          />
        )}

        <AddAdminUserDialog
          open={addDialogOpen}
          onOpenChange={(open) => {
            setAddDialogOpen(open);
          }}
          onFormSubmit={(data) => {
            // Handle the add form submission here
            console.log('Add form submitted:', data);
            // TODO: Implement API call to add user
            // You can add your API call logic here
          }}
        />
      </MainLayout>
    </>
  );
}
