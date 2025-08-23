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
import type { AdminUser } from '@/interfaces/users';
import AddAdminUserDialog from './_components/add-admin-user-dialog';

// Define the user data type
interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  phone: string;
  joinedOn: string;
}

// Sample data
const sampleUsers: User[] = [
  {
    id: '1',
    username: 'john_doe',
    email: 'john.doe@example.com',
    role: 'Admin',
    phone: '+1 (555) 123-4567',
    joinedOn: '2024-01-15',
  },
  {
    id: '2',
    username: 'jane_smith',
    email: 'jane.smith@example.com',
    role: 'User',
    phone: '+1 (555) 987-6543',
    joinedOn: '2024-02-20',
  },
  {
    id: '3',
    username: 'bob_wilson',
    email: 'bob.wilson@example.com',
    role: 'Moderator',
    phone: '+1 (555) 456-7890',
    joinedOn: '2024-03-10',
  },
  {
    id: '4',
    username: 'alice_brown',
    email: 'alice.brown@example.com',
    role: 'User',
    phone: '+1 (555) 321-0987',
    joinedOn: '2024-04-05',
  },
  {
    id: '5',
    username: 'mike_johnson',
    email: 'mike.johnson@example.com',
    role: 'User',
    phone: '+1 (555) 654-3210',
    joinedOn: '2024-05-12',
  },
  {
    id: '6',
    username: 'sarah_davis',
    email: 'sarah.davis@example.com',
    role: 'Moderator',
    phone: '+1 (555) 789-0123',
    joinedOn: '2024-06-18',
  },
  {
    id: '7',
    username: 'tom_lee',
    email: 'tom.lee@example.com',
    role: 'User',
    phone: '+1 (555) 234-5678',
    joinedOn: '2024-07-22',
  },
  {
    id: '8',
    username: 'emma_wilson',
    email: 'emma.wilson@example.com',
    role: 'Admin',
    phone: '+1 (555) 345-6789',
    joinedOn: '2024-08-30',
  },
  {
    id: '9',
    username: 'david_clark',
    email: 'david.clark@example.com',
    role: 'User',
    phone: '+1 (555) 456-7890',
    joinedOn: '2024-09-05',
  },
  {
    id: '10',
    username: 'lisa_rodriguez',
    email: 'lisa.rodriguez@example.com',
    role: 'Moderator',
    phone: '+1 (555) 567-8901',
    joinedOn: '2024-10-15',
  },
  {
    id: '11',
    username: 'james_martin',
    email: 'james.martin@example.com',
    role: 'User',
    phone: '+1 (555) 678-9012',
    joinedOn: '2024-11-20',
  },
  {
    id: '12',
    username: 'anna_taylor',
    email: 'anna.taylor@example.com',
    role: 'User',
    phone: '+1 (555) 789-0123',
    joinedOn: '2024-12-01',
  },
  {
    id: '13',
    username: 'robert_garcia',
    email: 'robert.garcia@example.com',
    role: 'Admin',
    phone: '+1 (555) 890-1234',
    joinedOn: '2025-01-10',
  },
  {
    id: '14',
    username: 'maria_rodriguez',
    email: 'maria.rodriguez@example.com',
    role: 'User',
    phone: '+1 (555) 901-2345',
    joinedOn: '2025-02-15',
  },
  {
    id: '15',
    username: 'kevin_brown',
    email: 'kevin.brown@example.com',
    role: 'Moderator',
    phone: '+1 (555) 012-3456',
    joinedOn: '2025-03-20',
  },
  {
    id: '16',
    username: 'jennifer_lee',
    email: 'jennifer.lee@example.com',
    role: 'User',
    phone: '+1 (555) 123-4567',
    joinedOn: '2025-04-25',
  },
  {
    id: '17',
    username: 'christopher_martinez',
    email: 'christopher.martinez@example.com',
    role: 'User',
    phone: '+1 (555) 234-5678',
    joinedOn: '2025-05-30',
  },
  {
    id: '18',
    username: 'amanda_white',
    email: 'amanda.white@example.com',
    role: 'Moderator',
    phone: '+1 (555) 345-6789',
    joinedOn: '2025-06-05',
  },
  {
    id: '19',
    username: 'daniel_thompson',
    email: 'daniel.thompson@example.com',
    role: 'User',
    phone: '+1 (555) 456-7890',
    joinedOn: '2025-07-10',
  },
  {
    id: '20',
    username: 'rebecca_anderson',
    email: 'rebecca.anderson@example.com',
    role: 'Admin',
    phone: '+1 (555) 567-8901',
    joinedOn: '2025-08-15',
  },
  {
    id: '21',
    username: 'steven_jackson',
    email: 'steven.jackson@example.com',
    role: 'User',
    phone: '+1 (555) 678-9012',
    joinedOn: '2025-09-20',
  },
  {
    id: '22',
    username: 'michelle_harris',
    email: 'michelle.harris@example.com',
    role: 'Moderator',
    phone: '+1 (555) 789-0123',
    joinedOn: '2025-10-25',
  },
  {
    id: '23',
    username: 'jason_martin',
    email: 'jason.martin@example.com',
    role: 'User',
    phone: '+1 (555) 890-1234',
    joinedOn: '2025-11-30',
  },
  {
    id: '24',
    username: 'stephanie_robinson',
    email: 'stephanie.robinson@example.com',
    role: 'User',
    phone: '+1 (555) 901-2345',
    joinedOn: '2025-12-05',
  },
  {
    id: '25',
    username: 'ryan_lewis',
    email: 'ryan.lewis@example.com',
    role: 'Admin',
    phone: '+1 (555) 012-3456',
    joinedOn: '2026-01-10',
  },
  {
    id: '26',
    username: 'nicole_walker',
    email: 'nicole.walker@example.com',
    role: 'User',
    phone: '+1 (555) 123-4567',
    joinedOn: '2026-02-15',
  },
  {
    id: '27',
    username: 'andrew_hall',
    email: 'andrew.hall@example.com',
    role: 'Moderator',
    phone: '+1 (555) 234-5678',
    joinedOn: '2026-03-20',
  },
  {
    id: '28',
    username: 'rachel_young',
    email: 'rachel.young@example.com',
    role: 'User',
    phone: '+1 (555) 345-6789',
    joinedOn: '2026-04-25',
  },
  {
    id: '29',
    username: 'tyler_king',
    email: 'tyler.king@example.com',
    role: 'User',
    phone: '+1 (555) 456-7890',
    joinedOn: '2026-05-30',
  },
  {
    id: '30',
    username: 'hannah_wright',
    email: 'hannah.wright@example.com',
    role: 'Moderator',
    phone: '+1 (555) 567-8901',
    joinedOn: '2026-06-05',
  },
  {
    id: '31',
    username: 'brandon_lopez',
    email: 'brandon.lopez@example.com',
    role: 'User',
    phone: '+1 (555) 678-9012',
    joinedOn: '2026-07-10',
  },
  {
    id: '32',
    username: 'ashley_hill',
    email: 'ashley.hill@example.com',
    role: 'User',
    phone: '+1 (555) 789-0123',
    joinedOn: '2026-08-15',
  },
  {
    id: '33',
    username: 'matthew_green',
    email: 'matthew.green@example.com',
    role: 'Admin',
    phone: '+1 (555) 890-1234',
    joinedOn: '2026-09-20',
  },
  {
    id: '34',
    username: 'olivia_adams',
    email: 'olivia.adams@example.com',
    role: 'User',
    phone: '+1 (555) 901-2345',
    joinedOn: '2026-10-25',
  },
  {
    id: '35',
    username: 'nathan_baker',
    email: 'nathan.baker@example.com',
    role: 'Moderator',
    phone: '+1 (555) 012-3456',
    joinedOn: '2026-11-30',
  },
  {
    id: '36',
    username: 'sophia_carter',
    email: 'sophia.carter@example.com',
    role: 'User',
    phone: '+1 (555) 123-4567',
    joinedOn: '2026-12-05',
  },
  {
    id: '37',
    username: 'ethan_mitchell',
    email: 'ethan.mitchell@example.com',
    role: 'User',
    phone: '+1 (555) 234-5678',
    joinedOn: '2027-01-10',
  },
];

export default function UsersTablePage() {
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [selectedAdminUser, setSelectedAdminUser] = useState<AdminUser | null>(
    null,
  );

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

  // Get unique roles for the filter
  const uniqueRoles = Array.from(new Set(sampleUsers.map((user) => user.role)));

  // Filter data based on selected role
  const filteredUsers =
    selectedRole === 'all'
      ? sampleUsers
      : sampleUsers.filter((user) => user.role === selectedRole);

  // Define the columns
  const columns: ColumnDef<User>[] = [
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
      accessorKey: 'username',
      header: 'Username',
    },
    {
      accessorKey: 'email',
      header: 'Email',
    },
    {
      accessorKey: 'role',
      header: 'Role',
    },
    {
      accessorKey: 'phone',
      header: 'Phone',
    },
    {
      accessorKey: 'joinedOn',
      header: 'Joined On',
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
                  // map sample User -> AdminUser shape expected by AdminUserForm
                  const mapped: AdminUser = {
                    _id: u.id,
                    name: u.username,
                    email: u.email,
                    phone: u.phone,
                    joinedOn: new Date(u.joinedOn),
                  };
                  setSelectedAdminUser(mapped);
                  setViewDialogOpen(true);
                }}
              >
                <Eye className="mr-2 h-4 w-4" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  const u = row.original;
                  // map sample User -> AdminUser shape expected by AdminUserForm
                  const mapped: AdminUser = {
                    _id: u.id,
                    name: u.username,
                    email: u.email,
                    phone: u.phone,
                    joinedOn: new Date(u.joinedOn),
                  };
                  setSelectedAdminUser(mapped);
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
          <h1 className="hidden sm:block">Admin Users</h1>
          <div className="flex items-center gap-2">
            <Search placeholder="Search..." value={''} onChange={() => {}} />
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
      <div className="px-6 py-8">
        <div className="mb-6">
          <Select
            options={[
              { label: 'All Roles', value: 'all' },
              ...uniqueRoles.map((role) => ({ label: role, value: role })),
            ]}
            placeholder="All Roles"
            icon={Shield}
            value={selectedRole}
            onChange={setSelectedRole}
            className="w-48"
          />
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
      </div>
    </div>
  );
}
