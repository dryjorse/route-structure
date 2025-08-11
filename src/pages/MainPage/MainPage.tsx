import { useAtom } from "jotai";
import type { FC } from "react";
import { roleAtom } from "../../features/Profile/model/profile.store";

export const MainPage: FC = () => {
  const [, setRole] = useAtom(roleAtom);

  return (
    <>
      main page
      <button onClick={() => setRole("operator")}>wefwef</button>
    </>
  );
};
