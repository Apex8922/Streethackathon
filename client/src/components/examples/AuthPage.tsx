import { ThemeProvider } from "../ThemeProvider";
import { AuthPage } from "../AuthPage";

export default function AuthPageExample() {
  return (
    <ThemeProvider>
      <AuthPage
        onBack={() => console.log("Back clicked")}
        onAuth={(username, password, userType, isLogin) =>
          console.log({ username, userType, isLogin })
        }
      />
    </ThemeProvider>
  );
}
