import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Bell,
  Home,
  LayoutGrid,
  LogOut,
  Settings,
  User,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";
import { useApp } from "@/context/AppProvider";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Input as UiInput } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatISO } from "date-fns";

const activities = [
  { id: 1, title: "Invoice #104 paid", time: "2h ago" },
  { id: 2, title: "New project: Branding Kit", time: "Yesterday" },
  { id: 3, title: "Task completed: Landing page", time: "Mon" },
];

function BrandMark() {
  return (
    <div className="flex items-center gap-2 px-2 py-1.5">
      <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-500" />
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-semibold tracking-tight">Freelance Pro</span>
        <span className="text-[11px] text-muted-foreground">Admin</span>
      </div>
    </div>
  );
}

function NotificationDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1 top-1 inline-flex h-2 w-2 overflow-hidden rounded-full bg-primary" />
          <span className="sr-only">Open notifications</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 p-0">
        <div className="px-3 py-2">
          <p className="text-sm font-medium">Notifications</p>
          <p className="text-xs text-muted-foreground">Latest updates</p>
        </div>
        <Separator />
        <div className="max-h-60 overflow-auto">
          {activities.map((a) => (
            <div key={a.id} className="flex items-start gap-3 px-3 py-2 hover:bg-muted/50">
              <div className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
              <div className="flex-1">
                <p className="text-sm leading-tight">{a.title}</p>
                <p className="text-xs text-muted-foreground">{a.time}</p>
              </div>
            </div>
          ))}
        </div>
        <Separator />
        <div className="px-3 py-2 text-xs text-muted-foreground">You are all caught up</div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function UserMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-9 gap-2 px-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src="https://images.unsplash.com/photo-1545996124-1c8b6d6e2a84?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=7" alt="Admin" />
            <AvatarFallback>FP</AvatarFallback>
          </Avatar>
          <span className="hidden text-sm font-medium md:inline">Admin</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <NavLink to="/profile" className="flex w-full items-center">
              <User className="mr-2 h-4 w-4" /> Profile
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </NavLink>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings className="mr-2 h-4 w-4" /> Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOut className="mr-2 h-4 w-4" /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function usePageTitle() {
  const { pathname } = useLocation();
  return useMemo(() => {
    if (pathname === "/" || pathname === "/overview") return "Overview";
    if (pathname.startsWith("/projects")) return "Projects";
    if (pathname.startsWith("/profile")) return "Profile";
    return "Dashboard";
  }, [pathname]);
}

function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => {
        document.documentElement.classList.toggle("dark");
        setIsDark((v) => !v);
      }}
      className="hidden md:inline-flex"
    >
      {isDark ? "Light" : "Dark"}
    </Button>
  );
}

export default function DashboardLayout() {
  const title = usePageTitle();
  const { search, setSearch, addProject } = useApp();

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <BrandMark />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <NavLink to="/" className={({ isActive }) => cn("flex items-center gap-2", isActive && "data-[active=true]") }>
                      <Home className="h-4 w-4" />
                      <span>Overview</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <NavLink to="/projects" className={({ isActive }) => cn("flex items-center gap-2", isActive && "data-[active=true]") }>
                      <LayoutGrid className="h-4 w-4" />
                      <span>Projects</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>
          <div className="px-2">
            <Dialog>
              <DialogTrigger asChild>
                <button className="block w-full rounded-md bg-gradient-to-r from-indigo-500 to-violet-500 p-3 text-center text-xs font-medium text-white shadow hover:opacity-95">New Project</button>
              </DialogTrigger>

              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Create New Project</DialogTitle>
                </DialogHeader>
                <div className="grid gap-3 pt-2">
                  <div>
                    <Label className="text-sm">Project name</Label>
                    <UiInput id="np-name" placeholder="Awesome Project" />
                  </div>

                  <div>
                    <Label className="text-sm">Status</Label>
                    <select id="np-status" className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option>In Progress</option>
                      <option>Planning</option>
                      <option>Review</option>
                      <option>Completed</option>
                    </select>
                  </div>

                  <div>
                    <Label className="text-sm">Deadline</Label>
                    <UiInput id="np-deadline" type="date" defaultValue={formatISO(new Date()).slice(0,10)} />
                  </div>

                  <div>
                    <Label className="text-sm">Image URL</Label>
                    <UiInput id="np-image" placeholder="https://..." />
                  </div>
                </div>

                <DialogFooter>
                  <div className="flex w-full justify-end gap-2">
                    <DialogClose asChild>
                      <button className="rounded-md border px-3 py-2">Cancel</button>
                    </DialogClose>
                    <button
                      className="rounded-md bg-gradient-to-r from-indigo-500 to-violet-500 px-3 py-2 text-white"
                      onClick={(e) => {
                        const name = (document.getElementById("np-name") as HTMLInputElement).value;
                        const status = (document.getElementById("np-status") as HTMLSelectElement).value;
                        const deadline = (document.getElementById("np-deadline") as HTMLInputElement).value;
                        const image = (document.getElementById("np-image") as HTMLInputElement).value;
                        if (!name) return;
                        try {
                          addProject({ name, status, deadline: new Date(deadline).toISOString(), image });
                        } catch (err) {
                          console.error(err);
                        }
                        // close handled by DialogClose implicitly via portal
                      }}
                    >
                      Create
                    </button>
                  </div>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset>
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur relative overflow-visible">
          {/* Decorative floating hero image */}
          <div className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 hidden md:block">
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=6" alt="hero" className="h-12 w-28 rounded-lg object-cover opacity-60 shadow-xl border border-white/10" />
          </div>
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <span className="text-lg font-semibold tracking-tight">{title}</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-md border bg-background px-2 md:flex">
              <Input
                className="h-9 border-none focus-visible:ring-0"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <ThemeToggle />
            <NotificationDropdown />
            <UserMenu />
          </div>
        </header>
        <div className="p-4 md:p-6">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
