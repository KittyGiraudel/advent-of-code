import { type Context as ContextType, init } from 'z3-solver'
export * from 'z3-solver'

export type Z3Context<T extends string = string> = ContextType<T>

const z3 = async <T extends string>(name: T): Promise<Z3Context<T>> => {
  const { Context } = await init()

  // @ts-ignore: There is something off with the type emited by the
  // instantiation of the context so we ignore the error and type manually
  return new Context(name) as Z3Context<T>
}


export default z3