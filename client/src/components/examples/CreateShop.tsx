import { CreateShop } from "../CreateShop";
import { ThemeProvider } from "../ThemeProvider";
import { Toaster } from "@/components/ui/toaster";

export default function CreateShopExample() {
  return (
    <ThemeProvider>
      <CreateShop />
      <Toaster />
    </ThemeProvider>
  );
}
