import { AuthPage } from "@/components/AuthPage";
import { useLocation } from "wouter";
import { useState } from "react";

export default function Auth() {
  const [, setLocation] = useLocation();
  const [userType, setUserType] = useState<"buyer" | "vendor">("buyer");

  const handleAuth = (
    username: string,
    password: string,
    type: "buyer" | "vendor",
    isLogin: boolean
  ) => {
    console.log({ username, type, isLogin });
    setUserType(type);
    if (type === "vendor") {
      setLocation("/dashboard");
    } else {
      setLocation("/store");
    }
  };

  return (
    <AuthPage
      onBack={() => setLocation("/")}
      onAuth={handleAuth}
    />
  );
}
