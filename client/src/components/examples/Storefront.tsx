import { Storefront } from "../Storefront";
import { ThemeProvider } from "../ThemeProvider";

export default function StorefrontExample() {
  return (
    <ThemeProvider>
      <Storefront />
    </ThemeProvider>
  );
}
