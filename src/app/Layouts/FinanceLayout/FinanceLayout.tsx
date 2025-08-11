import type { FC } from "react";
import { Outlet } from "react-router-dom";

export const FinanceLayout: FC = () => {
  return (
    <>
      <h2>finance header</h2>
      <Outlet />
      <h3>finance footer</h3>
    </>
  );
};
