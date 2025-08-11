import { EnumRole } from "../../../entities/User/model/user.types";
import { atomWithLocalStorage } from "../../../shared/helpers/helpers";

export const roleAtom = atomWithLocalStorage<EnumRole>("role", EnumRole.USER);
