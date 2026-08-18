/**
 * User domain object representing a login user in the PLAT-2 system.
 * This encapsulates user credentials and associated metadata.
 */

export interface IUser {
  username: string;
  password: string;
  role?: string;
  isValid?: boolean;
}

export class User implements IUser {
  username: string;
  password: string;
  role: string;
  isValid: boolean;

  constructor(username: string, password: string, role: string = "standard", isValid: boolean = true) {
    this.username = username;
    this.password = password;
    this.role = role;
    this.isValid = isValid;
  }

  /**
   * Factory method to create a standard test user
   */
  static createStandardUser(username: string, password: string): User {
    return new User(username, password, "standard", true);
  }

  /**
   * Factory method to create an admin user
   */
  static createAdminUser(username: string, password: string): User {
    return new User(username, password, "admin", true);
  }

  /**
   * Factory method to create an invalid user for negative testing
   */
  static createInvalidUser(username: string, password: string): User {
    return new User(username, password, "standard", false);
  }
}
