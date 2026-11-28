
import { createBrowserRouter } from "react-router"

import SiteLayout from "./components/SiteLayout"
import HomePage from "./pages/HomePage"

import ProductsPage from "./pages/ProductsPage"
import ServicesPage from "./pages/ServicesPage"
import ProjectsPage from "./pages/ProjectsPage"
import MachineParkPage from "./pages/MachineParkPage"
import ContactPage from "./pages/ContactPage"
import { createHashRouter } from "react-router"
export const router = createHashRouter([
  {
    path: "/",
    Component: SiteLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "produkty", Component: ProductsPage },
      { path: "uslugi", Component: ServicesPage },
      { path: "realizacje", Component: ProjectsPage },
      { path: "park-maszynowy", Component: MachineParkPage },
      { path: "kontakt", Component: ContactPage },
    ],
  },
], {
  basename: import.meta.env.BASE_URL,
})
