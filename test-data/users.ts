export type InvalidCredential = {
  type: string;
  username: string;
  password: string;
  expected: string;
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

export const standardUser = {
  username: "standard_user",
  password: "secret_sauce",
};

export const lockedOutUser: InvalidCredential = {
  type: "locked account",
  username: "locked_out_user",
  password: "secret_sauce",
  expected: loginErrors.lockedOut,
};

export const invalidPasswordUser: InvalidCredential = {
  type: "invalid password",
  username: "standard_user",
  password: "wrong_password",
  expected: loginErrors.invalidCredentials,
};

export const emptyPasswordUser: InvalidCredential = {
  type: "empty password",
  username: "standard_user",
  password: "",
  expected: loginErrors.passwordRequired,
};

export const emptyUsernameUser: InvalidCredential = {
  type: "empty username",
  username: "",
  password: "any_password",
  expected: loginErrors.usernameRequired,
};

export const unknownUser: InvalidCredential = {
  type: "unknown user",
  username: "unknown_user",
  password: "secret_sauce",
  expected: loginErrors.invalidCredentials,
};

export const invalidCredentials = [
  lockedOutUser,
  invalidPasswordUser,
  unknownUser,
  emptyPasswordUser,
  emptyUsernameUser,
];
