import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "../AppSidebar";
import { ThemeProvider } from "../ThemeProvider";

export default function AppSidebarExample() {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <div className="flex h-screen w-full">
          <AppSidebar userType="vendor" onLogout={() => console.log("Logout")} />
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
}
