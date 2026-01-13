import { Suspense, lazy, useState, useEffect } from "react";
const Layout = lazy(() =>
  import("./components/Layout/Layout").then((m) => ({ default: m.Layout }))
);
const Navbar = lazy(() =>
  import("./components/Navbar/Navbar").then((m) => ({ default: m.Navbar }))
);
const MainContainer = lazy(() =>
  import("./components/MainContainer/MainContainer").then((m) => ({ default: m.MainContainer }))
);
const Sidebar = lazy(() =>
  import("./components/Sidebar/Sidebar").then((m) => ({ default: m.Sidebar }))
);
const CategoryContent = lazy(() =>
  import("./components/CategoryContent/CategoryContent").then((m) => ({ default: m.CategoryContent }))
);
const Login = lazy(() =>
  import("./components/Login/Login").then((m) => ({ default: m.Login }))
);
import { categories } from "./data/categories";
import { Category } from "./types";
import { LanguageProvider } from "./contexts/LanguageContext";
import { isAuthenticated, logout } from "./utils/auth";

function App() {
  const [authenticated, setAuthenticated] = useState<boolean>(false);
  const [activeCategoryId, setActiveCategoryId] = useState<string>("");

  useEffect(() => {
    // Check if user is authenticated on mount
    if (isAuthenticated()) {
      setAuthenticated(true);
    }

    // Handle session end when tab/window is closed
    const handleBeforeUnload = () => {
      logout();
    };

    // Also handle visibility change (when tab becomes hidden/closed)
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        // Small delay to allow navigation, but clear on actual close
        setTimeout(() => {
          if (document.visibilityState === "hidden") {
            logout();
          }
        }, 100);
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const handleLoginSuccess = () => {
    setAuthenticated(true);
  };

  const handleLogout = () => {
    logout();
    setAuthenticated(false);
  };

  const activeCategory: Category | null =
    categories.find((cat) => cat.id === activeCategoryId) || null;

  if (!authenticated) {
    return (
      <Suspense fallback={<div>Загрузка...</div>}>
        <Login onLoginSuccess={handleLoginSuccess} />
      </Suspense>
    );
  }

  return (
    <LanguageProvider>
      <Suspense fallback={<div>Загрузка приложения...</div>}>
        <Layout>
          <Navbar onLogout={handleLogout} />
          <MainContainer>
            <Sidebar
              categories={categories}
              activeCategoryId={activeCategoryId}
              onCategorySelect={setActiveCategoryId}
            />
            <CategoryContent category={activeCategory} />
          </MainContainer>
        </Layout>
      </Suspense>
    </LanguageProvider>
  );
}

export default App;
