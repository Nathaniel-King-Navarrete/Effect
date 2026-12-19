import { Effect, Exit } from "effect"

const failure = Effect.fail(new Error("Operation failed due to network error"))

await Effect.runPromiseExit(failure)

console.log(failure)