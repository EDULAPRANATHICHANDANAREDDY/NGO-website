import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Donate } from "./pages/Donate";
import { Volunteer } from "./pages/Volunteer";
import { Impact } from "./pages/Impact";
import { Projects } from "./pages/Projects";
import { Contact } from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "donate", Component: Donate },
      { path: "volunteer", Component: Volunteer },
      { path: "impact", Component: Impact },
      { path: "projects", Component: Projects },
      { path: "contact", Component: Contact },
    ],
  },
]);
