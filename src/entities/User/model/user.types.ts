export const EnumRole = {
  USER: "user",
  ADMIN: "admin",
  OPERATOR: "operator",
} as const;
export type EnumRole = (typeof EnumRole)[keyof typeof EnumRole];
