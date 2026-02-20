import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import WriteArticle from "./pages/WriteArticle";
import About from "./pages/About";
import RecipeDetail from "./pages/RecipeDetail";
import Header from "./components/Header";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header /> 

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/write" element={<WriteArticle />} />
          <Route path="/about" element={<About />} />
          <Route path="/recipe/:title" element={<RecipeDetail />} />
        </Routes>
      </main>
    </div>
  );
}