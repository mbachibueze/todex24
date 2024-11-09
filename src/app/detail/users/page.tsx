'use client'; // Specifies client-side rendering

import React, { useState, useEffect } from 'react';
import { DataTable } from '@/components/dataTable'; // Custom DataTable component
import PageTitle from '@/components/ui/pageTitle'; // Custom title component
import { ColumnDef } from '@tanstack/react-table'; // Column definitions for table
import { HiViewGridAdd } from "react-icons/hi";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'; // UI components for dropdown menu
import withAuth from '@/app/detail/path/to/withAuth'; // Higher-order component for authentication

// Define types for component props and data
type Props = {};

type Payment = {
  name: string;
  email: string;
  id: string;
  wallet: number;
  trades: number;
  status: "pending" | "processing" | "success" | "failed";
  action: string;
};

// Main component for displaying users data
function UsersPage({}: Props): JSX.Element {
  const [data, setData] = useState<Payment[]>([]); // State to hold fetched data
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/users'); // API endpoint (to be replaced with actual URL)
        const result = await response.json();
        setData(result); // Update state with fetched data
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData(); // Fetch data on component mount
  }, []);

  // Define columns for DataTable
  const columns: ColumnDef<Payment>[] = [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => (
        <div className='flex gap-2 items-center'>
          {/* User avatar from DiceBear */}
          <img
            className='h-10 w-10'
            src={`https://api.dicebear.com/9.x/lorelei/svg?seed=${row.getValue("name")}`}
            alt='user-image'
          />
          <p className='hidden md:block'>{row.getValue("name")}</p> {/* Display name on medium+ screens */}
        </div>
      )
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => (
        <div className="text-ellipsis">
          <p className="truncate w-20 md:w-full">{row.getValue("email")}</p> {/* Truncated email display */}
        </div>
      )
    },
    { accessorKey: "id", header: "User Id" }, // User ID column
    { accessorKey: "trades", header: "Total Trades" }, // Total trades column
    {
      accessorKey: "wallet",
      header: "Wallet Balance",
      cell: ({ row }) => (
        <div className='flex items-center w-full'>
          <div>$</div>
          <p>{row.getValue("wallet")}</p> {/* Display wallet balance with currency symbol */}
        </div>
      )
    },
    {
      accessorKey: "action",
      header: "",
      cell: ({ row }) => (
        <div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className='flex items-center gap-[5px] justify-between border border-[#5385ea] w-fit p-[4px] sm:py-[2px] sm:px-[6px] pl-[8px] rounded-[5px] transition-all duration-300 hover:text-white hover:bg-[#5385ea] cursor-pointer text-[13px] md:text-[11px] text-[#5385ea]'>
                <HiViewGridAdd size={18} />
                <div className='hidden md:block'>View More</div>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem>Copy payment ID</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>View customer</DropdownMenuItem>
              <DropdownMenuItem>View payment details</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )
    }
  ];

  return (
    <div className='flex flex-col gap-5 w-full'>
      <PageTitle title="Users" /> {/* Page title */}
      <DataTable columns={columns} data={data} /> {/* Data table with defined columns */}
    </div>
  );
}


export default withAuth(UsersPage);
