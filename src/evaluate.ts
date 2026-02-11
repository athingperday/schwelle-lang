import {
	type Value,
	type Environment,
	type Continuation,
	type Frame,
	ERROR,
	CONTINUATION,
	FRAME,
	make,
} from "./types1";

export const nextFrame = (frame: Frame): Frame => {
	const { evaluand, continuation } = frame.value;
	if (evaluand.type.value.eval) {
		return evaluand.type.value.eval(frame);
	} else {
		// TODO: decide whether this should be `return continuation.value(evaluand)` instead
		return continuation.value(
			make(ERROR, {
				message: "Trying to evaluate something unevaluable.",
			}),
		);
	}
};

export const evaluate = (evaluand: Value, environment: Environment): Value => {
	let isDone = false;
	const continuation: Continuation = make(CONTINUATION, (value) => {
		isDone = true;
		return make(FRAME, {
			evaluand: value,
			environment,
			continuation,
		});
	});
	let frame: Frame = make(FRAME, {
		evaluand,
		environment,
		continuation,
	});
	while (!isDone) {
		frame = nextFrame(frame);
	}
	return frame.value.evaluand;
};
