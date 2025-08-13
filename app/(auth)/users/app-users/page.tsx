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
import { useRouter } from 'next/navigation';
import { Search } from '@/components/ui/search';
import {
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  PlusIcon,
  CreditCard,
  Activity,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import TopBar from '@/components/common/top-bar';
import { Select } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import ViewAppUserDialog from './_components/view-app-user-dialog';
import EditAppUserDialog from './_components/edit-app-user-dialog';
import type { AppUser } from '@/interfaces/users';

// Define the app user data type
interface AppUserData {
  id: string;
  userName: string;
  email: string;
  registrationDate: string;
  subscription: string;
  status: 'active' | 'inactive' | 'suspended';
}

// Sample data for app users
const sampleAppUsers: AppUserData[] = [
  {
    id: '1',
    userName: 'john_admin',
    email: 'john.admin@example.com',
    registrationDate: '2024-01-15',
    subscription: 'Premium',
    status: 'active',
  },
  {
    id: '2',
    userName: 'sarah_moderator',
    email: 'sarah.moderator@example.com',
    registrationDate: '2024-02-20',
    subscription: 'Basic',
    status: 'active',
  },
  {
    id: '3',
    userName: 'mike_supervisor',
    email: 'mike.supervisor@example.com',
    registrationDate: '2024-03-10',
    subscription: 'Enterprise',
    status: 'active',
  },
  {
    id: '4',
    userName: 'emma_manager',
    email: 'emma.manager@example.com',
    registrationDate: '2024-04-05',
    subscription: 'Premium',
    status: 'inactive',
  },
  {
    id: '5',
    userName: 'david_coordinator',
    email: 'david.coordinator@example.com',
    registrationDate: '2024-05-12',
    subscription: 'Basic',
    status: 'suspended',
  },
  {
    id: '6',
    userName: 'lisa_administrator',
    email: 'lisa.administrator@example.com',
    registrationDate: '2024-06-18',
    subscription: 'Enterprise',
    status: 'active',
  },
  {
    id: '7',
    userName: 'tom_supervisor',
    email: 'tom.supervisor@example.com',
    registrationDate: '2024-07-22',
    subscription: 'Premium',
    status: 'active',
  },
  {
    id: '8',
    userName: 'anna_coordinator',
    email: 'anna.coordinator@example.com',
    registrationDate: '2024-08-30',
    subscription: 'Basic',
    status: 'inactive',
  },
  {
    id: '9',
    userName: 'robert_manager',
    email: 'robert.manager@example.com',
    registrationDate: '2024-09-05',
    subscription: 'Enterprise',
    status: 'active',
  },
  {
    id: '10',
    userName: 'maria_administrator',
    email: 'maria.administrator@example.com',
    registrationDate: '2024-10-15',
    subscription: 'Premium',
    status: 'suspended',
  },
  {
    id: '11',
    userName: 'kevin_supervisor',
    email: 'kevin.supervisor@example.com',
    registrationDate: '2024-11-20',
    subscription: 'Basic',
    status: 'active',
  },
  {
    id: '12',
    userName: 'jennifer_coordinator',
    email: 'jennifer.coordinator@example.com',
    registrationDate: '2024-12-01',
    subscription: 'Enterprise',
    status: 'active',
  },
  {
    id: '13',
    userName: 'christopher_manager',
    email: 'christopher.manager@example.com',
    registrationDate: '2025-01-10',
    subscription: 'Premium',
    status: 'inactive',
  },
  {
    id: '14',
    userName: 'amanda_administrator',
    email: 'amanda.administrator@example.com',
    registrationDate: '2025-02-15',
    subscription: 'Basic',
    status: 'active',
  },
  {
    id: '15',
    userName: 'daniel_supervisor',
    email: 'daniel.supervisor@example.com',
    registrationDate: '2025-03-20',
    subscription: 'Enterprise',
    status: 'suspended',
  },
  {
    id: '16',
    userName: 'rebecca_coordinator',
    email: 'rebecca.coordinator@example.com',
    registrationDate: '2025-04-25',
    subscription: 'Premium',
    status: 'active',
  },
  {
    id: '17',
    userName: 'steven_manager',
    email: 'steven.manager@example.com',
    registrationDate: '2025-05-30',
    subscription: 'Basic',
    status: 'active',
  },
  {
    id: '18',
    userName: 'michelle_administrator',
    email: 'michelle.administrator@example.com',
    registrationDate: '2025-06-05',
    subscription: 'Enterprise',
    status: 'inactive',
  },
  {
    id: '19',
    userName: 'jason_supervisor',
    email: 'jason.supervisor@example.com',
    registrationDate: '2025-07-10',
    subscription: 'Premium',
    status: 'active',
  },
  {
    id: '20',
    userName: 'stephanie_coordinator',
    email: 'stephanie.coordinator@example.com',
    registrationDate: '2025-08-15',
    subscription: 'Basic',
    status: 'suspended',
  },
  {
    id: '21',
    userName: 'ryan_manager',
    email: 'ryan.manager@example.com',
    registrationDate: '2025-09-20',
    subscription: 'Enterprise',
    status: 'active',
  },
  {
    id: '22',
    userName: 'nicole_administrator',
    email: 'nicole.administrator@example.com',
    registrationDate: '2025-10-25',
    subscription: 'Premium',
    status: 'active',
  },
  {
    id: '23',
    userName: 'andrew_supervisor',
    email: 'andrew.supervisor@example.com',
    registrationDate: '2025-11-30',
    subscription: 'Basic',
    status: 'inactive',
  },
  {
    id: '24',
    userName: 'rachel_coordinator',
    email: 'rachel.coordinator@example.com',
    registrationDate: '2025-12-05',
    subscription: 'Enterprise',
    status: 'active',
  },
  {
    id: '25',
    userName: 'tyler_manager',
    email: 'tyler.manager@example.com',
    registrationDate: '2026-01-10',
    subscription: 'Premium',
    status: 'suspended',
  },
  {
    id: '26',
    userName: 'hannah_administrator',
    email: 'hannah.administrator@example.com',
    registrationDate: '2026-02-15',
    subscription: 'Basic',
    status: 'active',
  },
  {
    id: '27',
    userName: 'brandon_supervisor',
    email: 'brandon.supervisor@example.com',
    registrationDate: '2026-03-20',
    subscription: 'Enterprise',
    status: 'active',
  },
  {
    id: '28',
    userName: 'ashley_coordinator',
    email: 'ashley.coordinator@example.com',
    registrationDate: '2026-04-25',
    subscription: 'Premium',
    status: 'inactive',
  },
  {
    id: '29',
    userName: 'matthew_manager',
    email: 'matthew.manager@example.com',
    registrationDate: '2026-05-30',
    subscription: 'Basic',
    status: 'active',
  },
  {
    id: '30',
    userName: 'olivia_administrator',
    email: 'olivia.administrator@example.com',
    registrationDate: '2026-06-05',
    subscription: 'Enterprise',
    status: 'suspended',
  },
  {
    id: '31',
    userName: 'nathan_supervisor',
    email: 'nathan.supervisor@example.com',
    registrationDate: '2026-07-10',
    subscription: 'Premium',
    status: 'active',
  },
  {
    id: '32',
    userName: 'sophia_coordinator',
    email: 'sophia.coordinator@example.com',
    registrationDate: '2026-08-15',
    subscription: 'Basic',
    status: 'active',
  },
  {
    id: '33',
    userName: 'ethan_manager',
    email: 'ethan.manager@example.com',
    registrationDate: '2026-09-20',
    subscription: 'Enterprise',
    status: 'inactive',
  },
  {
    id: '34',
    userName: 'isabella_administrator',
    email: 'isabella.administrator@example.com',
    registrationDate: '2026-10-25',
    subscription: 'Premium',
    status: 'active',
  },
  {
    id: '35',
    userName: 'william_supervisor',
    email: 'william.supervisor@example.com',
    registrationDate: '2026-11-30',
    subscription: 'Basic',
    status: 'suspended',
  },
  {
    id: '36',
    userName: 'ava_coordinator',
    email: 'ava.coordinator@example.com',
    registrationDate: '2026-12-05',
    subscription: 'Enterprise',
    status: 'active',
  },
  {
    id: '37',
    userName: 'james_manager',
    email: 'james.manager@example.com',
    registrationDate: '2027-01-10',
    subscription: 'Premium',
    status: 'active',
  },
];

export default function AdminUsersTablePage() {
  const router = useRouter();

  // const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [selectedSubscription, setSelectedSubscription] =
    useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedAppUser, setSelectedAppUser] = useState<AppUser | null>(null);

  // Handle row selection change
  // const handleRowSelectionChange: OnChangeFn<RowSelectionState> = (
  //   selection,
  // ) => {
  //   if (typeof selection === 'function') {
  //     setRowSelection(selection(rowSelection));
  //   } else {
  //     setRowSelection(selection);
  //   }
  // };

  // Get unique values for filters
  const uniqueSubscriptions = Array.from(
    new Set(sampleAppUsers.map((user) => user.subscription)),
  );
  const uniqueStatuses = Array.from(
    new Set(sampleAppUsers.map((user) => user.status)),
  );

  // Filter data based on selected filters
  const filteredUsers = sampleAppUsers.filter((user) => {
    const subscriptionMatch =
      selectedSubscription === 'all' ||
      user.subscription === selectedSubscription;
    const statusMatch =
      selectedStatus === 'all' || user.status === selectedStatus;
    return subscriptionMatch && statusMatch;
  });

  // Define the columns
  const columns: ColumnDef<AppUserData>[] = [
    {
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
      accessorKey: 'userName',
      header: 'User Name',
    },
    {
      accessorKey: 'email',
      header: 'Email',
    },
    {
      accessorKey: 'registrationDate',
      header: 'Registration Date',
    },
    {
      accessorKey: 'subscription',
      header: 'Subscription',
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const status = row.getValue('status') as string;
        const getStatusColor = (status: string) => {
          switch (status) {
            case 'active':
              return 'bg-green-100 text-green-800';
            case 'inactive':
              return 'bg-gray-100 text-gray-800';
            case 'suspended':
              return 'bg-red-100 text-red-800';
            default:
              return 'bg-gray-100 text-gray-800';
          }
        };

        return (
          <Badge className={getStatusColor(status)}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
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
                  // map sample AppUserData -> AppUser shape expected by AppUserForm
                  const mapped: AppUser = {
                    _id: u.id,
                    name: u.userName,
                    email: u.email,
                    status: u.status,
                    planType: u.subscription,
                    joinedOn: u.registrationDate,
                  };
                  setSelectedAppUser(mapped);
                  setViewDialogOpen(true);
                }}
                className="cursor-pointer"
              >
                <Eye className="mr-2 h-4 w-4" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  const u = row.original;
                  // map sample AppUserData -> AppUser shape expected by AppUserForm
                  const mapped: AppUser = {
                    _id: u.id,
                    name: u.userName,
                    email: u.email,
                    status: u.status,
                    planType: u.subscription,
                    joinedOn: u.registrationDate,
                  };
                  setSelectedAppUser(mapped);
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
    <div className="min-h-screen bg-gray-50">
      <TopBar>
        <div className="flex grow items-center justify-between">
          <h1 className="hidden sm:block">App Users</h1>
          <div className="flex items-center gap-2">
            <Search placeholder="Search..." value={''} onChange={() => {}} />
            <Button
              className="rounded-full font-bold"
              onClick={() => router.push('/users/app-users/add-new-user')}
            >
              <PlusIcon />
              <p className="hidden sm:block">Add New User</p>
            </Button>
          </div>
        </div>
      </TopBar>

      {/* Content */}
      <div className="px-6 py-8">
        <div className="mb-6">
          <div className="flex items-center space-x-4">
            <Select
              options={[
                { label: 'All Subscriptions', value: 'all' },
                ...uniqueSubscriptions.map((sub) => ({
                  label: sub,
                  value: sub,
                })),
              ]}
              placeholder="All Subscriptions"
              icon={CreditCard}
              value={selectedSubscription}
              onChange={setSelectedSubscription}
              className="w-48"
            />

            <Select
              options={[
                { label: 'All Statuses', value: 'all' },
                ...uniqueStatuses.map((status) => ({
                  label: status.charAt(0).toUpperCase() + status.slice(1),
                  value: status,
                })),
              ]}
              placeholder="All Statuses"
              icon={Activity}
              value={selectedStatus}
              onChange={setSelectedStatus}
              className="w-48"
            />
          </div>
        </div>

        <div className="rounded-lg">
          <PaginatedDataTable
            columns={columns}
            data={filteredUsers}
            totalCount={filteredUsers.length}
            // rowSelection={rowSelection}
            // onRowSelectionChange={handleRowSelectionChange}
          />
        </div>
        {selectedAppUser && (
          <ViewAppUserDialog
            open={viewDialogOpen}
            onOpenChange={(open) => {
              setViewDialogOpen(open);
              if (!open) setSelectedAppUser(null);
            }}
            userData={{ data: selectedAppUser }}
          />
        )}
        {selectedAppUser && (
          <EditAppUserDialog
            open={editDialogOpen}
            onOpenChange={(open) => {
              setEditDialogOpen(open);
              if (!open) setSelectedAppUser(null);
            }}
            userData={{ data: selectedAppUser }}
            onFormSubmit={(data) => {
              // Handle the edit form submission here
              console.log('Edit form submitted:', data);
              // TODO: Implement API call to update user
              // You can add your API call logic here
            }}
          />
        )}
      </div>
    </div>
  );
}
