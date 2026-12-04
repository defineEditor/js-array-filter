import { Connector, FilterCondition } from "../interfaces/filter";
import { operatorLabels } from "./constants";

const canonicalOperators: Record<string, FilterCondition["operator"]> = Object.fromEntries(
    Object.keys(operatorLabels).map((operator) => [operator.toLowerCase(), operator as FilterCondition["operator"]]),
);

export const normalizeOperator = (operator: string): FilterCondition["operator"] => {
    return canonicalOperators[operator.toLowerCase()] ?? (operator as FilterCondition["operator"]);
};

export const normalizeConnector = (connector: string): Connector => {
    const lowerConnector = connector.toLowerCase();
    if (lowerConnector === "and" || lowerConnector === "or") {
        return lowerConnector;
    }
    return connector as Connector;
};
