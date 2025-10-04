import { ThemeProvider } from "../ThemeProvider";
import { LandingPage } from "../LandingPage";

export default function LandingPageExample() {
  return (
    <ThemeProvider>
      <LandingPage onGetStarted={(type) => console.log("Get started as:", type)} />
    </ThemeProvider>
  );
}
