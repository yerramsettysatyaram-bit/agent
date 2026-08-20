/**
 * User domain object representing a login user in the PLAT-2 system.
 * This encapsulates user credentials and associated metadata.
 */
export class User {
    username;
    password;
    role;
    isValid;
    constructor(username, password, role = "standard", isValid = true) {
        this.username = username;
        this.password = password;
        this.role = role;
        this.isValid = isValid;
    }
    /**
     * Factory method to create a standard test user
     */
    static createStandardUser(username, password) {
        return new User(username, password, "standard", true);
    }
    /**
     * Factory method to create an admin user
     */
    static createAdminUser(username, password) {
        return new User(username, password, "admin", true);
    }
    /**
     * Factory method to create an invalid user for negative testing
     */
    static createInvalidUser(username, password) {
        return new User(username, password, "standard", false);
    }
}
