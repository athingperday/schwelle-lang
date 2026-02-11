import {
	CONTINUATION,
	ENVIRONMENT,
	ERROR,
	FRAME,
	TYPE,
	type Value,
} from "./types1";
import {
	PAIR,
	SYMBOL,
	FUNCTION,
	STRING,
	INTEGER,
	BOOLEAN,
	NULL,
	UNDEFINED,
	XFRAME,
} from "./types2";

// I'd really love for this language to be able to serialize and deserialize every value, but that seems hard
// esp. for things like continuations, xframes, environments.

export const serialize = (obj: Value, depth = "\t"): string => {
	if (obj.type === PAIR) {
		return `(${serialize(obj.value.head)} . ${serialize(obj.value.tail)})`;
	} else if (obj.type === SYMBOL) {
		return `symbol(${obj.value.name})`;
	} else if (obj.type === FRAME) {
		return `[Frame {
${depth}evaluand: ${serialize(obj.value.evaluand, depth + "\t")}
${depth}environment: ${serialize(obj.value.environment, depth + "\t")}
${depth}continuation: ${serialize(obj.value.continuation, depth + "\t")}
}]`;
	} else if (obj.type === ERROR) {
		return `[ERROR: '${obj.value.message}']`;
	} else if (obj.type === ENVIRONMENT) {
		return `<ENVIRONMENT>`;
	} else if (obj.type === CONTINUATION) {
		return `<CONTINUATION>`;
	} else if ([STRING, INTEGER, BOOLEAN, NULL, UNDEFINED].includes(obj.type)) {
		// I'm calling these "host" values since they could kind of depend on
		// the host language (in this case javascript) that's implementing them
		if (obj.type === INTEGER) {
			return `[Host ${obj.value.toString()}]`;
		}
		return `[Host ${JSON.stringify(obj.value)}]`;
	} else if (obj.type === XFRAME) {
		return `<XFRAME>`;
	} else if (obj.type === FUNCTION) {
		return `<FUNCTION>`;
	} else if (obj.type === TYPE) {
		return `[Type ${obj.value.name}]`;
	}
	return `<???>`;
};
