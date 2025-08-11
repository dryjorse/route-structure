import { BrowserRouter, Routes } from "react-router-dom";
import { routes } from "./Routes/model/routes.consants";
import { proccesRoutes } from "./Routes/model/routes.logic";
import { useAtom } from "jotai";
import { roleAtom } from "../features/Profile/model/profile.store";
import { isAuthenticatedAtom } from "../features/Auth/model/auth.store";

function App() {
  const [role] = useAtom(roleAtom);
  const [isAuthenticated] = useAtom(isAuthenticatedAtom);

  return (
    <BrowserRouter>
      <Routes>{proccesRoutes({ routes, role, isAuthenticated })}</Routes>
    </BrowserRouter>
  );
}

export default App;
