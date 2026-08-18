import fs from "node:fs";
import path from "node:path";
const jiraId = process.argv[2];
if (!jiraId)
    throw new Error("Usage: npm run validate:manual -- PLAT-2");
const root = process.cwd();
const manual = path.join(root, "tests", "manual");
const expected = [
    `${jiraId}_Manual_Test_Cases.md`,
    `${jiraId}_Manual_Test_Cases.csv`,
    `${jiraId}_Manual_Test_Cases.xlsx`,
    `${jiraId}_Manual_Test_Cases.qtest`
];
const misplaced = expected.filter(name => fs.existsSync(path.join(root, name)));
if (misplaced.length) {
    throw new Error(`Manual test-case files must not be in workspace root: ${misplaced.join(", ")}`);
}
const missing = expected.filter(name => !fs.existsSync(path.join(manual, name)));
if (missing.length) {
    throw new Error(`Missing manual test-case files under tests/manual/: ${missing.join(", ")}`);
}
console.log(`Manual test-case output validated for ${jiraId}: tests/manual/`);
