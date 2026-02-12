import { type Value, ValueOfType, make } from "./types1";
import { PAIR, STRING, SYMBOL } from "./types2";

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

const partialParse = (str: string): { value: Value; rest: string } => {
	str = str.trim();
	if (str.startsWith("(")) {
		let rest = str.slice(1).trim();
		const val1 = partialParse(rest);
		rest = val1.rest;
		const val2 = partialParse(rest);
		rest = val2.rest.trim();
		if (!rest.startsWith(")")) {
			throw Error("invalid parsing, pair had more than 2 elements");
		}
		rest = rest.slice(1).trim();
		return {
			value: make(PAIR, { head: val1.value, tail: val2.value }),
			rest,
		};
	} else if (str.startsWith('"')) {
		let rest = str.slice(1);
		if (rest.startsWith('"')) {
			return { value: make(STRING, ""), rest: rest.slice(1) };
		}
		const endMatchIndex = rest.match(/^"|[^\\]"/)?.index;
		if (endMatchIndex === undefined) {
			throw Error("Invalid parsing, no end of quote");
		}
		const strVal = rest.slice(0, endMatchIndex + 1);
		return {
			value: make(SYMBOL, { name: '"' + strVal + '"' }),
			rest: rest.slice(endMatchIndex + 2),
		};
	} else {
		let ident = str.split(/[,()"]|\s/)[0];
		return {
			value: make(SYMBOL, { name: ident }),
			rest: str.slice(ident.length),
		};
	}
};

export const fromString = (str: string): Value => {
	const { value, rest } = partialParse(str);
	if (rest.trim().length > 0) {
		throw Error("Invalid parsing, finished parsing before end of input");
	}
	return value;
};
