import { Effect } from "effect"

const success = Effect.succeed(42)
type A = Effect.Success<typeof success> // evals number 
type E = Effect.Error<typeof success> // evals never
type R = Effect.Services<typeof success> // evals never
await Effect.runPromise(success)

console.log(success)