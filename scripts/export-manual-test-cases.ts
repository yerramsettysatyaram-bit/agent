import fs from "node:fs";
import path from "node:path";
import JSZip from "jszip";

type TestCase = {
  testCaseId: string;
  jiraId: string;
  acceptanceCriterionId: string;
  scenario: string;
  objective: string;
  testType: string;
  testDesignTechnique: string;
  priority: string;
  preconditions: string;
  testData: string;
  steps: string[];
  expectedResult: string;
  postconditions: string;
  requirementTraceability: string;
};

const OUT = path.resolve("tests/manual");

function escCsv(value: unknown): string {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

function loadCases(input: string): { normalized: unknown; cases: TestCase[] } {
  const normalized = JSON.parse(fs.readFileSync(input, "utf8"));
  const cases = Array.isArray(normalized) ? normalized : normalized?.testCases;
  if (!Array.isArray(cases) || cases.length === 0) {
    throw new Error("No normalized test cases found.");
  }
  return { normalized, cases };
}

const headers = [
  "Test Case ID", "Jira ID", "Acceptance Criterion ID", "Scenario",
  "Objective", "Test Type", "Test Design Technique", "Priority",
  "Preconditions", "Test Data", "Steps", "Expected Result",
  "Postconditions", "Requirement Traceability"
];

function rows(cases: TestCase[]) {
  return cases.map(t => [
    t.testCaseId, t.jiraId, t.acceptanceCriterionId, t.scenario,
    t.objective, t.testType, t.testDesignTechnique, t.priority,
    t.preconditions, t.testData,
    t.steps.map((s, i) => `${i + 1}. ${s}`).join("\n"),
    t.expectedResult, t.postconditions, t.requirementTraceability
  ]);
}

function writeMd(cases: TestCase[], file: string) {
  const out: string[] = ["# Manual Test Cases", ""];
  for (const t of cases) {
    out.push(`## ${t.testCaseId} — ${t.scenario}`, "");
    out.push(`- **Jira ID:** ${t.jiraId}`);
    out.push(`- **Acceptance Criterion ID:** ${t.acceptanceCriterionId}`);
    out.push(`- **Objective:** ${t.objective}`);
    out.push(`- **Test Type:** ${t.testType}`);
    out.push(`- **Test Design Technique:** ${t.testDesignTechnique}`);
    out.push(`- **Priority:** ${t.priority}`);
    out.push(`- **Preconditions:** ${t.preconditions}`);
    out.push(`- **Test Data:** ${t.testData}`, "");
    out.push("### Steps");
    t.steps.forEach((s, i) => out.push(`${i + 1}. ${s}`));
    out.push("", `**Expected Result:** ${t.expectedResult}`, "");
    out.push(`**Postconditions:** ${t.postconditions}`);
    out.push(`**Requirement Traceability:** ${t.requirementTraceability}`, "");
  }
  fs.writeFileSync(file, out.join("\n"), "utf8");
}

function writeCsv(cases: TestCase[], file: string) {
  const data = [headers, ...rows(cases)]
    .map(row => row.map(escCsv).join(","))
    .join("\n") + "\n";
  fs.writeFileSync(file, data, "utf8");
}

function xml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .replace(/\n/g, "&#10;");
}

function xlsxSheet(cases: TestCase[]) {
  const all = [headers, ...rows(cases)];
  const cells = all.map((row, r) => {
    const cellsInRow = row.map((value, c) => {
      const col = String.fromCharCode(65 + c);
      return `<c r="${col}${r + 1}" t="inlineStr"><is><t>${xml(value)}</t></is></c>`;
    }).join("");
    return `<row r="${r + 1}">${cellsInRow}</row>`;
  }).join("");

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetData>${cells}</sheetData>
</worksheet>`;
}

async function writeXlsx(cases: TestCase[], file: string) {
  const zip = new JSZip();

  zip.file("[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
</Types>`);

  zip.file("_rels/.rels", `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`);

  zip.file("xl/workbook.xml", `<?xml version="1.0" encoding="UTF-8"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"
 xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheets><sheet name="Test Cases" sheetId="1" r:id="rId1"/></sheets>
</workbook>`);

  zip.file("xl/_rels/workbook.xml.rels", `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
</Relationships>`);

  zip.file("xl/worksheets/sheet1.xml", xlsxSheet(cases));
  const buffer = await zip.generateAsync({ type: "nodebuffer" });
  fs.writeFileSync(file, buffer);
}

function writeQtest(cases: TestCase[], file: string) {
  const payload = {
    format: "qtest-import-friendly",
    version: "1.0",
    testCases: cases.map(t => ({
      name: `${t.testCaseId} - ${t.scenario}`,
      externalId: t.testCaseId,
      jiraId: t.jiraId,
      acceptanceCriterionId: t.acceptanceCriterionId,
      objective: t.objective,
      testType: t.testType,
      testDesignTechnique: t.testDesignTechnique,
      priority: t.priority,
      preconditions: t.preconditions,
      testData: t.testData,
      steps: t.steps.map((description, i) => ({
        order: i + 1,
        description,
        expectedResult: i === t.steps.length - 1 ? t.expectedResult : ""
      })),
      postconditions: t.postconditions,
      requirementTraceability: t.requirementTraceability
    }))
  };
  fs.writeFileSync(file, JSON.stringify(payload, null, 2) + "\n", "utf8");
}

async function main() {
  const input = process.argv[2];
  if (!input) {
    throw new Error("Usage: npm run export:manual -- <normalized-test-cases.json>");
  }

  const { normalized, cases } = loadCases(input);
  const jiraId = cases[0].jiraId.replace(/[^A-Za-z0-9_-]/g, "_");

  fs.mkdirSync(OUT, { recursive: true });

  const outputFiles = [
    path.join(OUT, `${jiraId}_Manual_Test_Cases.md`),
    path.join(OUT, `${jiraId}_Manual_Test_Cases.csv`),
    path.join(OUT, `${jiraId}_Manual_Test_Cases.xlsx`),
    path.join(OUT, `${jiraId}_Manual_Test_Cases.json`),
    path.join(OUT, `${jiraId}_Manual_Test_Cases.qtest`)
  ];

  writeMd(cases, outputFiles[0]);
  writeCsv(cases, outputFiles[1]);
  await writeXlsx(cases, outputFiles[2]);
  fs.writeFileSync(outputFiles[3], JSON.stringify(normalized, null, 2) + "\n", "utf8");
  writeQtest(cases, outputFiles[4]);

  for (const file of outputFiles) {
    if (!fs.existsSync(file) || fs.statSync(file).size === 0) {
      throw new Error(`Output file was not created: ${file}`);
    }
  }

  console.log("Manual test cases generated:");
  for (const file of outputFiles) {
    console.log(file);
  }
}

main().catch(error => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
