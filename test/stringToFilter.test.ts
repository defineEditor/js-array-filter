import Filter from "../src/class/filter";
import { BasicFilter, ColumnMetadataParsed } from "../src/interfaces/filter";

describe("stringToFilter", () => {
    const columns: ColumnMetadataParsed[] = [
        {
            name: "name",
            dataType: "string",
        },
        {
            name: "alias",
            dataType: "string",
        },
        {
            name: "age",
            dataType: "number",
        },
        {
            name: "score",
            dataType: "number",
        },
        {
            name: "isActive",
            dataType: "boolean",
        },
    ];

    it("should convert a valid filter string to a filter object", () => {
        const filterString = 'name = "John" and age > 30';
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: "John" },
                { variable: "age", operator: "gt", value: 30 },
            ],
            connectors: ["and"],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it('should handle multiple values for "in" operator', () => {
        const filterString = "age in (25, 30, 35)";
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "age", operator: "in", value: [25, 30, 35] }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it("should handle boolean values", () => {
        const filterString = "isActive = True";
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "isActive", operator: "eq", value: true }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it("should return an empty filter object for an invalid filter string", () => {
        const filterString = "invalid filter string";
        const expectedFilter: BasicFilter = { conditions: [], connectors: [] };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it('should handle "!=" operator', () => {
        const filterString = 'name != "John"';
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "name", operator: "ne", value: "John" }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it('should handle "<" operator', () => {
        const filterString = "age < 30";
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "age", operator: "lt", value: 30 }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it('should handle "<=" operator', () => {
        const filterString = "age <= 30";
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "age", operator: "le", value: 30 }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it('should handle ">=" operator', () => {
        const filterString = "age >= 30";
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "age", operator: "ge", value: 30 }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it('should handle "notin" operator', () => {
        const filterString = "age notin (25, 30, 35)";
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "age", operator: "notin", value: [25, 30, 35] }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it('should handle "contains" operator', () => {
        const filterString = 'name ? "John"';
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "name", operator: "contains", value: "John" }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it('should handle "notcontains" operator', () => {
        const filterString = 'name !? "John"';
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "name", operator: "notcontains", value: "John" }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it('should handle "starts" operator', () => {
        const filterString = 'name =: "Jo"';
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "name", operator: "starts", value: "Jo" }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it('should handle "ends" operator', () => {
        const filterString = 'name := "hn"';
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "name", operator: "ends", value: "hn" }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it('should handle "regex" operator', () => {
        const filterString = 'name =~ "J.*n"';
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "name", operator: "regex", value: "J.*n" }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it('should handle "and" connector', () => {
        const filterString = 'name = "John" and age > 30';
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: "John" },
                { variable: "age", operator: "gt", value: 30 },
            ],
            connectors: ["and"],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it('should handle "or" connector', () => {
        const filterString = 'name = "John" or age > 30';
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: "John" },
                { variable: "age", operator: "gt", value: 30 },
            ],
            connectors: ["or"],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it("should handle functions", () => {
        const filterString = 'name = "John" or notMissing(age)';
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: "John" },
                { variable: "age", operator: "notMissing", value: null, isFunction: true },
            ],
            connectors: ["or"],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it("should handle multiple functions", () => {
        const filterString = 'name = "John" or notMissing(age) and missing(isActive)';
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: "John" },
                { variable: "age", operator: "notMissing", value: null, isFunction: true },
                { variable: "isActive", operator: "missing", value: null, isFunction: true },
            ],
            connectors: ["or", "and"],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it("should handle all operators and various connectors in one string", () => {
        const filterString =
            'name = "John" and age > 30 or age < 50 and isActive = True or name != "Doe" and age in (25, 30) or age notin (40, 45) and name ? "Jo" or name !? "hn" and name =: "Jo" or name := "hn" and name =~ "J.*n"';
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: "John" },
                { variable: "age", operator: "gt", value: 30 },
                { variable: "age", operator: "lt", value: 50 },
                { variable: "isActive", operator: "eq", value: true },
                { variable: "name", operator: "ne", value: "Doe" },
                { variable: "age", operator: "in", value: [25, 30] },
                { variable: "age", operator: "notin", value: [40, 45] },
                { variable: "name", operator: "contains", value: "Jo" },
                { variable: "name", operator: "notcontains", value: "hn" },
                { variable: "name", operator: "starts", value: "Jo" },
                { variable: "name", operator: "ends", value: "hn" },
                { variable: "name", operator: "regex", value: "J.*n" },
            ],
            connectors: ["and", "or", "and", "or", "and", "or", "and", "or", "and", "or", "and"],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it("should handle null value", () => {
        const filterString = "name = null";
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "name", operator: "eq", value: null }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it("should handle string with multiple values", () => {
        const filterString = 'name in ("John", "Doe", "Smith")';
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "name", operator: "in", value: ["John", "Doe", "Smith"] }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it("should handle string with multiple values, some of which have commas", () => {
        const filterString = 'name in ("John, Doe", "Smith")';
        const expectedFilter: BasicFilter = {
            conditions: [{ variable: "name", operator: "in", value: ["John, Doe", "Smith"] }],
            connectors: [],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it("should handle string with uppercase connectors", () => {
        const filterString = 'name in ("John, Doe", "Smith") AND age > 30 OR isActive = True';
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "in", value: ["John, Doe", "Smith"] },
                { variable: "age", operator: "gt", value: 30 },
                { variable: "isActive", operator: "eq", value: true },
            ],
            connectors: ["and", "or"],
        };
        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it("should parse compareVariable conditions", () => {
        const filterString = "name = alias and score > age";
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: null, compareVariable: "alias" },
                { variable: "score", operator: "gt", value: null, compareVariable: "age" },
            ],
            connectors: ["and"],
        };

        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it("should parse parenthesis into connectorPriorities", () => {
        const filterString = 'name = "John" and (age > 30 or score > 90)';
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: "John" },
                { variable: "age", operator: "gt", value: 30 },
                { variable: "score", operator: "gt", value: 90 },
            ],
            connectors: ["and", "or"],
            connectorPriorities: [0, 1],
        };

        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it("should parse nested parenthesis with in lists and compareVariable", () => {
        const filterString =
            '((age > 50 or age in (20,30,40) or trt01p != trt01a) and (name in ("John", "Dave") or trt01p = "Placebo"))';
        const filterColumns: ColumnMetadataParsed[] = [
            ...columns,
            { name: "trt01p", dataType: "string" },
            { name: "trt01a", dataType: "string" },
        ];
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "age", operator: "gt", value: 50 },
                { variable: "age", operator: "in", value: [20, 30, 40] },
                { variable: "trt01p", operator: "ne", value: null, compareVariable: "trt01a" },
                { variable: "name", operator: "in", value: ["John", "Dave"] },
                { variable: "trt01p", operator: "eq", value: "Placebo" },
            ],
            connectors: ["or", "or", "and", "or"],
            connectorPriorities: [1, 1, 0, 1],
        };

        expect(new Filter("parsed", filterColumns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });

    it("should ignore outermost parenthesis when all priorities are equal", () => {
        const filterString = '(name = "John" and age > 30)';
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: "John" },
                { variable: "age", operator: "gt", value: 30 },
            ],
            connectors: ["and"],
        };

        expect(new Filter("parsed", columns, filterString).toBasicFilter()).toEqual(expectedFilter);
    });
    it("should create filter with a value having multiple double quotes", () => {
        const filterString = 'name = "John \\"Doe\\"" and age > 30';
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: 'John "Doe"' },
                { variable: "age", operator: "gt", value: 30 },
            ],
            connectors: ["and"],
        };

        const filter = new Filter("parsed", columns, filterString).toBasicFilter();

        expect(filter).toEqual(expectedFilter);
    });
    it("should create filter with a value having single double quote", () => {
        const filterString = 'name = "John \\"Doe" and age > 30';
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: 'John "Doe' },
                { variable: "age", operator: "gt", value: 30 },
            ],
            connectors: ["and"],
        };

        const filter = new Filter("parsed", columns, filterString).toBasicFilter();

        expect(filter).toEqual(expectedFilter);
    });
    it("should create filter with a value having multiple single quotes", () => {
        const filterString = "name = 'John \\'Doe\\'' and age > 30";
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: "John 'Doe'" },
                { variable: "age", operator: "gt", value: 30 },
            ],
            connectors: ["and"],
        };

        const filter = new Filter("parsed", columns, filterString).toBasicFilter();

        expect(filter).toEqual(expectedFilter);
    });
    it("should create filter with a value having one single quote", () => {
        const filterString = "name = 'John \\'Doe' and age > 30";
        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: "John 'Doe" },
                { variable: "age", operator: "gt", value: 30 },
            ],
            connectors: ["and"],
        };

        const filter = new Filter("parsed", columns, filterString).toBasicFilter();

        expect(filter).toEqual(expectedFilter);
    });
    it("should pass conversion round trip for a value with escaped double quotes", () => {
        const filterString = 'name = "John \\"Doe\\"" and age > 30';
        const basicFilter = new Filter("parsed", columns, filterString).toBasicFilter();
        const newFilter = new Filter("parsed", columns, basicFilter).toString();

        expect(newFilter).toEqual(filterString);
    });
    it("should pass conversion round trip for a value with escaped single quotes", () => {
        const filterString = "name = 'John \\'Doe' and age > 30";
        const basicFilter = new Filter("parsed", columns, filterString).toBasicFilter();
        const newFilter = new Filter("parsed", columns, basicFilter).toString();
        const expectedFilterString = 'name = "John \'Doe" and age > 30';

        expect(newFilter).toEqual(expectedFilterString);
    });
    it("should save options in basic filter", () => {
        const sourceFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: "John" },
                { variable: "age", operator: "gt", value: 30 },
            ],
            connectors: ["and"],
            options: { caseInsensitive: true },
        };
        const basicFilter = new Filter("parsed", columns, sourceFilter).toBasicFilter();

        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: "John" },
                { variable: "age", operator: "gt", value: 30 },
            ],
            connectors: ["and"],
            options: { caseInsensitive: true },
        };

        expect(basicFilter).toEqual(expectedFilter);
    });
    it("should save options in basic filter when updating filter", () => {
        const sourceFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: "John" },
                { variable: "age", operator: "gt", value: 30 },
            ],
            connectors: ["and"],
            options: { caseInsensitive: true },
        };
        const filter = new Filter("parsed", columns, sourceFilter);
        filter.update('name = "John" and age > 40');
        const basicFilter = filter.toBasicFilter();

        const expectedFilter: BasicFilter = {
            conditions: [
                { variable: "name", operator: "eq", value: "John" },
                { variable: "age", operator: "gt", value: 40 },
            ],
            connectors: ["and"],
            options: { caseInsensitive: true },
        };

        expect(basicFilter).toEqual(expectedFilter);
    });
    it("should parse function operators case-insensitively", () => {
        const filterString = 'name = "John" OR notmissing(age) AND MISSING(isActive)';
        const filter = new Filter("parsed", columns, filterString);

        expect(filter.toBasicFilter()).toEqual({
            conditions: [
                { variable: "name", operator: "eq", value: "John" },
                { variable: "age", operator: "notMissing", value: null, isFunction: true },
                { variable: "isActive", operator: "missing", value: null, isFunction: true },
            ],
            connectors: ["or", "and"],
        });
        expect(filter.filterRow(["Doe", null, 25, null, null])).toBe(true);
        expect(filter.filterRow(["Doe", null, null, null, null])).toBe(false);
    });
});
