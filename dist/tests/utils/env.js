import "dotenv/config";
export function requiredEnv(name) {
    const value = process.env[name];
    if (!value)
        throw new Error(name);
    return value;
}
