export const standardUser = {
  username: "standard_user",
  password: "secret_sauce",
};

export const lockedOutUser = {
  username: "locked_out_user",
  password: "secret_sauce",
};

export const invalidPasswordUser = {
  username: "standard_user",
  password: "wrong_password",
};

export const loginErrors = {
  lockedOut: "Epic sadface: Sorry, this user has been locked out.",
  invalidCredentials:
    "Epic sadface: Username and password do not match any user in this service",
  usernameRequired: "Epic sadface: Username is required",
  passwordRequired: "Epic sadface: Password is required",
  accessDenied: (path: string) =>
    `Epic sadface: You can only access '${path}' when you are logged in.`,
};
