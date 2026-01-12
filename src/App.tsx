import { useState } from "react";
import { Layout } from "./components/Layout/Layout";
import { Navbar } from "./components/Navbar/Navbar";
import { MainContainer } from "./components/MainContainer/MainContainer";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { CategoryContent } from "./components/CategoryContent/CategoryContent";
import { categories } from "./data/categories";
import { Category } from "./types";
import { LanguageProvider } from "./contexts/LanguageContext";

function App() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    categories[0]?.id || ""
  );

  const activeCategory: Category | null =
    categories.find((cat) => cat.id === activeCategoryId) || null;

  return (
    <LanguageProvider>
      <Layout>
        <Navbar
          categories={categories}
          activeCategoryId={activeCategoryId}
          onCategorySelect={setActiveCategoryId}
        />
        <MainContainer>
          <Sidebar category={activeCategory} />
          <CategoryContent category={activeCategory} />
        </MainContainer>
      </Layout>
    </LanguageProvider>
  );
}

export default App;
