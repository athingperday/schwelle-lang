export type Value<V = any> = {
	type: typeof TYPE;
	value: V;
};

export type Frame<V = any> = Value<{
	evaluand: Value<V>;
	environment: Environment;
	continuation: Continuation;
}>;

export type Environment = Value<(frame: Frame) => Value>;
export type Continuation = Value<(value: Value) => Frame>;

export type Type<V = any> = {
	type: typeof TYPE;
	value: {
		name: string;
		eval?(frame: Frame<V>): Frame;
		call?(value: Value<V>, frame: Frame): Frame;
	};
};
export const TYPE: Type = {
	get type() {
		return this;
	},
	value: {
		name: "type",
	},
};

export const makeType = <V>(
	name: string,
	props: {
		eval?(frame: Frame<V>): Frame;
		call?(value: Value<V>, frame: Frame): Frame;
	},
): Type<V> => {
	return {
		type: TYPE,
		value: {
			...props,
			name,
		},
	};
};

export const make = <V = any>(type: Type<V>, value: V): Value<V> => {
	return {
		type,
		value,
	};
};

export type ValueOfType<T extends Type> =
	NonNullable<T["value"]["call"]> extends (
		value: infer V extends Value,
		frame: any,
	) => any
		? V
		: never;

// Core types needed by the evaluation apparatus

export const FRAME = makeType<{
	evaluand: Value;
	environment: Environment;
	continuation: Continuation;
}>("frame", {});

export const ENVIRONMENT = makeType<(frame: Frame) => Value>("environment", {});

export const CONTINUATION = makeType<(value: Value) => Frame>("continuation", {
	call(continuation, frame) {
		const { evaluand, environment } = frame.value;
		return make(FRAME, {
			evaluand,
			environment,
			continuation,
		});
	},
});

// (technically ERROR doesn't need to be a core type if we make a different
// decision about what non-evaluable types should evaluate to)

export const ERROR = makeType<{ message: string }>("error", {});
