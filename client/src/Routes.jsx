import { createBrowserRouter } from "react-router-dom";
import LandingPage from "./pages/LandingPage.jsx";
import UserPage from "./pages/UserPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";

const router = createBrowserRouter(
        [
            {
             path:"/",
             element:<LandingPage  />
            },
            {
                path:'/pages/UserPage',
                element:<UserPage />
            },
            {
                path:'/pages/AdminPage',
                element:<AdminPage />
            }
        ]
);


export default router;