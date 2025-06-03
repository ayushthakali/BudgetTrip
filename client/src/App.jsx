import router from "./Routes";
import { RouterProvider } from "react-router-dom";
import UserPage from "./pages/UserPage";

function App(){ 
   return (   
        < >   
         {/* <UserPage /> */}
        <RouterProvider router={router}/>
        </>
   )
}
export default App;