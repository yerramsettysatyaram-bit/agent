# Manual Test Cases

## TC-WINCALC-001 — Add two positive whole numbers

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-001
- **Objective:** Verify the calculator returns the correct sum.
- **Test Type:** Functional
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 12 + 7

### Steps
1. Enter 12.
2. Select addition.
3. Enter 7.
4. Select equals.

**Expected Result:** The display shows 19.

**Postconditions:** The result remains available for the next operation.
**Requirement Traceability:** Basic addition

## TC-WINCALC-002 — Add negative numbers

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-002
- **Objective:** Verify addition handles negative operands.
- **Test Type:** Functional
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** -8 + -3

### Steps
1. Enter -8 using the sign toggle.
2. Select addition.
3. Enter -3.
4. Select equals.

**Expected Result:** The display shows -11.

**Postconditions:** The calculator is ready for another calculation.
**Requirement Traceability:** Signed-number addition

## TC-WINCALC-003 — Add decimal values

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-003
- **Objective:** Verify decimal precision for addition.
- **Test Type:** Functional
- **Test Design Technique:** Boundary Value Analysis
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 1.25 + 2.50

### Steps
1. Enter 1.25.
2. Select addition.
3. Enter 2.50.
4. Select equals.

**Expected Result:** The display shows 3.75.

**Postconditions:** The result can be reused in a subsequent calculation.
**Requirement Traceability:** Decimal addition

## TC-WINCALC-004 — Subtract a smaller number from a larger number

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-004
- **Objective:** Verify the calculator returns the correct positive difference.
- **Test Type:** Functional
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 20 - 6

### Steps
1. Enter 20.
2. Select subtraction.
3. Enter 6.
4. Select equals.

**Expected Result:** The display shows 14.

**Postconditions:** The result remains visible.
**Requirement Traceability:** Basic subtraction

## TC-WINCALC-005 — Subtract a larger number from a smaller number

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-005
- **Objective:** Verify subtraction returns a negative result.
- **Test Type:** Functional
- **Test Design Technique:** Boundary Value Analysis
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 6 - 20

### Steps
1. Enter 6.
2. Select subtraction.
3. Enter 20.
4. Select equals.

**Expected Result:** The display shows -14.

**Postconditions:** The negative result remains visible.
**Requirement Traceability:** Negative subtraction result

## TC-WINCALC-006 — Multiply two positive numbers

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-006
- **Objective:** Verify the calculator returns the correct product.
- **Test Type:** Functional
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 9 x 8

### Steps
1. Enter 9.
2. Select multiplication.
3. Enter 8.
4. Select equals.

**Expected Result:** The display shows 72.

**Postconditions:** The result remains available.
**Requirement Traceability:** Basic multiplication

## TC-WINCALC-007 — Multiply by zero

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-007
- **Objective:** Verify any number multiplied by zero returns zero.
- **Test Type:** Functional
- **Test Design Technique:** Boundary Value Analysis
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 125 x 0

### Steps
1. Enter 125.
2. Select multiplication.
3. Enter 0.
4. Select equals.

**Expected Result:** The display shows 0.

**Postconditions:** The calculator remains responsive.
**Requirement Traceability:** Zero multiplication

## TC-WINCALC-008 — Divide an even number

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-008
- **Objective:** Verify the calculator returns the correct quotient.
- **Test Type:** Functional
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 24 / 6

### Steps
1. Enter 24.
2. Select division.
3. Enter 6.
4. Select equals.

**Expected Result:** The display shows 4.

**Postconditions:** The result remains visible.
**Requirement Traceability:** Basic division

## TC-WINCALC-009 — Divide with a decimal result

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-009
- **Objective:** Verify division displays a fractional quotient accurately.
- **Test Type:** Functional
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 7 / 2

### Steps
1. Enter 7.
2. Select division.
3. Enter 2.
4. Select equals.

**Expected Result:** The display shows 3.5.

**Postconditions:** The decimal result remains available.
**Requirement Traceability:** Fractional division

## TC-WINCALC-010 — Divide by zero

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-010
- **Objective:** Verify division by zero is handled without crashing.
- **Test Type:** Negative
- **Test Design Technique:** Boundary Value Analysis
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 10 / 0

### Steps
1. Enter 10.
2. Select division.
3. Enter 0.
4. Select equals.

**Expected Result:** The calculator shows its documented divide-by-zero error or error state and remains usable.

**Postconditions:** The error can be cleared and no application crash occurs.
**Requirement Traceability:** Divide-by-zero validation

## TC-WINCALC-011 — Use a leading decimal point

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-011
- **Objective:** Verify a decimal can be entered without a leading zero.
- **Test Type:** Functional
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** Medium
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** .5 + .25

### Steps
1. Enter .5.
2. Select addition.
3. Enter .25.
4. Select equals.

**Expected Result:** The display shows 0.75 or the equivalent normalized decimal representation.

**Postconditions:** The result can be used in another calculation.
**Requirement Traceability:** Decimal input

## TC-WINCALC-012 — Toggle the sign of an operand

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-012
- **Objective:** Verify the sign toggle changes a positive operand to negative.
- **Test Type:** Functional
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** Medium
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 5, sign toggle, + 2

### Steps
1. Enter 5.
2. Select the sign toggle.
3. Select addition.
4. Enter 2.
5. Select equals.

**Expected Result:** The display shows -3.

**Postconditions:** The calculator remains ready for input.
**Requirement Traceability:** Sign toggle

## TC-WINCALC-013 — Clear the current entry

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-013
- **Objective:** Verify clear-entry removes the active operand without closing the calculator.
- **Test Type:** Functional
- **Test Design Technique:** State Transition Testing
- **Priority:** Medium
- **Preconditions:** Calculator is open in Standard mode with a calculation in progress.
- **Test Data:** 18 + 9, clear entry

### Steps
1. Enter 18.
2. Select addition.
3. Enter 9.
4. Select clear entry.

**Expected Result:** The current entry is cleared and the calculator remains in the active calculation state.

**Postconditions:** A replacement operand can be entered.
**Requirement Traceability:** Clear-entry behavior

## TC-WINCALC-014 — Clear the complete calculation

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-014
- **Objective:** Verify all calculation state is reset.
- **Test Type:** Functional
- **Test Design Technique:** State Transition Testing
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode with a result displayed.
- **Test Data:** 12 + 4 =, clear all

### Steps
1. Calculate 12 + 4.
2. Select clear all.

**Expected Result:** The display returns to the calculator's initial cleared state.

**Postconditions:** A new calculation starts without residual operands or operators.
**Requirement Traceability:** Clear-all behavior

## TC-WINCALC-015 — Calculate a chained expression

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-015
- **Objective:** Verify sequential operations produce the expected result.
- **Test Type:** Functional
- **Test Design Technique:** Decision Table Testing
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 10 + 5 - 3

### Steps
1. Enter 10.
2. Select addition and enter 5.
3. Select subtraction and enter 3.
4. Select equals.

**Expected Result:** The display shows 12 according to the calculator's sequential-operation behavior.

**Postconditions:** The final result remains visible.
**Requirement Traceability:** Chained operations

## TC-WINCALC-016 — Repeat the last operation

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-016
- **Objective:** Verify repeated equals applies the last operation according to the calculator specification.
- **Test Type:** Functional
- **Test Design Technique:** State Transition Testing
- **Priority:** Medium
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 5 + 2 = =

### Steps
1. Enter 5.
2. Select addition.
3. Enter 2.
4. Select equals twice.

**Expected Result:** The calculator applies its documented repeated-operation behavior and remains responsive.

**Postconditions:** The displayed result can be cleared or reused.
**Requirement Traceability:** Repeated equals

## TC-WINCALC-017 — Enter a large numeric value

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-017
- **Objective:** Verify large supported values do not corrupt the display or calculation.
- **Test Type:** Boundary
- **Test Design Technique:** Boundary Value Analysis
- **Priority:** Medium
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 999999999999 + 1

### Steps
1. Enter the largest supported value within the display range.
2. Select addition.
3. Enter 1.
4. Select equals.

**Expected Result:** The calculator shows the correct result or its documented overflow representation without crashing.

**Postconditions:** The calculator remains usable after the calculation.
**Requirement Traceability:** Numeric range handling

## TC-WINCALC-018 — Use keyboard input for a basic calculation

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-018
- **Objective:** Verify supported keyboard operators produce the same result as button input.
- **Test Type:** Compatibility
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** Medium
- **Preconditions:** Calculator is open, focused, and in Standard mode.
- **Test Data:** 8 * 7 entered from the keyboard

### Steps
1. Type 8, *, 7, and Enter using the keyboard.
2. Observe the result.

**Expected Result:** The display shows 56 and the result matches equivalent button input.

**Postconditions:** The calculator remains focused and responsive.
**Requirement Traceability:** Keyboard calculation input

## TC-WINCALC-019 — Combine addition and multiplication sequentially

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-019
- **Objective:** Verify a chained expression combining two operator types.
- **Test Type:** Combinational
- **Test Design Technique:** Decision Table Testing
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 2 + 3 x 4

### Steps
1. Enter 2.
2. Select addition and enter 3.
3. Select multiplication and enter 4.
4. Select equals.

**Expected Result:** The display shows 20 according to sequential-operation behavior.

**Postconditions:** The final result remains available.
**Requirement Traceability:** Mixed-operator chaining

## TC-WINCALC-020 — Combine subtraction and division

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-020
- **Objective:** Verify a chained expression combining subtraction and division.
- **Test Type:** Combinational
- **Test Design Technique:** Decision Table Testing
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 30 - 6 / 3

### Steps
1. Enter 30.
2. Select subtraction and enter 6.
3. Select division and enter 3.
4. Select equals.

**Expected Result:** The display shows 8 according to sequential-operation behavior.

**Postconditions:** The result can be used in a new calculation.
**Requirement Traceability:** Mixed-operator chaining

## TC-WINCALC-021 — Combine positive and negative operands across operations

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-021
- **Objective:** Verify sign changes are preserved through multiple operations.
- **Test Type:** Combinational
- **Test Design Technique:** Cause-Effect Graphing
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** -5 + 12 - 4

### Steps
1. Enter -5.
2. Select addition and enter 12.
3. Select subtraction and enter 4.
4. Select equals.

**Expected Result:** The display shows 3.

**Postconditions:** The calculator remains responsive.
**Requirement Traceability:** Signed mixed operations

## TC-WINCALC-022 — Combine decimal addition and multiplication

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-022
- **Objective:** Verify decimal values remain accurate across chained operators.
- **Test Type:** Combinational
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 1.5 + 2.5 x 2

### Steps
1. Enter 1.5.
2. Select addition and enter 2.5.
3. Select multiplication and enter 2.
4. Select equals.

**Expected Result:** The display shows 8 according to sequential-operation behavior.

**Postconditions:** The result remains available for reuse.
**Requirement Traceability:** Decimal mixed operations

## TC-WINCALC-023 — Combine multiplication by zero with a following addition

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-023
- **Objective:** Verify an intermediate zero result is carried into the next operation.
- **Test Type:** Combinational
- **Test Design Technique:** State Transition Testing
- **Priority:** Medium
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 9 x 0 + 6

### Steps
1. Enter 9.
2. Select multiplication and enter 0.
3. Select addition and enter 6.
4. Select equals.

**Expected Result:** The display shows 6.

**Postconditions:** The result remains visible.
**Requirement Traceability:** Zero in chained operations

## TC-WINCALC-024 — Recover from divide-by-zero before continuing

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-024
- **Objective:** Verify the calculator can clear a divide-by-zero error and perform a new operation.
- **Test Type:** Combinational
- **Test Design Technique:** State Transition Testing
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 10 / 0, clear all, 4 + 5

### Steps
1. Calculate 10 divided by 0.
2. Select clear all.
3. Calculate 4 + 5.

**Expected Result:** After the error is cleared, the new calculation displays 9.

**Postconditions:** No error state or stale operands remain.
**Requirement Traceability:** Error recovery

## TC-WINCALC-025 — Correct an operand before a chained calculation

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-025
- **Objective:** Verify clear-entry changes only the current operand before continuing.
- **Test Type:** Combinational
- **Test Design Technique:** State Transition Testing
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 8 + 99, clear entry, 2 x 3

### Steps
1. Enter 8 and select addition.
2. Enter 99.
3. Select clear entry and enter 2.
4. Select multiplication and enter 3.
5. Select equals.

**Expected Result:** The display shows 30, proving the replacement operand was used.

**Postconditions:** The final result remains available.
**Requirement Traceability:** Clear-entry in chained calculation

## TC-WINCALC-026 — Reuse a result as the first operand of another operation

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-026
- **Objective:** Verify a completed result can start a new chained calculation.
- **Test Type:** Combinational
- **Test Design Technique:** State Transition Testing
- **Priority:** Medium
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 6 + 4 = x 3

### Steps
1. Calculate 6 + 4.
2. Select multiplication.
3. Enter 3.
4. Select equals.

**Expected Result:** The display shows 30.

**Postconditions:** The final result remains visible.
**Requirement Traceability:** Result reuse

## TC-WINCALC-027 — Combine decimal division and subtraction

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-027
- **Objective:** Verify a fractional intermediate result can be used in a subsequent operation.
- **Test Type:** Combinational
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** High
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 9 / 2 - 0.5

### Steps
1. Enter 9.
2. Select division and enter 2.
3. Select subtraction and enter 0.5.
4. Select equals.

**Expected Result:** The display shows 4 according to sequential-operation behavior.

**Postconditions:** The result remains available.
**Requirement Traceability:** Fractional mixed operations

## TC-WINCALC-028 — Repeat a mixed operation after a completed calculation

- **Jira ID:** WINCALC
- **Acceptance Criterion ID:** AC-028
- **Objective:** Verify repeated equals remains consistent after a chained expression.
- **Test Type:** Combinational
- **Test Design Technique:** State Transition Testing
- **Priority:** Medium
- **Preconditions:** Calculator is open in Standard mode.
- **Test Data:** 3 x 4 = =

### Steps
1. Enter 3.
2. Select multiplication.
3. Enter 4.
4. Select equals twice.

**Expected Result:** The first result is 12 and the second equals applies the documented repeat behavior, such as 48.

**Postconditions:** The calculator remains responsive and can be cleared.
**Requirement Traceability:** Repeated mixed operation
