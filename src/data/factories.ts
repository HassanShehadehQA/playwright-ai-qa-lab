import { faker } from '@faker-js/faker';
import { type CustomerInfo } from './sauce-demo';

export const buildCustomer = (overrides: Partial<CustomerInfo> = {}): CustomerInfo => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  postalCode: faker.location.zipCode(),
  ...overrides,
});
