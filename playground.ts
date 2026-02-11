import { defaultEnvironment } from "./src/core";
import { evaluate } from "./src/evaluate";
import { Expr, fromJson } from "./src/parse";
import { serialize } from "./src/serialize";

// Should evaluate to 8
const expression1: Expr = ["succ", ["succ", ["succ", "5"]]];

// Should evaluate to an environment
const expression2: Expr = [
	"eval",
	["quote", ["environment-of", "current-frame"]],
];

const expression = expression1;

console.log("evaluating", expression);

const result = evaluate(fromJson(expression), defaultEnvironment);

console.log(serialize(result));
