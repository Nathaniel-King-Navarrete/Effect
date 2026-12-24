import { Effect } from "effect"

const parse = (input: string) =>
	Effect.try(() => JSON.parse(input))

const program = parse("")
const error = await Effect.runPromise(Effect.flip(program))
console.log(error.message)
