import {
	type Value,
	type Frame,
	FRAME,
	ERROR,
	CONTINUATION,
	make,
	makeType,
} from "./types1";

// Evaluable Types

export const PAIR = makeType<{ head: Value; tail: Value }>("pair", {
	eval(frame) {
		const { evaluand: pair, environment, continuation } = frame.value;
		return make(FRAME, {
			evaluand: pair.value.head,
			environment,
			continuation: make(CONTINUATION, (value) => {
				if (value.type.value.call) {
					return value.type.value.call(
						value,
						make(FRAME, {
							evaluand: pair.value.tail,
							environment,
							continuation,
						}),
					);
				} else {
					return continuation.value(
						make(ERROR, {
							message: `Head of a pair evaluated to something uncallable`,
						}),
					);
				}
			}),
		});
	},
});

// Callable Types

export const SYMBOL = makeType<{ name: string }>("symbol", {
	eval(frame) {
		const { environment, continuation } = frame.value;
		return continuation.value(environment.value(frame));
	},
});

export const FUNCTION = makeType<(obj: Value) => Value>("function", {
	call(func, frame) {
		const { evaluand, environment, continuation } = frame.value;
		return make(FRAME, {
			evaluand,
			environment,
			continuation: make(CONTINUATION, (val) => {
				return continuation.value(func.value(val));
			}),
		});
	},
});

export const XFRAME = makeType<(frame: Frame) => Frame>("xframe", {
	call(xframe, frame) {
		return xframe.value(frame);
	},
});

// Data Types

export const BOOLEAN = makeType<boolean>("boolean", {});
export const STRING = makeType<string>("string", {});
export const INTEGER = makeType<bigint>("bigint", {});
export const NULL = makeType<null>("null", {});
export const UNDEFINED = makeType<undefined>("undefined", {});
