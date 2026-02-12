import { defaultEnvironment } from "./src/core";
import { evaluate } from "./src/evaluate";
import { Expr, fromJson, fromString } from "./src/parse";
import { serialize } from "./src/serialize";

// Should evaluate to 8
const expression1 = `
	(succ (succ (succ 5)))
`;

// Should evaluate to an environment
const expression2 = `
	(eval (quote (environment-of current-frame)))
`;

// Should evaluate to "some string"
const expression3 = `
	"some string"
`;

const codeString = expression3;

console.log("evaluating", codeString);

const result = evaluate(fromString(codeString), defaultEnvironment);

console.log(serialize(result));
