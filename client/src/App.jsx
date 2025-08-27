import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TextScroll from "./components/TextScroll";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <TextScroll
        text="✨ Premium Sarees ✦ Elegant Suits ✦ Timeless Tradition ✨"
        default_velocity={6}
        className="text-2xl md:text-3xl font-extrabold text-black-400 uppercase tracking-wide"
      />

      <Footer />
    </div>
  );
}
