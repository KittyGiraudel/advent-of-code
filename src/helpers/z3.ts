import { type Context as ContextType, init } from 'z3-solver'

export * from 'z3-solver'

export type Z3Context<T extends string = string> = ContextType<T>

const z3 = async <T extends string>(name: T): Promise<Z3Context<T>> => {
  const { Context } = await init()

  // @ts-expect-error
  return new Context(name)
}

export default z3
