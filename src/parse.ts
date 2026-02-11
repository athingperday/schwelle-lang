import { type Value, make } from "./types1";
import { PAIR, SYMBOL } from "./types2";

const p = (head: Value, tail: Value) => make(PAIR, { head, tail });
const s = (name: string) => make(SYMBOL, { name });

export type Expr = string | Value | [Expr, Expr];

export const fromJson = (expr: Expr): Value => {
	if (typeof expr === "string") {
		return s(expr);
	} else if ("type" in expr) {
		return expr;
	} else {
		return p(fromJson(expr[0]), fromJson(expr[1]));
	}
};
