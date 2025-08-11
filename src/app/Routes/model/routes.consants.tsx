import { MainPage } from "../../../pages/MainPage/MainPage";
import { AboutPage } from "../../../pages/AboutPage/AboutPage";
import { ProfilePage } from "../../../pages/ProfilePage/ProfilePage";
import { AuthPage } from "../../../pages/AuthPage/AuthPage";
import type { IRoute } from "./routes.types";
import { RevenuePage } from "../../../pages/RevenuePage/RevenuePage";
import { ProfitabilityPage } from "../../../pages/ProfitabilityPage/ProfitabilityPage";
import { FinancePage } from "../../../pages/FinancePage/FinancePage";
import { FinanceLayout } from "../../Layouts/FinanceLayout/FinanceLayout";

export const financeRoutes: IRoute[] = [
  { index: true, element: <FinancePage /> },
  { path: "revenue", element: <RevenuePage /> },
  {
    path: "profitability",
    element: <ProfitabilityPage />,
    roles: ["admin"],
  },
];

export const routes: IRoute[] = [
  { path: "/", element: <MainPage />, roles: ["admin", "user"] },
  { path: "/about", element: <AboutPage /> },
  {
    path: "/profile",
    element: <ProfilePage />,
    isAuthenticated: true,
    renavigateLink: "/auth",
  },
  { path: "/auth", element: <AuthPage />, isAuthenticated: false },
  {
    path: "/finance",
    roles: ["admin", "operator"],
    element: <FinanceLayout />,
    children: financeRoutes,
  },
];
