export type CheckoutInfo = {
  firstName: string;
  lastName: string;
  zip: string;
};

export const checkoutInfo: CheckoutInfo = {
  firstName: "Test",
  lastName: "Tester",
  zip: "12345",
};

export const checkoutErrors = {
  firstNameRequired: "Error: First Name is required",
  lastNameRequired: "Error: Last Name is required",
  zipRequired: "Error: Postal Code is required",
};
