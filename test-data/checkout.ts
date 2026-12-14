export type CheckoutInfo = {
  type: string;
  firstName: string;
  lastName: string;
  zip: string;
  expected?: string;
};

export const checkoutErrors = {
  firstNameRequired: "Error: First Name is required",
  lastNameRequired: "Error: Last Name is required",
  zipRequired: "Error: Postal Code is required",
};

export const validCheckoutInfo: CheckoutInfo = {
  type: "valid info",
  firstName: "Test",
  lastName: "Tester",
  zip: "12345",
};

export const requiredFieldCases: CheckoutInfo[] = [
  {
    type: "empty first name",
    firstName: "",
    lastName: "Test",
    zip: "3Are1",
    expected: checkoutErrors.firstNameRequired,
  },
  {
    type: "empty last name",
    firstName: "Test",
    lastName: "",
    zip: "0112wq",
    expected: checkoutErrors.lastNameRequired,
  },
  {
    type: "empty zip/postal code",
    firstName: "Test",
    lastName: "Tester",
    zip: "",
    expected: checkoutErrors.zipRequired,
  },
];

export const orderCompleteMessage = "Thank you for your order!";
