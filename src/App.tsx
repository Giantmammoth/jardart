import { AnimatePresence, motion } from "framer-motion";
import { useLocation, useRoutes } from "react-router-dom";

import { MainLayout } from "@/components/layout/MainLayout";
import { AboutView } from "@/features/about/AboutView";
import { BlogView } from "@/features/blog/BlogView";
import { BlogArticleView } from "@/features/blog/BlogArticleView";
import { ContactView } from "@/features/contact/ContactView";
import { GalleryView } from "@/features/gallery/GalleryView";
import { GardenView } from "@/features/garden/GardenView";
import { HomeView } from "@/features/home/HomeView";

const routes = [
  { path: "/", element: <HomeView /> },
  { path: "/about", element: <AboutView /> },
  { path: "/gallery", element: <GalleryView /> },
  { path: "/garden", element: <GardenView /> },
  { path: "/contact", element: <ContactView /> },
  { path: "/blog", element: <BlogView /> },
  { path: "/blog/:articleId", element: <BlogArticleView /> },
  { path: "*", element: <HomeView /> },
];

export function App() {
  const location = useLocation();
  const element = useRoutes(routes, location);

  return (
    <MainLayout>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.45, ease: [0.25, 0.8, 0.5, 1] }}
        >
          {element}
        </motion.div>
      </AnimatePresence>
    </MainLayout>
  );
}

export default App;
