import { Store, ShoppingBag, LayoutDashboard, PlusCircle, LogOut } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Link, useLocation } from "wouter";

interface AppSidebarProps {
  userType: "buyer" | "vendor";
  onLogout: () => void;
}

export function AppSidebar({ userType, onLogout }: AppSidebarProps) {
  const [location] = useLocation();

  const buyerItems = [
    { title: "Browse Shops", url: "/store", icon: ShoppingBag },
  ];

  const vendorItems = [
    { title: "My Dashboard", url: "/dashboard", icon: LayoutDashboard },
    { title: "Browse Shops", url: "/store", icon: ShoppingBag },
    { title: "Create Shop", url: "/create-shop", icon: PlusCircle },
  ];

  const items = userType === "vendor" ? vendorItems : buyerItems;

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2 px-2 py-4">
            <Store className="h-5 w-5" />
            <span className="font-bold text-lg">StreetBazar</span>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={onLogout} data-testid="button-logout">
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
