# Day One

### Learning Path
[Learning Path Doc](https://effect.website/docs/v4/getting-started/the-effect-type)

### The Effect Type
```typescript
type Effect<Success, Error, Requirements> = (
    context: Context<Requirements>,    
) => Error | Success
```

Effects are immutable, model interactions, and execution happens at a single entry point.

Success: Represents the type of value that an effect can succeed with when executed. If this type parameter is `void`, it means the effect produces no useful information, while if it is `never`, it means the effect runs forever (or until failure).

Error: Represents the expected errors that can occur when executing an effect. If this type parameter is `never`, it means the effect cannot fail, because there are no values of type `never`.

Requirements: Represents the contextual data required by the effect to be executed. This data is stored in a collection named `Context`. If this type parameter is `never`, it means the effect has no requirements and the `Context` collection is empty.

### Creating Effects
Effect introduces dedicated constructors for creating effects that represent both success and failure: `Effect.succeed` and `Effect.fail`. The constructors uses the type system to track errors.

## Day One Closing Thoughts
Left off on [succeed](https://effect.website/docs/v4/getting-started/creating-effects#succeed). I really like the idea of passing errors as types.

# Day Two
## Day Two Review
A = Success, E = Error, R = Requirements. Types are lost at runtime.

### [fail](https://effect.website/docs/v4/getting-started/creating-effects#fail)
Use this function to explicitly signal an error in an `Effect`. The error will keep propagating unless it is handled. You can handle the error with functions like `Effect.catch` or `Effect.catchTag`.

## Day Two Closing Thoughts
Left off on [Modeling Synchronous Effects](https://effect.website/docs/v4/getting-started/creating-effects#modeling-synchronous-effects). I really like how 'clean' the code is looking. Knowing how things are going to fail, and not having to worry about things being undefined seems very cool.

# Day Three
## Day Three Review
The documentaion started showing real examples of Error Tracking. Using a divide function as an example. From the definition I can see that on a success it will return a number, and on error it will return an Error.

### [sync](https://effect.website/docs/v4/getting-started/creating-effects#sync)
Creates an `Effect` that represents a synchronous side-effectful computation. The side effect of logging to the console within `program` won't occur until the effect is explicity run. This allows you to define side effects at one point in your code and control when they are activated, improving manageability and predictability of side effects in larger applications.

### try
Creates an `Effect` that represents a synchronous computation that might fail. This constructor is designed to handle operations that could throw exceptions by capturing those exceptions and transforming them into manageable errors.

### Customizing Error Handling
You can catch error thrown by functions, and then write custom error messages.
