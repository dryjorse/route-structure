import { useAtom } from "jotai";
import type { FC } from "react";
import { isAuthenticatedAtom } from "../../features/Auth/model/auth.store";

export const ProfilePage: FC = () => {
  const [, setIsAuth] = useAtom(isAuthenticatedAtom);

  return (
    <>
      <h1>Profile page</h1>
      <button onClick={() => setIsAuth(false)} className="cursor-pointer">
        Log out
      </button>
    </>
  );
};
