import type { JSX } from "react";
import type { EnumRole } from "../../../entities/User/model/user.types";

export interface IRoute {
  path?: string;
  index?: boolean;
  element?: JSX.Element;
  roles?: EnumRole[];
  isAuthenticated?: boolean;
  children?: IRoute[];
  renavigateLink?: string;
}
