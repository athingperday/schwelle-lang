# Schwelle (Programming Language)

Schwelle (the German word for "threshold") is a programming language partially inspired by [John Shutt](https://fexpr.blogspot.com/)'s [Kernel](https://web.cs.wpi.edu/~jshutt/kernel.html), but taking some things a little too far.

## How to Run

This is still a massive work in progress, but you can play around a little bit by cloning this repository, and if you have nodejs installed, you can run `npx tsx playground.ts` to try an example or two. Feel free to try other expressions. Create an issue if you notice any bugs :)

## The Primitives (that exist so far)

- `current-frame` evaluates to the current frame it is being evaluated in
- `continuation-of` is a function that takes a frame and returns the continuation of that frame
- `environment-of` is a function that takes a frame and returns the environment of that frame
- `evaluand-of` is a function that takes a frame and returns the evaluand of that frame
- `type-of` is a function that takes any value and returns the type of that value (types are first-class)
- `quote` is an xframe that continues without evaluating its argument
- `eval` is an xframe that evaluates its argument
- `succ` is a function that takes an integer and returns the next integer
- any integer written in decimal notation will be treated as an integer