import {
	type Type,
	type Value,
	type Environment,
	type ValueOfType,
	make,
	FRAME,
	ERROR,
	ENVIRONMENT,
	CONTINUATION,
} from "./types1";
import {
	BOOLEAN,
	FUNCTION,
	INTEGER,
	NULL,
	STRING,
	SYMBOL,
	UNDEFINED,
	XFRAME,
} from "./types2";

// Helper for making functions

const f = <ArgType extends Type>(
	type: ArgType,
	func: (v: ValueOfType<ArgType>) => Value,
): ValueOfType<typeof FUNCTION> =>
	make(FUNCTION, (arg) => {
		return arg.type === type
			? func(arg as ValueOfType<ArgType>)
			: make(ERROR, {
					message: `function expected a different argument type`,
				});
	});

// Table of core symbols ('current-frame' and numbers are looked up dynamically)

const table: Record<string, Value> = {
	"continuation-of": f(FRAME, (frame) => frame.value.continuation),
	"environment-of": f(FRAME, (frame) => frame.value.environment),
	"evaluand-of": f(FRAME, (frame) => frame.value.evaluand),
	"succ": f(INTEGER, (v) => make(INTEGER, v.value + 1n)), // (successor)
	"true": make(BOOLEAN, true),
	"false": make(BOOLEAN, false),
	"null": make(NULL, null),
	"undefined": make(UNDEFINED, undefined),
	"quote": make(XFRAME, (frame) => {
		const { continuation, evaluand } = frame.value;
		return continuation.value(evaluand);
	}),
	"eval": make(XFRAME, (frame) => {
		const { evaluand, environment, continuation } = frame.value;
		return make(FRAME, {
			evaluand,
			environment,
			continuation: make(CONTINUATION, (val) => {
				return make(FRAME, {
					evaluand: val,
					environment,
					continuation,
				});
			}),
		});
	}),
	"type-of": make(FUNCTION, (v) => v.type),
};

export const defaultEnvironment: Environment = make(
	ENVIRONMENT,
	(frame): Value => {
		const { evaluand } = frame.value;
		if (evaluand.type !== SYMBOL) {
			return make(ERROR, {
				message: `Trying to look up a non-symbol in the environment`,
			});
		} else {
			const { name } = (evaluand as ValueOfType<typeof SYMBOL>).value;
			if (name === "current-frame") {
				return frame;
			} else if (name in table) {
				return table[name];
			} else if (/^\d+$/.test(name)) {
				return make(INTEGER, BigInt(name));
			} else if (/^".+"$/.test(name)) {
				return make(STRING, name.slice(1, -1).replaceAll('\\"', '"'));
			}
		}
		return make(ERROR, {
			message: `Could not find the given symbol in the environment`,
		});
	},
);
