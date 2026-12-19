import { Effect, Data, Exit } from "effect"

class HttpError extends Data.TaggedError("HttpError")<{}> {}

const program = Effect.fail(new HttpError())

console.log(program.cause.reasons)

await Effect.runPromiseExit(program)

console.log(program)
