import { LandingPage } from "@/components/LandingPage";
import { useLocation } from "wouter";

export default function Landing() {
  const [, setLocation] = useLocation();

  const handleGetStarted = (userType: "buyer" | "vendor") => {
    setLocation("/auth");
  };

  return <LandingPage onGetStarted={handleGetStarted} />;
}
