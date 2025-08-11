import { Navigate, Route } from "react-router-dom";
import type { IRoute } from "./routes.types";
import { NotFoundPage } from "../../../pages/NotFoundPage/ui/NotFoundPage";
import type { EnumRole } from "../../../entities/User/model/user.types";

export const proccesRoutes = ({
  role,
  routes,
  isAuthenticated,
}: {
  routes: IRoute[];
  role: EnumRole;
  isAuthenticated: boolean;
}) => {
  console.log(role, isAuthenticated);

  return [
    <Route path="*" element={<NotFoundPage />} />,
    ...routes.map(
      ({
        children,
        roles,
        isAuthenticated: isAuthRoute,
        index,
        renavigateLink,
        ...route
      }) => {
        const notMatchingCase = renavigateLink ? (
          <Route
            {...route}
            element={<Navigate to={renavigateLink} replace />}
          />
        ) : null;

        if (roles && !roles.includes(role)) return notMatchingCase;

        if (isAuthRoute !== undefined) {
          if (isAuthRoute && !isAuthenticated) return notMatchingCase;
          if (!isAuthRoute && isAuthenticated) return notMatchingCase;
        }

        if (children) {
          return (
            <Route key={route.path} {...route}>
              {proccesRoutes({ routes: children, role, isAuthenticated })}
            </Route>
          );
        }

        return <Route key={route.path} index={index as false} {...route} />;
      }
    ),
  ];
};
