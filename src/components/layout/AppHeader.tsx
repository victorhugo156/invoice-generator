import { Link, Outlet } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { MobileMenu } from "@/components/MobileMenu";
import { Avatar, AvatarFallback, AvatarImage, AvatarBadge } from "@/components/ui/avatar"
import { PlusIcon, UserIcon, SignOutIcon } from "@phosphor-icons/react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


export function AppHeader() {
  const { logout } = useAuth();
  return (
    <div>
      <header className=" relative h-16 w-full flex no-print">
        <div className="w-full px-5 bg-accent-foreground flex flex-row  items-center gap-4 rounded-b-sm">
          <div className="flex flex-row items-center gap-1">
            <div className="w-7.5 h-8.5 flex items-center justify-center bg-aged-mustard p-3">
              <p className="uppercase font-bold text-lg">t</p>
            </div>

            <div className="flex flex-col justify-center  ">
              <p className="whitespace-nowrap text-lg uppercase font-bold text-concrete leading-5.5 tracking-wider">TIMEKEEPER</p>
              <p className="whitespace-nowrap text-xs uppercase font-base text-aged-mustard leading-4">VTR TECHNOLOGIES</p>
            </div>

          </div>

          <nav className="ml-auto hidden items-center gap-4 text-warm-stock md:flex lg:gap-6">
            <Link to="/dashboard" className="text-sm font-bold">Create Invoice</Link>
            <Link to="/dashboard" className="text-sm font-bold">Invoices</Link>
            <Link to="/dashboard" className="text-sm font-bold">Reports</Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>USER</AvatarFallback>
                    <AvatarBadge>
                      <PlusIcon />
                    </AvatarBadge>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <UserIcon />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  <SignOutIcon />
                  <button type="button" onClick={logout} className="text-sm font-bold">
                    Logout
                  </button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

          </nav>

          <div className="ml-auto shrink-0 md:hidden">
            <MobileMenu />
          </div>

        </div>
      </header>
      <Outlet />
    </div>

  );
}
