import { Effect } from "effect"

const parse = (input: string) =>
    Effect.try({
	try: () => JSON.parse(input),
	catch: (unknown) => new Error(`something went wrong ${unknown}`),
    })

const program = parse("")
const error = await Effect.runPromise(Effect.flip(program))
//console.log(error)
console.log(error.message)
