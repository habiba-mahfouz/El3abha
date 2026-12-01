export const AUTH_PATHS = {
  role: "/role",
  signUp: "/signup",
  signIn: "/login",
  forgot: "/forgot-password",
  otp: "/verify-otp",
  reset: "/reset-password",
};

export const HOME_BY_ROLE = {
  user: "/user/home",
  owner: "/owner/home",
  admin: "/admin/home",
};

export const homeForRole = (role) => HOME_BY_ROLE[role] ?? HOME_BY_ROLE.user;
