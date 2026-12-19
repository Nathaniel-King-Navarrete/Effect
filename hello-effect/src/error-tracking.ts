import { Effect } from "effect"

const divide = (a: number, b: number): Effect.Effect<number, Error> =>
	b === 0
	? Effect.fail(new Error("Cannot divide by zero"))
	: Effect.succeed(a / b)

console.log(Effect.runSync(divide(4, 2)))
//console.log(Effect.runSync(divide(4, 0)))

interface User {
  readonly id: number
  readonly name: string
}	

const getUser = (userId: number): Effect.Effect<User, Errors> => {
  const userDatabase: Record<number, User> = {
    1: { id: 1, name: "John Doe"},
    2: { id: 2, name: "Jane Smith"}
  }

  const user = userDatabase[userId]
  if (user) {
    return Effect.succeed(user)
  } else {
    return Effect.fail(new Error("User not found"))  
  }
}

const exampleUserEffect = getUser(4)
console.log(Effect.runSync(exampleUserEffect).name)
