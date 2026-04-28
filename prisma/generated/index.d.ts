
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model WaterBody
 * 
 */
export type WaterBody = $Result.DefaultSelection<Prisma.$WaterBodyPayload>
/**
 * Model Passport
 * 
 */
export type Passport = $Result.DefaultSelection<Prisma.$PassportPayload>
/**
 * Model Measurement
 * 
 */
export type Measurement = $Result.DefaultSelection<Prisma.$MeasurementPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const UserRole: {
  ADMIN: 'ADMIN',
  CLIENT: 'CLIENT'
};

export type UserRole = (typeof UserRole)[keyof typeof UserRole]

}

export type UserRole = $Enums.UserRole

export const UserRole: typeof $Enums.UserRole

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.waterBody`: Exposes CRUD operations for the **WaterBody** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WaterBodies
    * const waterBodies = await prisma.waterBody.findMany()
    * ```
    */
  get waterBody(): Prisma.WaterBodyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.passport`: Exposes CRUD operations for the **Passport** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Passports
    * const passports = await prisma.passport.findMany()
    * ```
    */
  get passport(): Prisma.PassportDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.measurement`: Exposes CRUD operations for the **Measurement** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Measurements
    * const measurements = await prisma.measurement.findMany()
    * ```
    */
  get measurement(): Prisma.MeasurementDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.7.0
   * Query Engine version: 75cbdc1eb7150937890ad5465d861175c6624711
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    WaterBody: 'WaterBody',
    Passport: 'Passport',
    Measurement: 'Measurement'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "waterBody" | "passport" | "measurement"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      WaterBody: {
        payload: Prisma.$WaterBodyPayload<ExtArgs>
        fields: Prisma.WaterBodyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WaterBodyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WaterBodyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>
          }
          findFirst: {
            args: Prisma.WaterBodyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WaterBodyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>
          }
          findMany: {
            args: Prisma.WaterBodyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>[]
          }
          create: {
            args: Prisma.WaterBodyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>
          }
          createMany: {
            args: Prisma.WaterBodyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WaterBodyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>[]
          }
          delete: {
            args: Prisma.WaterBodyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>
          }
          update: {
            args: Prisma.WaterBodyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>
          }
          deleteMany: {
            args: Prisma.WaterBodyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WaterBodyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WaterBodyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>[]
          }
          upsert: {
            args: Prisma.WaterBodyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>
          }
          aggregate: {
            args: Prisma.WaterBodyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWaterBody>
          }
          groupBy: {
            args: Prisma.WaterBodyGroupByArgs<ExtArgs>
            result: $Utils.Optional<WaterBodyGroupByOutputType>[]
          }
          count: {
            args: Prisma.WaterBodyCountArgs<ExtArgs>
            result: $Utils.Optional<WaterBodyCountAggregateOutputType> | number
          }
        }
      }
      Passport: {
        payload: Prisma.$PassportPayload<ExtArgs>
        fields: Prisma.PassportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PassportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PassportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PassportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PassportPayload>
          }
          findFirst: {
            args: Prisma.PassportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PassportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PassportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PassportPayload>
          }
          findMany: {
            args: Prisma.PassportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PassportPayload>[]
          }
          create: {
            args: Prisma.PassportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PassportPayload>
          }
          createMany: {
            args: Prisma.PassportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PassportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PassportPayload>[]
          }
          delete: {
            args: Prisma.PassportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PassportPayload>
          }
          update: {
            args: Prisma.PassportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PassportPayload>
          }
          deleteMany: {
            args: Prisma.PassportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PassportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PassportUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PassportPayload>[]
          }
          upsert: {
            args: Prisma.PassportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PassportPayload>
          }
          aggregate: {
            args: Prisma.PassportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePassport>
          }
          groupBy: {
            args: Prisma.PassportGroupByArgs<ExtArgs>
            result: $Utils.Optional<PassportGroupByOutputType>[]
          }
          count: {
            args: Prisma.PassportCountArgs<ExtArgs>
            result: $Utils.Optional<PassportCountAggregateOutputType> | number
          }
        }
      }
      Measurement: {
        payload: Prisma.$MeasurementPayload<ExtArgs>
        fields: Prisma.MeasurementFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MeasurementFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MeasurementFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>
          }
          findFirst: {
            args: Prisma.MeasurementFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MeasurementFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>
          }
          findMany: {
            args: Prisma.MeasurementFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>[]
          }
          create: {
            args: Prisma.MeasurementCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>
          }
          createMany: {
            args: Prisma.MeasurementCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MeasurementCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>[]
          }
          delete: {
            args: Prisma.MeasurementDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>
          }
          update: {
            args: Prisma.MeasurementUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>
          }
          deleteMany: {
            args: Prisma.MeasurementDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MeasurementUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MeasurementUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>[]
          }
          upsert: {
            args: Prisma.MeasurementUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>
          }
          aggregate: {
            args: Prisma.MeasurementAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMeasurement>
          }
          groupBy: {
            args: Prisma.MeasurementGroupByArgs<ExtArgs>
            result: $Utils.Optional<MeasurementGroupByOutputType>[]
          }
          count: {
            args: Prisma.MeasurementCountArgs<ExtArgs>
            result: $Utils.Optional<MeasurementCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    waterBody?: WaterBodyOmit
    passport?: PassportOmit
    measurement?: MeasurementOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type WaterBodyCountOutputType
   */

  export type WaterBodyCountOutputType = {
    measurements: number
  }

  export type WaterBodyCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    measurements?: boolean | WaterBodyCountOutputTypeCountMeasurementsArgs
  }

  // Custom InputTypes
  /**
   * WaterBodyCountOutputType without action
   */
  export type WaterBodyCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyCountOutputType
     */
    select?: WaterBodyCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WaterBodyCountOutputType without action
   */
  export type WaterBodyCountOutputTypeCountMeasurementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MeasurementWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    login: string | null
    email: string | null
    avatarUrl: string | null
    password: string | null
    bio: string | null
    mime: string | null
    timestamp: Date | null
    role: $Enums.UserRole | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    login: string | null
    email: string | null
    avatarUrl: string | null
    password: string | null
    bio: string | null
    mime: string | null
    timestamp: Date | null
    role: $Enums.UserRole | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    login: number
    email: number
    avatarUrl: number
    password: number
    bio: number
    mime: number
    timestamp: number
    role: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    login?: true
    email?: true
    avatarUrl?: true
    password?: true
    bio?: true
    mime?: true
    timestamp?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    login?: true
    email?: true
    avatarUrl?: true
    password?: true
    bio?: true
    mime?: true
    timestamp?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    login?: true
    email?: true
    avatarUrl?: true
    password?: true
    bio?: true
    mime?: true
    timestamp?: true
    role?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    login: string
    email: string
    avatarUrl: string | null
    password: string
    bio: string | null
    mime: string | null
    timestamp: Date
    role: $Enums.UserRole
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    login?: boolean
    email?: boolean
    avatarUrl?: boolean
    password?: boolean
    bio?: boolean
    mime?: boolean
    timestamp?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    login?: boolean
    email?: boolean
    avatarUrl?: boolean
    password?: boolean
    bio?: boolean
    mime?: boolean
    timestamp?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    login?: boolean
    email?: boolean
    avatarUrl?: boolean
    password?: boolean
    bio?: boolean
    mime?: boolean
    timestamp?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    login?: boolean
    email?: boolean
    avatarUrl?: boolean
    password?: boolean
    bio?: boolean
    mime?: boolean
    timestamp?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "login" | "email" | "avatarUrl" | "password" | "bio" | "mime" | "timestamp" | "role" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      login: string
      email: string
      avatarUrl: string | null
      password: string
      bio: string | null
      mime: string | null
      timestamp: Date
      role: $Enums.UserRole
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly login: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly avatarUrl: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly bio: FieldRef<"User", 'String'>
    readonly mime: FieldRef<"User", 'String'>
    readonly timestamp: FieldRef<"User", 'DateTime'>
    readonly role: FieldRef<"User", 'UserRole'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
  }


  /**
   * Model WaterBody
   */

  export type AggregateWaterBody = {
    _count: WaterBodyCountAggregateOutputType | null
    _avg: WaterBodyAvgAggregateOutputType | null
    _sum: WaterBodySumAggregateOutputType | null
    _min: WaterBodyMinAggregateOutputType | null
    _max: WaterBodyMaxAggregateOutputType | null
  }

  export type WaterBodyAvgAggregateOutputType = {
    id: number | null
    longitude: number | null
    latitude: number | null
  }

  export type WaterBodySumAggregateOutputType = {
    id: number | null
    longitude: number | null
    latitude: number | null
  }

  export type WaterBodyMinAggregateOutputType = {
    id: number | null
    cadastralNumber: string | null
    locationDesc: string | null
    district: string | null
    name: string | null
    longitude: number | null
    latitude: number | null
    boundaries: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WaterBodyMaxAggregateOutputType = {
    id: number | null
    cadastralNumber: string | null
    locationDesc: string | null
    district: string | null
    name: string | null
    longitude: number | null
    latitude: number | null
    boundaries: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WaterBodyCountAggregateOutputType = {
    id: number
    cadastralNumber: number
    locationDesc: number
    district: number
    name: number
    longitude: number
    latitude: number
    boundaries: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WaterBodyAvgAggregateInputType = {
    id?: true
    longitude?: true
    latitude?: true
  }

  export type WaterBodySumAggregateInputType = {
    id?: true
    longitude?: true
    latitude?: true
  }

  export type WaterBodyMinAggregateInputType = {
    id?: true
    cadastralNumber?: true
    locationDesc?: true
    district?: true
    name?: true
    longitude?: true
    latitude?: true
    boundaries?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WaterBodyMaxAggregateInputType = {
    id?: true
    cadastralNumber?: true
    locationDesc?: true
    district?: true
    name?: true
    longitude?: true
    latitude?: true
    boundaries?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WaterBodyCountAggregateInputType = {
    id?: true
    cadastralNumber?: true
    locationDesc?: true
    district?: true
    name?: true
    longitude?: true
    latitude?: true
    boundaries?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WaterBodyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WaterBody to aggregate.
     */
    where?: WaterBodyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterBodies to fetch.
     */
    orderBy?: WaterBodyOrderByWithRelationInput | WaterBodyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WaterBodyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterBodies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterBodies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WaterBodies
    **/
    _count?: true | WaterBodyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WaterBodyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WaterBodySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WaterBodyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WaterBodyMaxAggregateInputType
  }

  export type GetWaterBodyAggregateType<T extends WaterBodyAggregateArgs> = {
        [P in keyof T & keyof AggregateWaterBody]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWaterBody[P]>
      : GetScalarType<T[P], AggregateWaterBody[P]>
  }




  export type WaterBodyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaterBodyWhereInput
    orderBy?: WaterBodyOrderByWithAggregationInput | WaterBodyOrderByWithAggregationInput[]
    by: WaterBodyScalarFieldEnum[] | WaterBodyScalarFieldEnum
    having?: WaterBodyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WaterBodyCountAggregateInputType | true
    _avg?: WaterBodyAvgAggregateInputType
    _sum?: WaterBodySumAggregateInputType
    _min?: WaterBodyMinAggregateInputType
    _max?: WaterBodyMaxAggregateInputType
  }

  export type WaterBodyGroupByOutputType = {
    id: number
    cadastralNumber: string | null
    locationDesc: string | null
    district: string | null
    name: string
    longitude: number | null
    latitude: number | null
    boundaries: string | null
    createdAt: Date
    updatedAt: Date
    _count: WaterBodyCountAggregateOutputType | null
    _avg: WaterBodyAvgAggregateOutputType | null
    _sum: WaterBodySumAggregateOutputType | null
    _min: WaterBodyMinAggregateOutputType | null
    _max: WaterBodyMaxAggregateOutputType | null
  }

  type GetWaterBodyGroupByPayload<T extends WaterBodyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WaterBodyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WaterBodyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WaterBodyGroupByOutputType[P]>
            : GetScalarType<T[P], WaterBodyGroupByOutputType[P]>
        }
      >
    >


  export type WaterBodySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cadastralNumber?: boolean
    locationDesc?: boolean
    district?: boolean
    name?: boolean
    longitude?: boolean
    latitude?: boolean
    boundaries?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    passport?: boolean | WaterBody$passportArgs<ExtArgs>
    measurements?: boolean | WaterBody$measurementsArgs<ExtArgs>
    _count?: boolean | WaterBodyCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["waterBody"]>

  export type WaterBodySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cadastralNumber?: boolean
    locationDesc?: boolean
    district?: boolean
    name?: boolean
    longitude?: boolean
    latitude?: boolean
    boundaries?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["waterBody"]>

  export type WaterBodySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cadastralNumber?: boolean
    locationDesc?: boolean
    district?: boolean
    name?: boolean
    longitude?: boolean
    latitude?: boolean
    boundaries?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["waterBody"]>

  export type WaterBodySelectScalar = {
    id?: boolean
    cadastralNumber?: boolean
    locationDesc?: boolean
    district?: boolean
    name?: boolean
    longitude?: boolean
    latitude?: boolean
    boundaries?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WaterBodyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "cadastralNumber" | "locationDesc" | "district" | "name" | "longitude" | "latitude" | "boundaries" | "createdAt" | "updatedAt", ExtArgs["result"]["waterBody"]>
  export type WaterBodyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    passport?: boolean | WaterBody$passportArgs<ExtArgs>
    measurements?: boolean | WaterBody$measurementsArgs<ExtArgs>
    _count?: boolean | WaterBodyCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type WaterBodyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type WaterBodyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $WaterBodyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WaterBody"
    objects: {
      passport: Prisma.$PassportPayload<ExtArgs> | null
      measurements: Prisma.$MeasurementPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      cadastralNumber: string | null
      locationDesc: string | null
      district: string | null
      name: string
      longitude: number | null
      latitude: number | null
      boundaries: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["waterBody"]>
    composites: {}
  }

  type WaterBodyGetPayload<S extends boolean | null | undefined | WaterBodyDefaultArgs> = $Result.GetResult<Prisma.$WaterBodyPayload, S>

  type WaterBodyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WaterBodyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WaterBodyCountAggregateInputType | true
    }

  export interface WaterBodyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WaterBody'], meta: { name: 'WaterBody' } }
    /**
     * Find zero or one WaterBody that matches the filter.
     * @param {WaterBodyFindUniqueArgs} args - Arguments to find a WaterBody
     * @example
     * // Get one WaterBody
     * const waterBody = await prisma.waterBody.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WaterBodyFindUniqueArgs>(args: SelectSubset<T, WaterBodyFindUniqueArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WaterBody that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WaterBodyFindUniqueOrThrowArgs} args - Arguments to find a WaterBody
     * @example
     * // Get one WaterBody
     * const waterBody = await prisma.waterBody.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WaterBodyFindUniqueOrThrowArgs>(args: SelectSubset<T, WaterBodyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WaterBody that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyFindFirstArgs} args - Arguments to find a WaterBody
     * @example
     * // Get one WaterBody
     * const waterBody = await prisma.waterBody.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WaterBodyFindFirstArgs>(args?: SelectSubset<T, WaterBodyFindFirstArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WaterBody that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyFindFirstOrThrowArgs} args - Arguments to find a WaterBody
     * @example
     * // Get one WaterBody
     * const waterBody = await prisma.waterBody.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WaterBodyFindFirstOrThrowArgs>(args?: SelectSubset<T, WaterBodyFindFirstOrThrowArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WaterBodies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WaterBodies
     * const waterBodies = await prisma.waterBody.findMany()
     * 
     * // Get first 10 WaterBodies
     * const waterBodies = await prisma.waterBody.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const waterBodyWithIdOnly = await prisma.waterBody.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WaterBodyFindManyArgs>(args?: SelectSubset<T, WaterBodyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WaterBody.
     * @param {WaterBodyCreateArgs} args - Arguments to create a WaterBody.
     * @example
     * // Create one WaterBody
     * const WaterBody = await prisma.waterBody.create({
     *   data: {
     *     // ... data to create a WaterBody
     *   }
     * })
     * 
     */
    create<T extends WaterBodyCreateArgs>(args: SelectSubset<T, WaterBodyCreateArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WaterBodies.
     * @param {WaterBodyCreateManyArgs} args - Arguments to create many WaterBodies.
     * @example
     * // Create many WaterBodies
     * const waterBody = await prisma.waterBody.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WaterBodyCreateManyArgs>(args?: SelectSubset<T, WaterBodyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WaterBodies and returns the data saved in the database.
     * @param {WaterBodyCreateManyAndReturnArgs} args - Arguments to create many WaterBodies.
     * @example
     * // Create many WaterBodies
     * const waterBody = await prisma.waterBody.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WaterBodies and only return the `id`
     * const waterBodyWithIdOnly = await prisma.waterBody.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WaterBodyCreateManyAndReturnArgs>(args?: SelectSubset<T, WaterBodyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WaterBody.
     * @param {WaterBodyDeleteArgs} args - Arguments to delete one WaterBody.
     * @example
     * // Delete one WaterBody
     * const WaterBody = await prisma.waterBody.delete({
     *   where: {
     *     // ... filter to delete one WaterBody
     *   }
     * })
     * 
     */
    delete<T extends WaterBodyDeleteArgs>(args: SelectSubset<T, WaterBodyDeleteArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WaterBody.
     * @param {WaterBodyUpdateArgs} args - Arguments to update one WaterBody.
     * @example
     * // Update one WaterBody
     * const waterBody = await prisma.waterBody.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WaterBodyUpdateArgs>(args: SelectSubset<T, WaterBodyUpdateArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WaterBodies.
     * @param {WaterBodyDeleteManyArgs} args - Arguments to filter WaterBodies to delete.
     * @example
     * // Delete a few WaterBodies
     * const { count } = await prisma.waterBody.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WaterBodyDeleteManyArgs>(args?: SelectSubset<T, WaterBodyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WaterBodies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WaterBodies
     * const waterBody = await prisma.waterBody.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WaterBodyUpdateManyArgs>(args: SelectSubset<T, WaterBodyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WaterBodies and returns the data updated in the database.
     * @param {WaterBodyUpdateManyAndReturnArgs} args - Arguments to update many WaterBodies.
     * @example
     * // Update many WaterBodies
     * const waterBody = await prisma.waterBody.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WaterBodies and only return the `id`
     * const waterBodyWithIdOnly = await prisma.waterBody.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WaterBodyUpdateManyAndReturnArgs>(args: SelectSubset<T, WaterBodyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WaterBody.
     * @param {WaterBodyUpsertArgs} args - Arguments to update or create a WaterBody.
     * @example
     * // Update or create a WaterBody
     * const waterBody = await prisma.waterBody.upsert({
     *   create: {
     *     // ... data to create a WaterBody
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WaterBody we want to update
     *   }
     * })
     */
    upsert<T extends WaterBodyUpsertArgs>(args: SelectSubset<T, WaterBodyUpsertArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WaterBodies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyCountArgs} args - Arguments to filter WaterBodies to count.
     * @example
     * // Count the number of WaterBodies
     * const count = await prisma.waterBody.count({
     *   where: {
     *     // ... the filter for the WaterBodies we want to count
     *   }
     * })
    **/
    count<T extends WaterBodyCountArgs>(
      args?: Subset<T, WaterBodyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WaterBodyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WaterBody.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WaterBodyAggregateArgs>(args: Subset<T, WaterBodyAggregateArgs>): Prisma.PrismaPromise<GetWaterBodyAggregateType<T>>

    /**
     * Group by WaterBody.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WaterBodyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WaterBodyGroupByArgs['orderBy'] }
        : { orderBy?: WaterBodyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WaterBodyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWaterBodyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WaterBody model
   */
  readonly fields: WaterBodyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WaterBody.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WaterBodyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    passport<T extends WaterBody$passportArgs<ExtArgs> = {}>(args?: Subset<T, WaterBody$passportArgs<ExtArgs>>): Prisma__PassportClient<$Result.GetResult<Prisma.$PassportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    measurements<T extends WaterBody$measurementsArgs<ExtArgs> = {}>(args?: Subset<T, WaterBody$measurementsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WaterBody model
   */
  interface WaterBodyFieldRefs {
    readonly id: FieldRef<"WaterBody", 'Int'>
    readonly cadastralNumber: FieldRef<"WaterBody", 'String'>
    readonly locationDesc: FieldRef<"WaterBody", 'String'>
    readonly district: FieldRef<"WaterBody", 'String'>
    readonly name: FieldRef<"WaterBody", 'String'>
    readonly longitude: FieldRef<"WaterBody", 'Float'>
    readonly latitude: FieldRef<"WaterBody", 'Float'>
    readonly boundaries: FieldRef<"WaterBody", 'String'>
    readonly createdAt: FieldRef<"WaterBody", 'DateTime'>
    readonly updatedAt: FieldRef<"WaterBody", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WaterBody findUnique
   */
  export type WaterBodyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * Filter, which WaterBody to fetch.
     */
    where: WaterBodyWhereUniqueInput
  }

  /**
   * WaterBody findUniqueOrThrow
   */
  export type WaterBodyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * Filter, which WaterBody to fetch.
     */
    where: WaterBodyWhereUniqueInput
  }

  /**
   * WaterBody findFirst
   */
  export type WaterBodyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * Filter, which WaterBody to fetch.
     */
    where?: WaterBodyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterBodies to fetch.
     */
    orderBy?: WaterBodyOrderByWithRelationInput | WaterBodyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WaterBodies.
     */
    cursor?: WaterBodyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterBodies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterBodies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaterBodies.
     */
    distinct?: WaterBodyScalarFieldEnum | WaterBodyScalarFieldEnum[]
  }

  /**
   * WaterBody findFirstOrThrow
   */
  export type WaterBodyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * Filter, which WaterBody to fetch.
     */
    where?: WaterBodyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterBodies to fetch.
     */
    orderBy?: WaterBodyOrderByWithRelationInput | WaterBodyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WaterBodies.
     */
    cursor?: WaterBodyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterBodies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterBodies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaterBodies.
     */
    distinct?: WaterBodyScalarFieldEnum | WaterBodyScalarFieldEnum[]
  }

  /**
   * WaterBody findMany
   */
  export type WaterBodyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * Filter, which WaterBodies to fetch.
     */
    where?: WaterBodyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterBodies to fetch.
     */
    orderBy?: WaterBodyOrderByWithRelationInput | WaterBodyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WaterBodies.
     */
    cursor?: WaterBodyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterBodies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterBodies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaterBodies.
     */
    distinct?: WaterBodyScalarFieldEnum | WaterBodyScalarFieldEnum[]
  }

  /**
   * WaterBody create
   */
  export type WaterBodyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * The data needed to create a WaterBody.
     */
    data: XOR<WaterBodyCreateInput, WaterBodyUncheckedCreateInput>
  }

  /**
   * WaterBody createMany
   */
  export type WaterBodyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WaterBodies.
     */
    data: WaterBodyCreateManyInput | WaterBodyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WaterBody createManyAndReturn
   */
  export type WaterBodyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * The data used to create many WaterBodies.
     */
    data: WaterBodyCreateManyInput | WaterBodyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WaterBody update
   */
  export type WaterBodyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * The data needed to update a WaterBody.
     */
    data: XOR<WaterBodyUpdateInput, WaterBodyUncheckedUpdateInput>
    /**
     * Choose, which WaterBody to update.
     */
    where: WaterBodyWhereUniqueInput
  }

  /**
   * WaterBody updateMany
   */
  export type WaterBodyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WaterBodies.
     */
    data: XOR<WaterBodyUpdateManyMutationInput, WaterBodyUncheckedUpdateManyInput>
    /**
     * Filter which WaterBodies to update
     */
    where?: WaterBodyWhereInput
    /**
     * Limit how many WaterBodies to update.
     */
    limit?: number
  }

  /**
   * WaterBody updateManyAndReturn
   */
  export type WaterBodyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * The data used to update WaterBodies.
     */
    data: XOR<WaterBodyUpdateManyMutationInput, WaterBodyUncheckedUpdateManyInput>
    /**
     * Filter which WaterBodies to update
     */
    where?: WaterBodyWhereInput
    /**
     * Limit how many WaterBodies to update.
     */
    limit?: number
  }

  /**
   * WaterBody upsert
   */
  export type WaterBodyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * The filter to search for the WaterBody to update in case it exists.
     */
    where: WaterBodyWhereUniqueInput
    /**
     * In case the WaterBody found by the `where` argument doesn't exist, create a new WaterBody with this data.
     */
    create: XOR<WaterBodyCreateInput, WaterBodyUncheckedCreateInput>
    /**
     * In case the WaterBody was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WaterBodyUpdateInput, WaterBodyUncheckedUpdateInput>
  }

  /**
   * WaterBody delete
   */
  export type WaterBodyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * Filter which WaterBody to delete.
     */
    where: WaterBodyWhereUniqueInput
  }

  /**
   * WaterBody deleteMany
   */
  export type WaterBodyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WaterBodies to delete
     */
    where?: WaterBodyWhereInput
    /**
     * Limit how many WaterBodies to delete.
     */
    limit?: number
  }

  /**
   * WaterBody.passport
   */
  export type WaterBody$passportArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Passport
     */
    select?: PassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Passport
     */
    omit?: PassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PassportInclude<ExtArgs> | null
    where?: PassportWhereInput
  }

  /**
   * WaterBody.measurements
   */
  export type WaterBody$measurementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    where?: MeasurementWhereInput
    orderBy?: MeasurementOrderByWithRelationInput | MeasurementOrderByWithRelationInput[]
    cursor?: MeasurementWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MeasurementScalarFieldEnum | MeasurementScalarFieldEnum[]
  }

  /**
   * WaterBody without action
   */
  export type WaterBodyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
  }


  /**
   * Model Passport
   */

  export type AggregatePassport = {
    _count: PassportCountAggregateOutputType | null
    _avg: PassportAvgAggregateOutputType | null
    _sum: PassportSumAggregateOutputType | null
    _min: PassportMinAggregateOutputType | null
    _max: PassportMaxAggregateOutputType | null
  }

  export type PassportAvgAggregateOutputType = {
    id: number | null
    fishProductivity: number | null
    volumeMinM3: number | null
    avgDepthM: number | null
    maxDepthM: number | null
    currentDepthM: number | null
    catchmentAreaSqKm: number | null
    coastlineDevelopment: number | null
    coastlineLengthKm: number | null
    maxWidthKm: number | null
    lengthKm: number | null
    altitudeM: number | null
    overgrowthAreaHa: number | null
    areaHa: number | null
    waterBodyId: number | null
  }

  export type PassportSumAggregateOutputType = {
    id: number | null
    fishProductivity: number | null
    volumeMinM3: number | null
    avgDepthM: number | null
    maxDepthM: number | null
    currentDepthM: number | null
    catchmentAreaSqKm: number | null
    coastlineDevelopment: number | null
    coastlineLengthKm: number | null
    maxWidthKm: number | null
    lengthKm: number | null
    altitudeM: number | null
    overgrowthAreaHa: number | null
    areaHa: number | null
    waterBodyId: number | null
  }

  export type PassportMinAggregateOutputType = {
    id: number | null
    invertebrates: string | null
    mammals: string | null
    ichthyofauna: string | null
    waterProtectionStrip: string | null
    waterProtectionZone: string | null
    economicDesc: string | null
    fisheryType: string | null
    fishProductivity: number | null
    volumeMinM3: number | null
    avgDepthM: number | null
    maxDepthM: number | null
    currentDepthM: number | null
    catchmentAreaSqKm: number | null
    coastlineDevelopment: number | null
    coastlineLengthKm: number | null
    maxWidthKm: number | null
    lengthKm: number | null
    altitudeM: number | null
    overgrowthAreaHa: number | null
    areaHa: number | null
    waterBodyId: number | null
  }

  export type PassportMaxAggregateOutputType = {
    id: number | null
    invertebrates: string | null
    mammals: string | null
    ichthyofauna: string | null
    waterProtectionStrip: string | null
    waterProtectionZone: string | null
    economicDesc: string | null
    fisheryType: string | null
    fishProductivity: number | null
    volumeMinM3: number | null
    avgDepthM: number | null
    maxDepthM: number | null
    currentDepthM: number | null
    catchmentAreaSqKm: number | null
    coastlineDevelopment: number | null
    coastlineLengthKm: number | null
    maxWidthKm: number | null
    lengthKm: number | null
    altitudeM: number | null
    overgrowthAreaHa: number | null
    areaHa: number | null
    waterBodyId: number | null
  }

  export type PassportCountAggregateOutputType = {
    id: number
    invertebrates: number
    mammals: number
    ichthyofauna: number
    waterProtectionStrip: number
    waterProtectionZone: number
    economicDesc: number
    fisheryType: number
    fishProductivity: number
    volumeMinM3: number
    avgDepthM: number
    maxDepthM: number
    currentDepthM: number
    catchmentAreaSqKm: number
    coastlineDevelopment: number
    coastlineLengthKm: number
    maxWidthKm: number
    lengthKm: number
    altitudeM: number
    overgrowthAreaHa: number
    areaHa: number
    waterBodyId: number
    _all: number
  }


  export type PassportAvgAggregateInputType = {
    id?: true
    fishProductivity?: true
    volumeMinM3?: true
    avgDepthM?: true
    maxDepthM?: true
    currentDepthM?: true
    catchmentAreaSqKm?: true
    coastlineDevelopment?: true
    coastlineLengthKm?: true
    maxWidthKm?: true
    lengthKm?: true
    altitudeM?: true
    overgrowthAreaHa?: true
    areaHa?: true
    waterBodyId?: true
  }

  export type PassportSumAggregateInputType = {
    id?: true
    fishProductivity?: true
    volumeMinM3?: true
    avgDepthM?: true
    maxDepthM?: true
    currentDepthM?: true
    catchmentAreaSqKm?: true
    coastlineDevelopment?: true
    coastlineLengthKm?: true
    maxWidthKm?: true
    lengthKm?: true
    altitudeM?: true
    overgrowthAreaHa?: true
    areaHa?: true
    waterBodyId?: true
  }

  export type PassportMinAggregateInputType = {
    id?: true
    invertebrates?: true
    mammals?: true
    ichthyofauna?: true
    waterProtectionStrip?: true
    waterProtectionZone?: true
    economicDesc?: true
    fisheryType?: true
    fishProductivity?: true
    volumeMinM3?: true
    avgDepthM?: true
    maxDepthM?: true
    currentDepthM?: true
    catchmentAreaSqKm?: true
    coastlineDevelopment?: true
    coastlineLengthKm?: true
    maxWidthKm?: true
    lengthKm?: true
    altitudeM?: true
    overgrowthAreaHa?: true
    areaHa?: true
    waterBodyId?: true
  }

  export type PassportMaxAggregateInputType = {
    id?: true
    invertebrates?: true
    mammals?: true
    ichthyofauna?: true
    waterProtectionStrip?: true
    waterProtectionZone?: true
    economicDesc?: true
    fisheryType?: true
    fishProductivity?: true
    volumeMinM3?: true
    avgDepthM?: true
    maxDepthM?: true
    currentDepthM?: true
    catchmentAreaSqKm?: true
    coastlineDevelopment?: true
    coastlineLengthKm?: true
    maxWidthKm?: true
    lengthKm?: true
    altitudeM?: true
    overgrowthAreaHa?: true
    areaHa?: true
    waterBodyId?: true
  }

  export type PassportCountAggregateInputType = {
    id?: true
    invertebrates?: true
    mammals?: true
    ichthyofauna?: true
    waterProtectionStrip?: true
    waterProtectionZone?: true
    economicDesc?: true
    fisheryType?: true
    fishProductivity?: true
    volumeMinM3?: true
    avgDepthM?: true
    maxDepthM?: true
    currentDepthM?: true
    catchmentAreaSqKm?: true
    coastlineDevelopment?: true
    coastlineLengthKm?: true
    maxWidthKm?: true
    lengthKm?: true
    altitudeM?: true
    overgrowthAreaHa?: true
    areaHa?: true
    waterBodyId?: true
    _all?: true
  }

  export type PassportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Passport to aggregate.
     */
    where?: PassportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Passports to fetch.
     */
    orderBy?: PassportOrderByWithRelationInput | PassportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PassportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Passports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Passports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Passports
    **/
    _count?: true | PassportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PassportAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PassportSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PassportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PassportMaxAggregateInputType
  }

  export type GetPassportAggregateType<T extends PassportAggregateArgs> = {
        [P in keyof T & keyof AggregatePassport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePassport[P]>
      : GetScalarType<T[P], AggregatePassport[P]>
  }




  export type PassportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PassportWhereInput
    orderBy?: PassportOrderByWithAggregationInput | PassportOrderByWithAggregationInput[]
    by: PassportScalarFieldEnum[] | PassportScalarFieldEnum
    having?: PassportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PassportCountAggregateInputType | true
    _avg?: PassportAvgAggregateInputType
    _sum?: PassportSumAggregateInputType
    _min?: PassportMinAggregateInputType
    _max?: PassportMaxAggregateInputType
  }

  export type PassportGroupByOutputType = {
    id: number
    invertebrates: string | null
    mammals: string | null
    ichthyofauna: string | null
    waterProtectionStrip: string | null
    waterProtectionZone: string | null
    economicDesc: string | null
    fisheryType: string | null
    fishProductivity: number | null
    volumeMinM3: number | null
    avgDepthM: number | null
    maxDepthM: number | null
    currentDepthM: number | null
    catchmentAreaSqKm: number | null
    coastlineDevelopment: number | null
    coastlineLengthKm: number | null
    maxWidthKm: number | null
    lengthKm: number | null
    altitudeM: number | null
    overgrowthAreaHa: number | null
    areaHa: number | null
    waterBodyId: number
    _count: PassportCountAggregateOutputType | null
    _avg: PassportAvgAggregateOutputType | null
    _sum: PassportSumAggregateOutputType | null
    _min: PassportMinAggregateOutputType | null
    _max: PassportMaxAggregateOutputType | null
  }

  type GetPassportGroupByPayload<T extends PassportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PassportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PassportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PassportGroupByOutputType[P]>
            : GetScalarType<T[P], PassportGroupByOutputType[P]>
        }
      >
    >


  export type PassportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invertebrates?: boolean
    mammals?: boolean
    ichthyofauna?: boolean
    waterProtectionStrip?: boolean
    waterProtectionZone?: boolean
    economicDesc?: boolean
    fisheryType?: boolean
    fishProductivity?: boolean
    volumeMinM3?: boolean
    avgDepthM?: boolean
    maxDepthM?: boolean
    currentDepthM?: boolean
    catchmentAreaSqKm?: boolean
    coastlineDevelopment?: boolean
    coastlineLengthKm?: boolean
    maxWidthKm?: boolean
    lengthKm?: boolean
    altitudeM?: boolean
    overgrowthAreaHa?: boolean
    areaHa?: boolean
    waterBodyId?: boolean
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["passport"]>

  export type PassportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invertebrates?: boolean
    mammals?: boolean
    ichthyofauna?: boolean
    waterProtectionStrip?: boolean
    waterProtectionZone?: boolean
    economicDesc?: boolean
    fisheryType?: boolean
    fishProductivity?: boolean
    volumeMinM3?: boolean
    avgDepthM?: boolean
    maxDepthM?: boolean
    currentDepthM?: boolean
    catchmentAreaSqKm?: boolean
    coastlineDevelopment?: boolean
    coastlineLengthKm?: boolean
    maxWidthKm?: boolean
    lengthKm?: boolean
    altitudeM?: boolean
    overgrowthAreaHa?: boolean
    areaHa?: boolean
    waterBodyId?: boolean
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["passport"]>

  export type PassportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    invertebrates?: boolean
    mammals?: boolean
    ichthyofauna?: boolean
    waterProtectionStrip?: boolean
    waterProtectionZone?: boolean
    economicDesc?: boolean
    fisheryType?: boolean
    fishProductivity?: boolean
    volumeMinM3?: boolean
    avgDepthM?: boolean
    maxDepthM?: boolean
    currentDepthM?: boolean
    catchmentAreaSqKm?: boolean
    coastlineDevelopment?: boolean
    coastlineLengthKm?: boolean
    maxWidthKm?: boolean
    lengthKm?: boolean
    altitudeM?: boolean
    overgrowthAreaHa?: boolean
    areaHa?: boolean
    waterBodyId?: boolean
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["passport"]>

  export type PassportSelectScalar = {
    id?: boolean
    invertebrates?: boolean
    mammals?: boolean
    ichthyofauna?: boolean
    waterProtectionStrip?: boolean
    waterProtectionZone?: boolean
    economicDesc?: boolean
    fisheryType?: boolean
    fishProductivity?: boolean
    volumeMinM3?: boolean
    avgDepthM?: boolean
    maxDepthM?: boolean
    currentDepthM?: boolean
    catchmentAreaSqKm?: boolean
    coastlineDevelopment?: boolean
    coastlineLengthKm?: boolean
    maxWidthKm?: boolean
    lengthKm?: boolean
    altitudeM?: boolean
    overgrowthAreaHa?: boolean
    areaHa?: boolean
    waterBodyId?: boolean
  }

  export type PassportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "invertebrates" | "mammals" | "ichthyofauna" | "waterProtectionStrip" | "waterProtectionZone" | "economicDesc" | "fisheryType" | "fishProductivity" | "volumeMinM3" | "avgDepthM" | "maxDepthM" | "currentDepthM" | "catchmentAreaSqKm" | "coastlineDevelopment" | "coastlineLengthKm" | "maxWidthKm" | "lengthKm" | "altitudeM" | "overgrowthAreaHa" | "areaHa" | "waterBodyId", ExtArgs["result"]["passport"]>
  export type PassportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }
  export type PassportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }
  export type PassportIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }

  export type $PassportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Passport"
    objects: {
      waterBody: Prisma.$WaterBodyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      invertebrates: string | null
      mammals: string | null
      ichthyofauna: string | null
      waterProtectionStrip: string | null
      waterProtectionZone: string | null
      economicDesc: string | null
      fisheryType: string | null
      fishProductivity: number | null
      volumeMinM3: number | null
      avgDepthM: number | null
      maxDepthM: number | null
      currentDepthM: number | null
      catchmentAreaSqKm: number | null
      coastlineDevelopment: number | null
      coastlineLengthKm: number | null
      maxWidthKm: number | null
      lengthKm: number | null
      altitudeM: number | null
      overgrowthAreaHa: number | null
      areaHa: number | null
      waterBodyId: number
    }, ExtArgs["result"]["passport"]>
    composites: {}
  }

  type PassportGetPayload<S extends boolean | null | undefined | PassportDefaultArgs> = $Result.GetResult<Prisma.$PassportPayload, S>

  type PassportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PassportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PassportCountAggregateInputType | true
    }

  export interface PassportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Passport'], meta: { name: 'Passport' } }
    /**
     * Find zero or one Passport that matches the filter.
     * @param {PassportFindUniqueArgs} args - Arguments to find a Passport
     * @example
     * // Get one Passport
     * const passport = await prisma.passport.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PassportFindUniqueArgs>(args: SelectSubset<T, PassportFindUniqueArgs<ExtArgs>>): Prisma__PassportClient<$Result.GetResult<Prisma.$PassportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Passport that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PassportFindUniqueOrThrowArgs} args - Arguments to find a Passport
     * @example
     * // Get one Passport
     * const passport = await prisma.passport.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PassportFindUniqueOrThrowArgs>(args: SelectSubset<T, PassportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PassportClient<$Result.GetResult<Prisma.$PassportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Passport that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PassportFindFirstArgs} args - Arguments to find a Passport
     * @example
     * // Get one Passport
     * const passport = await prisma.passport.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PassportFindFirstArgs>(args?: SelectSubset<T, PassportFindFirstArgs<ExtArgs>>): Prisma__PassportClient<$Result.GetResult<Prisma.$PassportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Passport that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PassportFindFirstOrThrowArgs} args - Arguments to find a Passport
     * @example
     * // Get one Passport
     * const passport = await prisma.passport.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PassportFindFirstOrThrowArgs>(args?: SelectSubset<T, PassportFindFirstOrThrowArgs<ExtArgs>>): Prisma__PassportClient<$Result.GetResult<Prisma.$PassportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Passports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PassportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Passports
     * const passports = await prisma.passport.findMany()
     * 
     * // Get first 10 Passports
     * const passports = await prisma.passport.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const passportWithIdOnly = await prisma.passport.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PassportFindManyArgs>(args?: SelectSubset<T, PassportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PassportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Passport.
     * @param {PassportCreateArgs} args - Arguments to create a Passport.
     * @example
     * // Create one Passport
     * const Passport = await prisma.passport.create({
     *   data: {
     *     // ... data to create a Passport
     *   }
     * })
     * 
     */
    create<T extends PassportCreateArgs>(args: SelectSubset<T, PassportCreateArgs<ExtArgs>>): Prisma__PassportClient<$Result.GetResult<Prisma.$PassportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Passports.
     * @param {PassportCreateManyArgs} args - Arguments to create many Passports.
     * @example
     * // Create many Passports
     * const passport = await prisma.passport.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PassportCreateManyArgs>(args?: SelectSubset<T, PassportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Passports and returns the data saved in the database.
     * @param {PassportCreateManyAndReturnArgs} args - Arguments to create many Passports.
     * @example
     * // Create many Passports
     * const passport = await prisma.passport.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Passports and only return the `id`
     * const passportWithIdOnly = await prisma.passport.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PassportCreateManyAndReturnArgs>(args?: SelectSubset<T, PassportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PassportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Passport.
     * @param {PassportDeleteArgs} args - Arguments to delete one Passport.
     * @example
     * // Delete one Passport
     * const Passport = await prisma.passport.delete({
     *   where: {
     *     // ... filter to delete one Passport
     *   }
     * })
     * 
     */
    delete<T extends PassportDeleteArgs>(args: SelectSubset<T, PassportDeleteArgs<ExtArgs>>): Prisma__PassportClient<$Result.GetResult<Prisma.$PassportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Passport.
     * @param {PassportUpdateArgs} args - Arguments to update one Passport.
     * @example
     * // Update one Passport
     * const passport = await prisma.passport.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PassportUpdateArgs>(args: SelectSubset<T, PassportUpdateArgs<ExtArgs>>): Prisma__PassportClient<$Result.GetResult<Prisma.$PassportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Passports.
     * @param {PassportDeleteManyArgs} args - Arguments to filter Passports to delete.
     * @example
     * // Delete a few Passports
     * const { count } = await prisma.passport.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PassportDeleteManyArgs>(args?: SelectSubset<T, PassportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Passports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PassportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Passports
     * const passport = await prisma.passport.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PassportUpdateManyArgs>(args: SelectSubset<T, PassportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Passports and returns the data updated in the database.
     * @param {PassportUpdateManyAndReturnArgs} args - Arguments to update many Passports.
     * @example
     * // Update many Passports
     * const passport = await prisma.passport.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Passports and only return the `id`
     * const passportWithIdOnly = await prisma.passport.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PassportUpdateManyAndReturnArgs>(args: SelectSubset<T, PassportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PassportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Passport.
     * @param {PassportUpsertArgs} args - Arguments to update or create a Passport.
     * @example
     * // Update or create a Passport
     * const passport = await prisma.passport.upsert({
     *   create: {
     *     // ... data to create a Passport
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Passport we want to update
     *   }
     * })
     */
    upsert<T extends PassportUpsertArgs>(args: SelectSubset<T, PassportUpsertArgs<ExtArgs>>): Prisma__PassportClient<$Result.GetResult<Prisma.$PassportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Passports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PassportCountArgs} args - Arguments to filter Passports to count.
     * @example
     * // Count the number of Passports
     * const count = await prisma.passport.count({
     *   where: {
     *     // ... the filter for the Passports we want to count
     *   }
     * })
    **/
    count<T extends PassportCountArgs>(
      args?: Subset<T, PassportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PassportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Passport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PassportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PassportAggregateArgs>(args: Subset<T, PassportAggregateArgs>): Prisma.PrismaPromise<GetPassportAggregateType<T>>

    /**
     * Group by Passport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PassportGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PassportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PassportGroupByArgs['orderBy'] }
        : { orderBy?: PassportGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PassportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPassportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Passport model
   */
  readonly fields: PassportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Passport.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PassportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    waterBody<T extends WaterBodyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WaterBodyDefaultArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Passport model
   */
  interface PassportFieldRefs {
    readonly id: FieldRef<"Passport", 'Int'>
    readonly invertebrates: FieldRef<"Passport", 'String'>
    readonly mammals: FieldRef<"Passport", 'String'>
    readonly ichthyofauna: FieldRef<"Passport", 'String'>
    readonly waterProtectionStrip: FieldRef<"Passport", 'String'>
    readonly waterProtectionZone: FieldRef<"Passport", 'String'>
    readonly economicDesc: FieldRef<"Passport", 'String'>
    readonly fisheryType: FieldRef<"Passport", 'String'>
    readonly fishProductivity: FieldRef<"Passport", 'Float'>
    readonly volumeMinM3: FieldRef<"Passport", 'Float'>
    readonly avgDepthM: FieldRef<"Passport", 'Float'>
    readonly maxDepthM: FieldRef<"Passport", 'Float'>
    readonly currentDepthM: FieldRef<"Passport", 'Float'>
    readonly catchmentAreaSqKm: FieldRef<"Passport", 'Float'>
    readonly coastlineDevelopment: FieldRef<"Passport", 'Float'>
    readonly coastlineLengthKm: FieldRef<"Passport", 'Float'>
    readonly maxWidthKm: FieldRef<"Passport", 'Float'>
    readonly lengthKm: FieldRef<"Passport", 'Float'>
    readonly altitudeM: FieldRef<"Passport", 'Float'>
    readonly overgrowthAreaHa: FieldRef<"Passport", 'Float'>
    readonly areaHa: FieldRef<"Passport", 'Float'>
    readonly waterBodyId: FieldRef<"Passport", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Passport findUnique
   */
  export type PassportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Passport
     */
    select?: PassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Passport
     */
    omit?: PassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PassportInclude<ExtArgs> | null
    /**
     * Filter, which Passport to fetch.
     */
    where: PassportWhereUniqueInput
  }

  /**
   * Passport findUniqueOrThrow
   */
  export type PassportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Passport
     */
    select?: PassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Passport
     */
    omit?: PassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PassportInclude<ExtArgs> | null
    /**
     * Filter, which Passport to fetch.
     */
    where: PassportWhereUniqueInput
  }

  /**
   * Passport findFirst
   */
  export type PassportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Passport
     */
    select?: PassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Passport
     */
    omit?: PassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PassportInclude<ExtArgs> | null
    /**
     * Filter, which Passport to fetch.
     */
    where?: PassportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Passports to fetch.
     */
    orderBy?: PassportOrderByWithRelationInput | PassportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Passports.
     */
    cursor?: PassportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Passports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Passports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Passports.
     */
    distinct?: PassportScalarFieldEnum | PassportScalarFieldEnum[]
  }

  /**
   * Passport findFirstOrThrow
   */
  export type PassportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Passport
     */
    select?: PassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Passport
     */
    omit?: PassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PassportInclude<ExtArgs> | null
    /**
     * Filter, which Passport to fetch.
     */
    where?: PassportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Passports to fetch.
     */
    orderBy?: PassportOrderByWithRelationInput | PassportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Passports.
     */
    cursor?: PassportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Passports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Passports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Passports.
     */
    distinct?: PassportScalarFieldEnum | PassportScalarFieldEnum[]
  }

  /**
   * Passport findMany
   */
  export type PassportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Passport
     */
    select?: PassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Passport
     */
    omit?: PassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PassportInclude<ExtArgs> | null
    /**
     * Filter, which Passports to fetch.
     */
    where?: PassportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Passports to fetch.
     */
    orderBy?: PassportOrderByWithRelationInput | PassportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Passports.
     */
    cursor?: PassportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Passports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Passports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Passports.
     */
    distinct?: PassportScalarFieldEnum | PassportScalarFieldEnum[]
  }

  /**
   * Passport create
   */
  export type PassportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Passport
     */
    select?: PassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Passport
     */
    omit?: PassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PassportInclude<ExtArgs> | null
    /**
     * The data needed to create a Passport.
     */
    data: XOR<PassportCreateInput, PassportUncheckedCreateInput>
  }

  /**
   * Passport createMany
   */
  export type PassportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Passports.
     */
    data: PassportCreateManyInput | PassportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Passport createManyAndReturn
   */
  export type PassportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Passport
     */
    select?: PassportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Passport
     */
    omit?: PassportOmit<ExtArgs> | null
    /**
     * The data used to create many Passports.
     */
    data: PassportCreateManyInput | PassportCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PassportIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Passport update
   */
  export type PassportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Passport
     */
    select?: PassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Passport
     */
    omit?: PassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PassportInclude<ExtArgs> | null
    /**
     * The data needed to update a Passport.
     */
    data: XOR<PassportUpdateInput, PassportUncheckedUpdateInput>
    /**
     * Choose, which Passport to update.
     */
    where: PassportWhereUniqueInput
  }

  /**
   * Passport updateMany
   */
  export type PassportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Passports.
     */
    data: XOR<PassportUpdateManyMutationInput, PassportUncheckedUpdateManyInput>
    /**
     * Filter which Passports to update
     */
    where?: PassportWhereInput
    /**
     * Limit how many Passports to update.
     */
    limit?: number
  }

  /**
   * Passport updateManyAndReturn
   */
  export type PassportUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Passport
     */
    select?: PassportSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Passport
     */
    omit?: PassportOmit<ExtArgs> | null
    /**
     * The data used to update Passports.
     */
    data: XOR<PassportUpdateManyMutationInput, PassportUncheckedUpdateManyInput>
    /**
     * Filter which Passports to update
     */
    where?: PassportWhereInput
    /**
     * Limit how many Passports to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PassportIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Passport upsert
   */
  export type PassportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Passport
     */
    select?: PassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Passport
     */
    omit?: PassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PassportInclude<ExtArgs> | null
    /**
     * The filter to search for the Passport to update in case it exists.
     */
    where: PassportWhereUniqueInput
    /**
     * In case the Passport found by the `where` argument doesn't exist, create a new Passport with this data.
     */
    create: XOR<PassportCreateInput, PassportUncheckedCreateInput>
    /**
     * In case the Passport was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PassportUpdateInput, PassportUncheckedUpdateInput>
  }

  /**
   * Passport delete
   */
  export type PassportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Passport
     */
    select?: PassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Passport
     */
    omit?: PassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PassportInclude<ExtArgs> | null
    /**
     * Filter which Passport to delete.
     */
    where: PassportWhereUniqueInput
  }

  /**
   * Passport deleteMany
   */
  export type PassportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Passports to delete
     */
    where?: PassportWhereInput
    /**
     * Limit how many Passports to delete.
     */
    limit?: number
  }

  /**
   * Passport without action
   */
  export type PassportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Passport
     */
    select?: PassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Passport
     */
    omit?: PassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PassportInclude<ExtArgs> | null
  }


  /**
   * Model Measurement
   */

  export type AggregateMeasurement = {
    _count: MeasurementCountAggregateOutputType | null
    _avg: MeasurementAvgAggregateOutputType | null
    _sum: MeasurementSumAggregateOutputType | null
    _min: MeasurementMinAggregateOutputType | null
    _max: MeasurementMaxAggregateOutputType | null
  }

  export type MeasurementAvgAggregateOutputType = {
    id: number | null
    overgrowthPercent: number | null
    potassiumSodium: number | null
    hydrocarbonates: number | null
    sulfates: number | null
    chlorides: number | null
    magnesium: number | null
    calcium: number | null
    hardness: number | null
    salinity: number | null
    mineralization: number | null
    permanganateOxid: number | null
    ph: number | null
    waterBodyId: number | null
  }

  export type MeasurementSumAggregateOutputType = {
    id: number | null
    overgrowthPercent: number | null
    potassiumSodium: number | null
    hydrocarbonates: number | null
    sulfates: number | null
    chlorides: number | null
    magnesium: number | null
    calcium: number | null
    hardness: number | null
    salinity: number | null
    mineralization: number | null
    permanganateOxid: number | null
    ph: number | null
    waterBodyId: number | null
  }

  export type MeasurementMinAggregateOutputType = {
    id: number | null
    trophicStatus: string | null
    zoobenthosGroups: string | null
    zoobenthosTaxa: string | null
    zooplanktonGroups: string | null
    zooplanktonTaxa: string | null
    phytoplanktonDev: string | null
    overgrowthDegree: string | null
    biogenicCompounds: string | null
    dissolvedGases: string | null
    turbidity: string | null
    overgrowthPercent: number | null
    potassiumSodium: number | null
    hydrocarbonates: number | null
    sulfates: number | null
    chlorides: number | null
    magnesium: number | null
    calcium: number | null
    hardness: number | null
    salinity: number | null
    mineralization: number | null
    permanganateOxid: number | null
    ph: number | null
    recordDate: Date | null
    waterBodyId: number | null
  }

  export type MeasurementMaxAggregateOutputType = {
    id: number | null
    trophicStatus: string | null
    zoobenthosGroups: string | null
    zoobenthosTaxa: string | null
    zooplanktonGroups: string | null
    zooplanktonTaxa: string | null
    phytoplanktonDev: string | null
    overgrowthDegree: string | null
    biogenicCompounds: string | null
    dissolvedGases: string | null
    turbidity: string | null
    overgrowthPercent: number | null
    potassiumSodium: number | null
    hydrocarbonates: number | null
    sulfates: number | null
    chlorides: number | null
    magnesium: number | null
    calcium: number | null
    hardness: number | null
    salinity: number | null
    mineralization: number | null
    permanganateOxid: number | null
    ph: number | null
    recordDate: Date | null
    waterBodyId: number | null
  }

  export type MeasurementCountAggregateOutputType = {
    id: number
    trophicStatus: number
    zoobenthosGroups: number
    zoobenthosTaxa: number
    zooplanktonGroups: number
    zooplanktonTaxa: number
    phytoplanktonDev: number
    overgrowthDegree: number
    biogenicCompounds: number
    dissolvedGases: number
    turbidity: number
    overgrowthPercent: number
    potassiumSodium: number
    hydrocarbonates: number
    sulfates: number
    chlorides: number
    magnesium: number
    calcium: number
    hardness: number
    salinity: number
    mineralization: number
    permanganateOxid: number
    ph: number
    recordDate: number
    waterBodyId: number
    _all: number
  }


  export type MeasurementAvgAggregateInputType = {
    id?: true
    overgrowthPercent?: true
    potassiumSodium?: true
    hydrocarbonates?: true
    sulfates?: true
    chlorides?: true
    magnesium?: true
    calcium?: true
    hardness?: true
    salinity?: true
    mineralization?: true
    permanganateOxid?: true
    ph?: true
    waterBodyId?: true
  }

  export type MeasurementSumAggregateInputType = {
    id?: true
    overgrowthPercent?: true
    potassiumSodium?: true
    hydrocarbonates?: true
    sulfates?: true
    chlorides?: true
    magnesium?: true
    calcium?: true
    hardness?: true
    salinity?: true
    mineralization?: true
    permanganateOxid?: true
    ph?: true
    waterBodyId?: true
  }

  export type MeasurementMinAggregateInputType = {
    id?: true
    trophicStatus?: true
    zoobenthosGroups?: true
    zoobenthosTaxa?: true
    zooplanktonGroups?: true
    zooplanktonTaxa?: true
    phytoplanktonDev?: true
    overgrowthDegree?: true
    biogenicCompounds?: true
    dissolvedGases?: true
    turbidity?: true
    overgrowthPercent?: true
    potassiumSodium?: true
    hydrocarbonates?: true
    sulfates?: true
    chlorides?: true
    magnesium?: true
    calcium?: true
    hardness?: true
    salinity?: true
    mineralization?: true
    permanganateOxid?: true
    ph?: true
    recordDate?: true
    waterBodyId?: true
  }

  export type MeasurementMaxAggregateInputType = {
    id?: true
    trophicStatus?: true
    zoobenthosGroups?: true
    zoobenthosTaxa?: true
    zooplanktonGroups?: true
    zooplanktonTaxa?: true
    phytoplanktonDev?: true
    overgrowthDegree?: true
    biogenicCompounds?: true
    dissolvedGases?: true
    turbidity?: true
    overgrowthPercent?: true
    potassiumSodium?: true
    hydrocarbonates?: true
    sulfates?: true
    chlorides?: true
    magnesium?: true
    calcium?: true
    hardness?: true
    salinity?: true
    mineralization?: true
    permanganateOxid?: true
    ph?: true
    recordDate?: true
    waterBodyId?: true
  }

  export type MeasurementCountAggregateInputType = {
    id?: true
    trophicStatus?: true
    zoobenthosGroups?: true
    zoobenthosTaxa?: true
    zooplanktonGroups?: true
    zooplanktonTaxa?: true
    phytoplanktonDev?: true
    overgrowthDegree?: true
    biogenicCompounds?: true
    dissolvedGases?: true
    turbidity?: true
    overgrowthPercent?: true
    potassiumSodium?: true
    hydrocarbonates?: true
    sulfates?: true
    chlorides?: true
    magnesium?: true
    calcium?: true
    hardness?: true
    salinity?: true
    mineralization?: true
    permanganateOxid?: true
    ph?: true
    recordDate?: true
    waterBodyId?: true
    _all?: true
  }

  export type MeasurementAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Measurement to aggregate.
     */
    where?: MeasurementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Measurements to fetch.
     */
    orderBy?: MeasurementOrderByWithRelationInput | MeasurementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MeasurementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Measurements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Measurements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Measurements
    **/
    _count?: true | MeasurementCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MeasurementAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MeasurementSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MeasurementMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MeasurementMaxAggregateInputType
  }

  export type GetMeasurementAggregateType<T extends MeasurementAggregateArgs> = {
        [P in keyof T & keyof AggregateMeasurement]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMeasurement[P]>
      : GetScalarType<T[P], AggregateMeasurement[P]>
  }




  export type MeasurementGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MeasurementWhereInput
    orderBy?: MeasurementOrderByWithAggregationInput | MeasurementOrderByWithAggregationInput[]
    by: MeasurementScalarFieldEnum[] | MeasurementScalarFieldEnum
    having?: MeasurementScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MeasurementCountAggregateInputType | true
    _avg?: MeasurementAvgAggregateInputType
    _sum?: MeasurementSumAggregateInputType
    _min?: MeasurementMinAggregateInputType
    _max?: MeasurementMaxAggregateInputType
  }

  export type MeasurementGroupByOutputType = {
    id: number
    trophicStatus: string | null
    zoobenthosGroups: string | null
    zoobenthosTaxa: string | null
    zooplanktonGroups: string | null
    zooplanktonTaxa: string | null
    phytoplanktonDev: string | null
    overgrowthDegree: string | null
    biogenicCompounds: string | null
    dissolvedGases: string | null
    turbidity: string | null
    overgrowthPercent: number | null
    potassiumSodium: number | null
    hydrocarbonates: number | null
    sulfates: number | null
    chlorides: number | null
    magnesium: number | null
    calcium: number | null
    hardness: number | null
    salinity: number | null
    mineralization: number | null
    permanganateOxid: number | null
    ph: number | null
    recordDate: Date | null
    waterBodyId: number
    _count: MeasurementCountAggregateOutputType | null
    _avg: MeasurementAvgAggregateOutputType | null
    _sum: MeasurementSumAggregateOutputType | null
    _min: MeasurementMinAggregateOutputType | null
    _max: MeasurementMaxAggregateOutputType | null
  }

  type GetMeasurementGroupByPayload<T extends MeasurementGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MeasurementGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MeasurementGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MeasurementGroupByOutputType[P]>
            : GetScalarType<T[P], MeasurementGroupByOutputType[P]>
        }
      >
    >


  export type MeasurementSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    trophicStatus?: boolean
    zoobenthosGroups?: boolean
    zoobenthosTaxa?: boolean
    zooplanktonGroups?: boolean
    zooplanktonTaxa?: boolean
    phytoplanktonDev?: boolean
    overgrowthDegree?: boolean
    biogenicCompounds?: boolean
    dissolvedGases?: boolean
    turbidity?: boolean
    overgrowthPercent?: boolean
    potassiumSodium?: boolean
    hydrocarbonates?: boolean
    sulfates?: boolean
    chlorides?: boolean
    magnesium?: boolean
    calcium?: boolean
    hardness?: boolean
    salinity?: boolean
    mineralization?: boolean
    permanganateOxid?: boolean
    ph?: boolean
    recordDate?: boolean
    waterBodyId?: boolean
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["measurement"]>

  export type MeasurementSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    trophicStatus?: boolean
    zoobenthosGroups?: boolean
    zoobenthosTaxa?: boolean
    zooplanktonGroups?: boolean
    zooplanktonTaxa?: boolean
    phytoplanktonDev?: boolean
    overgrowthDegree?: boolean
    biogenicCompounds?: boolean
    dissolvedGases?: boolean
    turbidity?: boolean
    overgrowthPercent?: boolean
    potassiumSodium?: boolean
    hydrocarbonates?: boolean
    sulfates?: boolean
    chlorides?: boolean
    magnesium?: boolean
    calcium?: boolean
    hardness?: boolean
    salinity?: boolean
    mineralization?: boolean
    permanganateOxid?: boolean
    ph?: boolean
    recordDate?: boolean
    waterBodyId?: boolean
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["measurement"]>

  export type MeasurementSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    trophicStatus?: boolean
    zoobenthosGroups?: boolean
    zoobenthosTaxa?: boolean
    zooplanktonGroups?: boolean
    zooplanktonTaxa?: boolean
    phytoplanktonDev?: boolean
    overgrowthDegree?: boolean
    biogenicCompounds?: boolean
    dissolvedGases?: boolean
    turbidity?: boolean
    overgrowthPercent?: boolean
    potassiumSodium?: boolean
    hydrocarbonates?: boolean
    sulfates?: boolean
    chlorides?: boolean
    magnesium?: boolean
    calcium?: boolean
    hardness?: boolean
    salinity?: boolean
    mineralization?: boolean
    permanganateOxid?: boolean
    ph?: boolean
    recordDate?: boolean
    waterBodyId?: boolean
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["measurement"]>

  export type MeasurementSelectScalar = {
    id?: boolean
    trophicStatus?: boolean
    zoobenthosGroups?: boolean
    zoobenthosTaxa?: boolean
    zooplanktonGroups?: boolean
    zooplanktonTaxa?: boolean
    phytoplanktonDev?: boolean
    overgrowthDegree?: boolean
    biogenicCompounds?: boolean
    dissolvedGases?: boolean
    turbidity?: boolean
    overgrowthPercent?: boolean
    potassiumSodium?: boolean
    hydrocarbonates?: boolean
    sulfates?: boolean
    chlorides?: boolean
    magnesium?: boolean
    calcium?: boolean
    hardness?: boolean
    salinity?: boolean
    mineralization?: boolean
    permanganateOxid?: boolean
    ph?: boolean
    recordDate?: boolean
    waterBodyId?: boolean
  }

  export type MeasurementOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "trophicStatus" | "zoobenthosGroups" | "zoobenthosTaxa" | "zooplanktonGroups" | "zooplanktonTaxa" | "phytoplanktonDev" | "overgrowthDegree" | "biogenicCompounds" | "dissolvedGases" | "turbidity" | "overgrowthPercent" | "potassiumSodium" | "hydrocarbonates" | "sulfates" | "chlorides" | "magnesium" | "calcium" | "hardness" | "salinity" | "mineralization" | "permanganateOxid" | "ph" | "recordDate" | "waterBodyId", ExtArgs["result"]["measurement"]>
  export type MeasurementInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }
  export type MeasurementIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }
  export type MeasurementIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }

  export type $MeasurementPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Measurement"
    objects: {
      waterBody: Prisma.$WaterBodyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      trophicStatus: string | null
      zoobenthosGroups: string | null
      zoobenthosTaxa: string | null
      zooplanktonGroups: string | null
      zooplanktonTaxa: string | null
      phytoplanktonDev: string | null
      overgrowthDegree: string | null
      biogenicCompounds: string | null
      dissolvedGases: string | null
      turbidity: string | null
      overgrowthPercent: number | null
      potassiumSodium: number | null
      hydrocarbonates: number | null
      sulfates: number | null
      chlorides: number | null
      magnesium: number | null
      calcium: number | null
      hardness: number | null
      salinity: number | null
      mineralization: number | null
      permanganateOxid: number | null
      ph: number | null
      recordDate: Date | null
      waterBodyId: number
    }, ExtArgs["result"]["measurement"]>
    composites: {}
  }

  type MeasurementGetPayload<S extends boolean | null | undefined | MeasurementDefaultArgs> = $Result.GetResult<Prisma.$MeasurementPayload, S>

  type MeasurementCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MeasurementFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MeasurementCountAggregateInputType | true
    }

  export interface MeasurementDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Measurement'], meta: { name: 'Measurement' } }
    /**
     * Find zero or one Measurement that matches the filter.
     * @param {MeasurementFindUniqueArgs} args - Arguments to find a Measurement
     * @example
     * // Get one Measurement
     * const measurement = await prisma.measurement.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MeasurementFindUniqueArgs>(args: SelectSubset<T, MeasurementFindUniqueArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Measurement that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MeasurementFindUniqueOrThrowArgs} args - Arguments to find a Measurement
     * @example
     * // Get one Measurement
     * const measurement = await prisma.measurement.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MeasurementFindUniqueOrThrowArgs>(args: SelectSubset<T, MeasurementFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Measurement that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementFindFirstArgs} args - Arguments to find a Measurement
     * @example
     * // Get one Measurement
     * const measurement = await prisma.measurement.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MeasurementFindFirstArgs>(args?: SelectSubset<T, MeasurementFindFirstArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Measurement that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementFindFirstOrThrowArgs} args - Arguments to find a Measurement
     * @example
     * // Get one Measurement
     * const measurement = await prisma.measurement.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MeasurementFindFirstOrThrowArgs>(args?: SelectSubset<T, MeasurementFindFirstOrThrowArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Measurements that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Measurements
     * const measurements = await prisma.measurement.findMany()
     * 
     * // Get first 10 Measurements
     * const measurements = await prisma.measurement.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const measurementWithIdOnly = await prisma.measurement.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MeasurementFindManyArgs>(args?: SelectSubset<T, MeasurementFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Measurement.
     * @param {MeasurementCreateArgs} args - Arguments to create a Measurement.
     * @example
     * // Create one Measurement
     * const Measurement = await prisma.measurement.create({
     *   data: {
     *     // ... data to create a Measurement
     *   }
     * })
     * 
     */
    create<T extends MeasurementCreateArgs>(args: SelectSubset<T, MeasurementCreateArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Measurements.
     * @param {MeasurementCreateManyArgs} args - Arguments to create many Measurements.
     * @example
     * // Create many Measurements
     * const measurement = await prisma.measurement.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MeasurementCreateManyArgs>(args?: SelectSubset<T, MeasurementCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Measurements and returns the data saved in the database.
     * @param {MeasurementCreateManyAndReturnArgs} args - Arguments to create many Measurements.
     * @example
     * // Create many Measurements
     * const measurement = await prisma.measurement.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Measurements and only return the `id`
     * const measurementWithIdOnly = await prisma.measurement.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MeasurementCreateManyAndReturnArgs>(args?: SelectSubset<T, MeasurementCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Measurement.
     * @param {MeasurementDeleteArgs} args - Arguments to delete one Measurement.
     * @example
     * // Delete one Measurement
     * const Measurement = await prisma.measurement.delete({
     *   where: {
     *     // ... filter to delete one Measurement
     *   }
     * })
     * 
     */
    delete<T extends MeasurementDeleteArgs>(args: SelectSubset<T, MeasurementDeleteArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Measurement.
     * @param {MeasurementUpdateArgs} args - Arguments to update one Measurement.
     * @example
     * // Update one Measurement
     * const measurement = await prisma.measurement.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MeasurementUpdateArgs>(args: SelectSubset<T, MeasurementUpdateArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Measurements.
     * @param {MeasurementDeleteManyArgs} args - Arguments to filter Measurements to delete.
     * @example
     * // Delete a few Measurements
     * const { count } = await prisma.measurement.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MeasurementDeleteManyArgs>(args?: SelectSubset<T, MeasurementDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Measurements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Measurements
     * const measurement = await prisma.measurement.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MeasurementUpdateManyArgs>(args: SelectSubset<T, MeasurementUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Measurements and returns the data updated in the database.
     * @param {MeasurementUpdateManyAndReturnArgs} args - Arguments to update many Measurements.
     * @example
     * // Update many Measurements
     * const measurement = await prisma.measurement.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Measurements and only return the `id`
     * const measurementWithIdOnly = await prisma.measurement.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MeasurementUpdateManyAndReturnArgs>(args: SelectSubset<T, MeasurementUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Measurement.
     * @param {MeasurementUpsertArgs} args - Arguments to update or create a Measurement.
     * @example
     * // Update or create a Measurement
     * const measurement = await prisma.measurement.upsert({
     *   create: {
     *     // ... data to create a Measurement
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Measurement we want to update
     *   }
     * })
     */
    upsert<T extends MeasurementUpsertArgs>(args: SelectSubset<T, MeasurementUpsertArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Measurements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementCountArgs} args - Arguments to filter Measurements to count.
     * @example
     * // Count the number of Measurements
     * const count = await prisma.measurement.count({
     *   where: {
     *     // ... the filter for the Measurements we want to count
     *   }
     * })
    **/
    count<T extends MeasurementCountArgs>(
      args?: Subset<T, MeasurementCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MeasurementCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Measurement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MeasurementAggregateArgs>(args: Subset<T, MeasurementAggregateArgs>): Prisma.PrismaPromise<GetMeasurementAggregateType<T>>

    /**
     * Group by Measurement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MeasurementGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MeasurementGroupByArgs['orderBy'] }
        : { orderBy?: MeasurementGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MeasurementGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMeasurementGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Measurement model
   */
  readonly fields: MeasurementFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Measurement.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MeasurementClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    waterBody<T extends WaterBodyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WaterBodyDefaultArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Measurement model
   */
  interface MeasurementFieldRefs {
    readonly id: FieldRef<"Measurement", 'Int'>
    readonly trophicStatus: FieldRef<"Measurement", 'String'>
    readonly zoobenthosGroups: FieldRef<"Measurement", 'String'>
    readonly zoobenthosTaxa: FieldRef<"Measurement", 'String'>
    readonly zooplanktonGroups: FieldRef<"Measurement", 'String'>
    readonly zooplanktonTaxa: FieldRef<"Measurement", 'String'>
    readonly phytoplanktonDev: FieldRef<"Measurement", 'String'>
    readonly overgrowthDegree: FieldRef<"Measurement", 'String'>
    readonly biogenicCompounds: FieldRef<"Measurement", 'String'>
    readonly dissolvedGases: FieldRef<"Measurement", 'String'>
    readonly turbidity: FieldRef<"Measurement", 'String'>
    readonly overgrowthPercent: FieldRef<"Measurement", 'Float'>
    readonly potassiumSodium: FieldRef<"Measurement", 'Float'>
    readonly hydrocarbonates: FieldRef<"Measurement", 'Float'>
    readonly sulfates: FieldRef<"Measurement", 'Float'>
    readonly chlorides: FieldRef<"Measurement", 'Float'>
    readonly magnesium: FieldRef<"Measurement", 'Float'>
    readonly calcium: FieldRef<"Measurement", 'Float'>
    readonly hardness: FieldRef<"Measurement", 'Float'>
    readonly salinity: FieldRef<"Measurement", 'Float'>
    readonly mineralization: FieldRef<"Measurement", 'Float'>
    readonly permanganateOxid: FieldRef<"Measurement", 'Float'>
    readonly ph: FieldRef<"Measurement", 'Float'>
    readonly recordDate: FieldRef<"Measurement", 'DateTime'>
    readonly waterBodyId: FieldRef<"Measurement", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Measurement findUnique
   */
  export type MeasurementFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * Filter, which Measurement to fetch.
     */
    where: MeasurementWhereUniqueInput
  }

  /**
   * Measurement findUniqueOrThrow
   */
  export type MeasurementFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * Filter, which Measurement to fetch.
     */
    where: MeasurementWhereUniqueInput
  }

  /**
   * Measurement findFirst
   */
  export type MeasurementFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * Filter, which Measurement to fetch.
     */
    where?: MeasurementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Measurements to fetch.
     */
    orderBy?: MeasurementOrderByWithRelationInput | MeasurementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Measurements.
     */
    cursor?: MeasurementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Measurements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Measurements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Measurements.
     */
    distinct?: MeasurementScalarFieldEnum | MeasurementScalarFieldEnum[]
  }

  /**
   * Measurement findFirstOrThrow
   */
  export type MeasurementFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * Filter, which Measurement to fetch.
     */
    where?: MeasurementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Measurements to fetch.
     */
    orderBy?: MeasurementOrderByWithRelationInput | MeasurementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Measurements.
     */
    cursor?: MeasurementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Measurements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Measurements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Measurements.
     */
    distinct?: MeasurementScalarFieldEnum | MeasurementScalarFieldEnum[]
  }

  /**
   * Measurement findMany
   */
  export type MeasurementFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * Filter, which Measurements to fetch.
     */
    where?: MeasurementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Measurements to fetch.
     */
    orderBy?: MeasurementOrderByWithRelationInput | MeasurementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Measurements.
     */
    cursor?: MeasurementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Measurements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Measurements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Measurements.
     */
    distinct?: MeasurementScalarFieldEnum | MeasurementScalarFieldEnum[]
  }

  /**
   * Measurement create
   */
  export type MeasurementCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * The data needed to create a Measurement.
     */
    data: XOR<MeasurementCreateInput, MeasurementUncheckedCreateInput>
  }

  /**
   * Measurement createMany
   */
  export type MeasurementCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Measurements.
     */
    data: MeasurementCreateManyInput | MeasurementCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Measurement createManyAndReturn
   */
  export type MeasurementCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * The data used to create many Measurements.
     */
    data: MeasurementCreateManyInput | MeasurementCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Measurement update
   */
  export type MeasurementUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * The data needed to update a Measurement.
     */
    data: XOR<MeasurementUpdateInput, MeasurementUncheckedUpdateInput>
    /**
     * Choose, which Measurement to update.
     */
    where: MeasurementWhereUniqueInput
  }

  /**
   * Measurement updateMany
   */
  export type MeasurementUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Measurements.
     */
    data: XOR<MeasurementUpdateManyMutationInput, MeasurementUncheckedUpdateManyInput>
    /**
     * Filter which Measurements to update
     */
    where?: MeasurementWhereInput
    /**
     * Limit how many Measurements to update.
     */
    limit?: number
  }

  /**
   * Measurement updateManyAndReturn
   */
  export type MeasurementUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * The data used to update Measurements.
     */
    data: XOR<MeasurementUpdateManyMutationInput, MeasurementUncheckedUpdateManyInput>
    /**
     * Filter which Measurements to update
     */
    where?: MeasurementWhereInput
    /**
     * Limit how many Measurements to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Measurement upsert
   */
  export type MeasurementUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * The filter to search for the Measurement to update in case it exists.
     */
    where: MeasurementWhereUniqueInput
    /**
     * In case the Measurement found by the `where` argument doesn't exist, create a new Measurement with this data.
     */
    create: XOR<MeasurementCreateInput, MeasurementUncheckedCreateInput>
    /**
     * In case the Measurement was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MeasurementUpdateInput, MeasurementUncheckedUpdateInput>
  }

  /**
   * Measurement delete
   */
  export type MeasurementDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * Filter which Measurement to delete.
     */
    where: MeasurementWhereUniqueInput
  }

  /**
   * Measurement deleteMany
   */
  export type MeasurementDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Measurements to delete
     */
    where?: MeasurementWhereInput
    /**
     * Limit how many Measurements to delete.
     */
    limit?: number
  }

  /**
   * Measurement without action
   */
  export type MeasurementDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    login: 'login',
    email: 'email',
    avatarUrl: 'avatarUrl',
    password: 'password',
    bio: 'bio',
    mime: 'mime',
    timestamp: 'timestamp',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const WaterBodyScalarFieldEnum: {
    id: 'id',
    cadastralNumber: 'cadastralNumber',
    locationDesc: 'locationDesc',
    district: 'district',
    name: 'name',
    longitude: 'longitude',
    latitude: 'latitude',
    boundaries: 'boundaries',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WaterBodyScalarFieldEnum = (typeof WaterBodyScalarFieldEnum)[keyof typeof WaterBodyScalarFieldEnum]


  export const PassportScalarFieldEnum: {
    id: 'id',
    invertebrates: 'invertebrates',
    mammals: 'mammals',
    ichthyofauna: 'ichthyofauna',
    waterProtectionStrip: 'waterProtectionStrip',
    waterProtectionZone: 'waterProtectionZone',
    economicDesc: 'economicDesc',
    fisheryType: 'fisheryType',
    fishProductivity: 'fishProductivity',
    volumeMinM3: 'volumeMinM3',
    avgDepthM: 'avgDepthM',
    maxDepthM: 'maxDepthM',
    currentDepthM: 'currentDepthM',
    catchmentAreaSqKm: 'catchmentAreaSqKm',
    coastlineDevelopment: 'coastlineDevelopment',
    coastlineLengthKm: 'coastlineLengthKm',
    maxWidthKm: 'maxWidthKm',
    lengthKm: 'lengthKm',
    altitudeM: 'altitudeM',
    overgrowthAreaHa: 'overgrowthAreaHa',
    areaHa: 'areaHa',
    waterBodyId: 'waterBodyId'
  };

  export type PassportScalarFieldEnum = (typeof PassportScalarFieldEnum)[keyof typeof PassportScalarFieldEnum]


  export const MeasurementScalarFieldEnum: {
    id: 'id',
    trophicStatus: 'trophicStatus',
    zoobenthosGroups: 'zoobenthosGroups',
    zoobenthosTaxa: 'zoobenthosTaxa',
    zooplanktonGroups: 'zooplanktonGroups',
    zooplanktonTaxa: 'zooplanktonTaxa',
    phytoplanktonDev: 'phytoplanktonDev',
    overgrowthDegree: 'overgrowthDegree',
    biogenicCompounds: 'biogenicCompounds',
    dissolvedGases: 'dissolvedGases',
    turbidity: 'turbidity',
    overgrowthPercent: 'overgrowthPercent',
    potassiumSodium: 'potassiumSodium',
    hydrocarbonates: 'hydrocarbonates',
    sulfates: 'sulfates',
    chlorides: 'chlorides',
    magnesium: 'magnesium',
    calcium: 'calcium',
    hardness: 'hardness',
    salinity: 'salinity',
    mineralization: 'mineralization',
    permanganateOxid: 'permanganateOxid',
    ph: 'ph',
    recordDate: 'recordDate',
    waterBodyId: 'waterBodyId'
  };

  export type MeasurementScalarFieldEnum = (typeof MeasurementScalarFieldEnum)[keyof typeof MeasurementScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'UserRole'
   */
  export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>
    


  /**
   * Reference to a field of type 'UserRole[]'
   */
  export type ListEnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    login?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    avatarUrl?: StringNullableFilter<"User"> | string | null
    password?: StringFilter<"User"> | string
    bio?: StringNullableFilter<"User"> | string | null
    mime?: StringNullableFilter<"User"> | string | null
    timestamp?: DateTimeFilter<"User"> | Date | string
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    login?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    password?: SortOrder
    bio?: SortOrderInput | SortOrder
    mime?: SortOrderInput | SortOrder
    timestamp?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    login?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    avatarUrl?: StringNullableFilter<"User"> | string | null
    password?: StringFilter<"User"> | string
    bio?: StringNullableFilter<"User"> | string | null
    mime?: StringNullableFilter<"User"> | string | null
    timestamp?: DateTimeFilter<"User"> | Date | string
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
  }, "id" | "login" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    login?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    password?: SortOrder
    bio?: SortOrderInput | SortOrder
    mime?: SortOrderInput | SortOrder
    timestamp?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    login?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    avatarUrl?: StringNullableWithAggregatesFilter<"User"> | string | null
    password?: StringWithAggregatesFilter<"User"> | string
    bio?: StringNullableWithAggregatesFilter<"User"> | string | null
    mime?: StringNullableWithAggregatesFilter<"User"> | string | null
    timestamp?: DateTimeWithAggregatesFilter<"User"> | Date | string
    role?: EnumUserRoleWithAggregatesFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type WaterBodyWhereInput = {
    AND?: WaterBodyWhereInput | WaterBodyWhereInput[]
    OR?: WaterBodyWhereInput[]
    NOT?: WaterBodyWhereInput | WaterBodyWhereInput[]
    id?: IntFilter<"WaterBody"> | number
    cadastralNumber?: StringNullableFilter<"WaterBody"> | string | null
    locationDesc?: StringNullableFilter<"WaterBody"> | string | null
    district?: StringNullableFilter<"WaterBody"> | string | null
    name?: StringFilter<"WaterBody"> | string
    longitude?: FloatNullableFilter<"WaterBody"> | number | null
    latitude?: FloatNullableFilter<"WaterBody"> | number | null
    boundaries?: StringNullableFilter<"WaterBody"> | string | null
    createdAt?: DateTimeFilter<"WaterBody"> | Date | string
    updatedAt?: DateTimeFilter<"WaterBody"> | Date | string
    passport?: XOR<PassportNullableScalarRelationFilter, PassportWhereInput> | null
    measurements?: MeasurementListRelationFilter
  }

  export type WaterBodyOrderByWithRelationInput = {
    id?: SortOrder
    cadastralNumber?: SortOrderInput | SortOrder
    locationDesc?: SortOrderInput | SortOrder
    district?: SortOrderInput | SortOrder
    name?: SortOrder
    longitude?: SortOrderInput | SortOrder
    latitude?: SortOrderInput | SortOrder
    boundaries?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    passport?: PassportOrderByWithRelationInput
    measurements?: MeasurementOrderByRelationAggregateInput
  }

  export type WaterBodyWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: WaterBodyWhereInput | WaterBodyWhereInput[]
    OR?: WaterBodyWhereInput[]
    NOT?: WaterBodyWhereInput | WaterBodyWhereInput[]
    cadastralNumber?: StringNullableFilter<"WaterBody"> | string | null
    locationDesc?: StringNullableFilter<"WaterBody"> | string | null
    district?: StringNullableFilter<"WaterBody"> | string | null
    name?: StringFilter<"WaterBody"> | string
    longitude?: FloatNullableFilter<"WaterBody"> | number | null
    latitude?: FloatNullableFilter<"WaterBody"> | number | null
    boundaries?: StringNullableFilter<"WaterBody"> | string | null
    createdAt?: DateTimeFilter<"WaterBody"> | Date | string
    updatedAt?: DateTimeFilter<"WaterBody"> | Date | string
    passport?: XOR<PassportNullableScalarRelationFilter, PassportWhereInput> | null
    measurements?: MeasurementListRelationFilter
  }, "id">

  export type WaterBodyOrderByWithAggregationInput = {
    id?: SortOrder
    cadastralNumber?: SortOrderInput | SortOrder
    locationDesc?: SortOrderInput | SortOrder
    district?: SortOrderInput | SortOrder
    name?: SortOrder
    longitude?: SortOrderInput | SortOrder
    latitude?: SortOrderInput | SortOrder
    boundaries?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WaterBodyCountOrderByAggregateInput
    _avg?: WaterBodyAvgOrderByAggregateInput
    _max?: WaterBodyMaxOrderByAggregateInput
    _min?: WaterBodyMinOrderByAggregateInput
    _sum?: WaterBodySumOrderByAggregateInput
  }

  export type WaterBodyScalarWhereWithAggregatesInput = {
    AND?: WaterBodyScalarWhereWithAggregatesInput | WaterBodyScalarWhereWithAggregatesInput[]
    OR?: WaterBodyScalarWhereWithAggregatesInput[]
    NOT?: WaterBodyScalarWhereWithAggregatesInput | WaterBodyScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"WaterBody"> | number
    cadastralNumber?: StringNullableWithAggregatesFilter<"WaterBody"> | string | null
    locationDesc?: StringNullableWithAggregatesFilter<"WaterBody"> | string | null
    district?: StringNullableWithAggregatesFilter<"WaterBody"> | string | null
    name?: StringWithAggregatesFilter<"WaterBody"> | string
    longitude?: FloatNullableWithAggregatesFilter<"WaterBody"> | number | null
    latitude?: FloatNullableWithAggregatesFilter<"WaterBody"> | number | null
    boundaries?: StringNullableWithAggregatesFilter<"WaterBody"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"WaterBody"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"WaterBody"> | Date | string
  }

  export type PassportWhereInput = {
    AND?: PassportWhereInput | PassportWhereInput[]
    OR?: PassportWhereInput[]
    NOT?: PassportWhereInput | PassportWhereInput[]
    id?: IntFilter<"Passport"> | number
    invertebrates?: StringNullableFilter<"Passport"> | string | null
    mammals?: StringNullableFilter<"Passport"> | string | null
    ichthyofauna?: StringNullableFilter<"Passport"> | string | null
    waterProtectionStrip?: StringNullableFilter<"Passport"> | string | null
    waterProtectionZone?: StringNullableFilter<"Passport"> | string | null
    economicDesc?: StringNullableFilter<"Passport"> | string | null
    fisheryType?: StringNullableFilter<"Passport"> | string | null
    fishProductivity?: FloatNullableFilter<"Passport"> | number | null
    volumeMinM3?: FloatNullableFilter<"Passport"> | number | null
    avgDepthM?: FloatNullableFilter<"Passport"> | number | null
    maxDepthM?: FloatNullableFilter<"Passport"> | number | null
    currentDepthM?: FloatNullableFilter<"Passport"> | number | null
    catchmentAreaSqKm?: FloatNullableFilter<"Passport"> | number | null
    coastlineDevelopment?: FloatNullableFilter<"Passport"> | number | null
    coastlineLengthKm?: FloatNullableFilter<"Passport"> | number | null
    maxWidthKm?: FloatNullableFilter<"Passport"> | number | null
    lengthKm?: FloatNullableFilter<"Passport"> | number | null
    altitudeM?: FloatNullableFilter<"Passport"> | number | null
    overgrowthAreaHa?: FloatNullableFilter<"Passport"> | number | null
    areaHa?: FloatNullableFilter<"Passport"> | number | null
    waterBodyId?: IntFilter<"Passport"> | number
    waterBody?: XOR<WaterBodyScalarRelationFilter, WaterBodyWhereInput>
  }

  export type PassportOrderByWithRelationInput = {
    id?: SortOrder
    invertebrates?: SortOrderInput | SortOrder
    mammals?: SortOrderInput | SortOrder
    ichthyofauna?: SortOrderInput | SortOrder
    waterProtectionStrip?: SortOrderInput | SortOrder
    waterProtectionZone?: SortOrderInput | SortOrder
    economicDesc?: SortOrderInput | SortOrder
    fisheryType?: SortOrderInput | SortOrder
    fishProductivity?: SortOrderInput | SortOrder
    volumeMinM3?: SortOrderInput | SortOrder
    avgDepthM?: SortOrderInput | SortOrder
    maxDepthM?: SortOrderInput | SortOrder
    currentDepthM?: SortOrderInput | SortOrder
    catchmentAreaSqKm?: SortOrderInput | SortOrder
    coastlineDevelopment?: SortOrderInput | SortOrder
    coastlineLengthKm?: SortOrderInput | SortOrder
    maxWidthKm?: SortOrderInput | SortOrder
    lengthKm?: SortOrderInput | SortOrder
    altitudeM?: SortOrderInput | SortOrder
    overgrowthAreaHa?: SortOrderInput | SortOrder
    areaHa?: SortOrderInput | SortOrder
    waterBodyId?: SortOrder
    waterBody?: WaterBodyOrderByWithRelationInput
  }

  export type PassportWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    waterBodyId?: number
    AND?: PassportWhereInput | PassportWhereInput[]
    OR?: PassportWhereInput[]
    NOT?: PassportWhereInput | PassportWhereInput[]
    invertebrates?: StringNullableFilter<"Passport"> | string | null
    mammals?: StringNullableFilter<"Passport"> | string | null
    ichthyofauna?: StringNullableFilter<"Passport"> | string | null
    waterProtectionStrip?: StringNullableFilter<"Passport"> | string | null
    waterProtectionZone?: StringNullableFilter<"Passport"> | string | null
    economicDesc?: StringNullableFilter<"Passport"> | string | null
    fisheryType?: StringNullableFilter<"Passport"> | string | null
    fishProductivity?: FloatNullableFilter<"Passport"> | number | null
    volumeMinM3?: FloatNullableFilter<"Passport"> | number | null
    avgDepthM?: FloatNullableFilter<"Passport"> | number | null
    maxDepthM?: FloatNullableFilter<"Passport"> | number | null
    currentDepthM?: FloatNullableFilter<"Passport"> | number | null
    catchmentAreaSqKm?: FloatNullableFilter<"Passport"> | number | null
    coastlineDevelopment?: FloatNullableFilter<"Passport"> | number | null
    coastlineLengthKm?: FloatNullableFilter<"Passport"> | number | null
    maxWidthKm?: FloatNullableFilter<"Passport"> | number | null
    lengthKm?: FloatNullableFilter<"Passport"> | number | null
    altitudeM?: FloatNullableFilter<"Passport"> | number | null
    overgrowthAreaHa?: FloatNullableFilter<"Passport"> | number | null
    areaHa?: FloatNullableFilter<"Passport"> | number | null
    waterBody?: XOR<WaterBodyScalarRelationFilter, WaterBodyWhereInput>
  }, "id" | "waterBodyId">

  export type PassportOrderByWithAggregationInput = {
    id?: SortOrder
    invertebrates?: SortOrderInput | SortOrder
    mammals?: SortOrderInput | SortOrder
    ichthyofauna?: SortOrderInput | SortOrder
    waterProtectionStrip?: SortOrderInput | SortOrder
    waterProtectionZone?: SortOrderInput | SortOrder
    economicDesc?: SortOrderInput | SortOrder
    fisheryType?: SortOrderInput | SortOrder
    fishProductivity?: SortOrderInput | SortOrder
    volumeMinM3?: SortOrderInput | SortOrder
    avgDepthM?: SortOrderInput | SortOrder
    maxDepthM?: SortOrderInput | SortOrder
    currentDepthM?: SortOrderInput | SortOrder
    catchmentAreaSqKm?: SortOrderInput | SortOrder
    coastlineDevelopment?: SortOrderInput | SortOrder
    coastlineLengthKm?: SortOrderInput | SortOrder
    maxWidthKm?: SortOrderInput | SortOrder
    lengthKm?: SortOrderInput | SortOrder
    altitudeM?: SortOrderInput | SortOrder
    overgrowthAreaHa?: SortOrderInput | SortOrder
    areaHa?: SortOrderInput | SortOrder
    waterBodyId?: SortOrder
    _count?: PassportCountOrderByAggregateInput
    _avg?: PassportAvgOrderByAggregateInput
    _max?: PassportMaxOrderByAggregateInput
    _min?: PassportMinOrderByAggregateInput
    _sum?: PassportSumOrderByAggregateInput
  }

  export type PassportScalarWhereWithAggregatesInput = {
    AND?: PassportScalarWhereWithAggregatesInput | PassportScalarWhereWithAggregatesInput[]
    OR?: PassportScalarWhereWithAggregatesInput[]
    NOT?: PassportScalarWhereWithAggregatesInput | PassportScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Passport"> | number
    invertebrates?: StringNullableWithAggregatesFilter<"Passport"> | string | null
    mammals?: StringNullableWithAggregatesFilter<"Passport"> | string | null
    ichthyofauna?: StringNullableWithAggregatesFilter<"Passport"> | string | null
    waterProtectionStrip?: StringNullableWithAggregatesFilter<"Passport"> | string | null
    waterProtectionZone?: StringNullableWithAggregatesFilter<"Passport"> | string | null
    economicDesc?: StringNullableWithAggregatesFilter<"Passport"> | string | null
    fisheryType?: StringNullableWithAggregatesFilter<"Passport"> | string | null
    fishProductivity?: FloatNullableWithAggregatesFilter<"Passport"> | number | null
    volumeMinM3?: FloatNullableWithAggregatesFilter<"Passport"> | number | null
    avgDepthM?: FloatNullableWithAggregatesFilter<"Passport"> | number | null
    maxDepthM?: FloatNullableWithAggregatesFilter<"Passport"> | number | null
    currentDepthM?: FloatNullableWithAggregatesFilter<"Passport"> | number | null
    catchmentAreaSqKm?: FloatNullableWithAggregatesFilter<"Passport"> | number | null
    coastlineDevelopment?: FloatNullableWithAggregatesFilter<"Passport"> | number | null
    coastlineLengthKm?: FloatNullableWithAggregatesFilter<"Passport"> | number | null
    maxWidthKm?: FloatNullableWithAggregatesFilter<"Passport"> | number | null
    lengthKm?: FloatNullableWithAggregatesFilter<"Passport"> | number | null
    altitudeM?: FloatNullableWithAggregatesFilter<"Passport"> | number | null
    overgrowthAreaHa?: FloatNullableWithAggregatesFilter<"Passport"> | number | null
    areaHa?: FloatNullableWithAggregatesFilter<"Passport"> | number | null
    waterBodyId?: IntWithAggregatesFilter<"Passport"> | number
  }

  export type MeasurementWhereInput = {
    AND?: MeasurementWhereInput | MeasurementWhereInput[]
    OR?: MeasurementWhereInput[]
    NOT?: MeasurementWhereInput | MeasurementWhereInput[]
    id?: IntFilter<"Measurement"> | number
    trophicStatus?: StringNullableFilter<"Measurement"> | string | null
    zoobenthosGroups?: StringNullableFilter<"Measurement"> | string | null
    zoobenthosTaxa?: StringNullableFilter<"Measurement"> | string | null
    zooplanktonGroups?: StringNullableFilter<"Measurement"> | string | null
    zooplanktonTaxa?: StringNullableFilter<"Measurement"> | string | null
    phytoplanktonDev?: StringNullableFilter<"Measurement"> | string | null
    overgrowthDegree?: StringNullableFilter<"Measurement"> | string | null
    biogenicCompounds?: StringNullableFilter<"Measurement"> | string | null
    dissolvedGases?: StringNullableFilter<"Measurement"> | string | null
    turbidity?: StringNullableFilter<"Measurement"> | string | null
    overgrowthPercent?: FloatNullableFilter<"Measurement"> | number | null
    potassiumSodium?: FloatNullableFilter<"Measurement"> | number | null
    hydrocarbonates?: FloatNullableFilter<"Measurement"> | number | null
    sulfates?: FloatNullableFilter<"Measurement"> | number | null
    chlorides?: FloatNullableFilter<"Measurement"> | number | null
    magnesium?: FloatNullableFilter<"Measurement"> | number | null
    calcium?: FloatNullableFilter<"Measurement"> | number | null
    hardness?: FloatNullableFilter<"Measurement"> | number | null
    salinity?: FloatNullableFilter<"Measurement"> | number | null
    mineralization?: FloatNullableFilter<"Measurement"> | number | null
    permanganateOxid?: FloatNullableFilter<"Measurement"> | number | null
    ph?: FloatNullableFilter<"Measurement"> | number | null
    recordDate?: DateTimeNullableFilter<"Measurement"> | Date | string | null
    waterBodyId?: IntFilter<"Measurement"> | number
    waterBody?: XOR<WaterBodyScalarRelationFilter, WaterBodyWhereInput>
  }

  export type MeasurementOrderByWithRelationInput = {
    id?: SortOrder
    trophicStatus?: SortOrderInput | SortOrder
    zoobenthosGroups?: SortOrderInput | SortOrder
    zoobenthosTaxa?: SortOrderInput | SortOrder
    zooplanktonGroups?: SortOrderInput | SortOrder
    zooplanktonTaxa?: SortOrderInput | SortOrder
    phytoplanktonDev?: SortOrderInput | SortOrder
    overgrowthDegree?: SortOrderInput | SortOrder
    biogenicCompounds?: SortOrderInput | SortOrder
    dissolvedGases?: SortOrderInput | SortOrder
    turbidity?: SortOrderInput | SortOrder
    overgrowthPercent?: SortOrderInput | SortOrder
    potassiumSodium?: SortOrderInput | SortOrder
    hydrocarbonates?: SortOrderInput | SortOrder
    sulfates?: SortOrderInput | SortOrder
    chlorides?: SortOrderInput | SortOrder
    magnesium?: SortOrderInput | SortOrder
    calcium?: SortOrderInput | SortOrder
    hardness?: SortOrderInput | SortOrder
    salinity?: SortOrderInput | SortOrder
    mineralization?: SortOrderInput | SortOrder
    permanganateOxid?: SortOrderInput | SortOrder
    ph?: SortOrderInput | SortOrder
    recordDate?: SortOrderInput | SortOrder
    waterBodyId?: SortOrder
    waterBody?: WaterBodyOrderByWithRelationInput
  }

  export type MeasurementWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: MeasurementWhereInput | MeasurementWhereInput[]
    OR?: MeasurementWhereInput[]
    NOT?: MeasurementWhereInput | MeasurementWhereInput[]
    trophicStatus?: StringNullableFilter<"Measurement"> | string | null
    zoobenthosGroups?: StringNullableFilter<"Measurement"> | string | null
    zoobenthosTaxa?: StringNullableFilter<"Measurement"> | string | null
    zooplanktonGroups?: StringNullableFilter<"Measurement"> | string | null
    zooplanktonTaxa?: StringNullableFilter<"Measurement"> | string | null
    phytoplanktonDev?: StringNullableFilter<"Measurement"> | string | null
    overgrowthDegree?: StringNullableFilter<"Measurement"> | string | null
    biogenicCompounds?: StringNullableFilter<"Measurement"> | string | null
    dissolvedGases?: StringNullableFilter<"Measurement"> | string | null
    turbidity?: StringNullableFilter<"Measurement"> | string | null
    overgrowthPercent?: FloatNullableFilter<"Measurement"> | number | null
    potassiumSodium?: FloatNullableFilter<"Measurement"> | number | null
    hydrocarbonates?: FloatNullableFilter<"Measurement"> | number | null
    sulfates?: FloatNullableFilter<"Measurement"> | number | null
    chlorides?: FloatNullableFilter<"Measurement"> | number | null
    magnesium?: FloatNullableFilter<"Measurement"> | number | null
    calcium?: FloatNullableFilter<"Measurement"> | number | null
    hardness?: FloatNullableFilter<"Measurement"> | number | null
    salinity?: FloatNullableFilter<"Measurement"> | number | null
    mineralization?: FloatNullableFilter<"Measurement"> | number | null
    permanganateOxid?: FloatNullableFilter<"Measurement"> | number | null
    ph?: FloatNullableFilter<"Measurement"> | number | null
    recordDate?: DateTimeNullableFilter<"Measurement"> | Date | string | null
    waterBodyId?: IntFilter<"Measurement"> | number
    waterBody?: XOR<WaterBodyScalarRelationFilter, WaterBodyWhereInput>
  }, "id">

  export type MeasurementOrderByWithAggregationInput = {
    id?: SortOrder
    trophicStatus?: SortOrderInput | SortOrder
    zoobenthosGroups?: SortOrderInput | SortOrder
    zoobenthosTaxa?: SortOrderInput | SortOrder
    zooplanktonGroups?: SortOrderInput | SortOrder
    zooplanktonTaxa?: SortOrderInput | SortOrder
    phytoplanktonDev?: SortOrderInput | SortOrder
    overgrowthDegree?: SortOrderInput | SortOrder
    biogenicCompounds?: SortOrderInput | SortOrder
    dissolvedGases?: SortOrderInput | SortOrder
    turbidity?: SortOrderInput | SortOrder
    overgrowthPercent?: SortOrderInput | SortOrder
    potassiumSodium?: SortOrderInput | SortOrder
    hydrocarbonates?: SortOrderInput | SortOrder
    sulfates?: SortOrderInput | SortOrder
    chlorides?: SortOrderInput | SortOrder
    magnesium?: SortOrderInput | SortOrder
    calcium?: SortOrderInput | SortOrder
    hardness?: SortOrderInput | SortOrder
    salinity?: SortOrderInput | SortOrder
    mineralization?: SortOrderInput | SortOrder
    permanganateOxid?: SortOrderInput | SortOrder
    ph?: SortOrderInput | SortOrder
    recordDate?: SortOrderInput | SortOrder
    waterBodyId?: SortOrder
    _count?: MeasurementCountOrderByAggregateInput
    _avg?: MeasurementAvgOrderByAggregateInput
    _max?: MeasurementMaxOrderByAggregateInput
    _min?: MeasurementMinOrderByAggregateInput
    _sum?: MeasurementSumOrderByAggregateInput
  }

  export type MeasurementScalarWhereWithAggregatesInput = {
    AND?: MeasurementScalarWhereWithAggregatesInput | MeasurementScalarWhereWithAggregatesInput[]
    OR?: MeasurementScalarWhereWithAggregatesInput[]
    NOT?: MeasurementScalarWhereWithAggregatesInput | MeasurementScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Measurement"> | number
    trophicStatus?: StringNullableWithAggregatesFilter<"Measurement"> | string | null
    zoobenthosGroups?: StringNullableWithAggregatesFilter<"Measurement"> | string | null
    zoobenthosTaxa?: StringNullableWithAggregatesFilter<"Measurement"> | string | null
    zooplanktonGroups?: StringNullableWithAggregatesFilter<"Measurement"> | string | null
    zooplanktonTaxa?: StringNullableWithAggregatesFilter<"Measurement"> | string | null
    phytoplanktonDev?: StringNullableWithAggregatesFilter<"Measurement"> | string | null
    overgrowthDegree?: StringNullableWithAggregatesFilter<"Measurement"> | string | null
    biogenicCompounds?: StringNullableWithAggregatesFilter<"Measurement"> | string | null
    dissolvedGases?: StringNullableWithAggregatesFilter<"Measurement"> | string | null
    turbidity?: StringNullableWithAggregatesFilter<"Measurement"> | string | null
    overgrowthPercent?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    potassiumSodium?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    hydrocarbonates?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    sulfates?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    chlorides?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    magnesium?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    calcium?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    hardness?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    salinity?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    mineralization?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    permanganateOxid?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    ph?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    recordDate?: DateTimeNullableWithAggregatesFilter<"Measurement"> | Date | string | null
    waterBodyId?: IntWithAggregatesFilter<"Measurement"> | number
  }

  export type UserCreateInput = {
    login: string
    email: string
    avatarUrl?: string | null
    password: string
    bio?: string | null
    mime?: string | null
    timestamp?: Date | string
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUncheckedCreateInput = {
    id?: number
    login: string
    email: string
    avatarUrl?: string | null
    password: string
    bio?: string | null
    mime?: string | null
    timestamp?: Date | string
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateInput = {
    login?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    password?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    mime?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    login?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    password?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    mime?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateManyInput = {
    id?: number
    login: string
    email: string
    avatarUrl?: string | null
    password: string
    bio?: string | null
    mime?: string | null
    timestamp?: Date | string
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    login?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    password?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    mime?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    login?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    password?: StringFieldUpdateOperationsInput | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    mime?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterBodyCreateInput = {
    cadastralNumber?: string | null
    locationDesc?: string | null
    district?: string | null
    name: string
    longitude?: number | null
    latitude?: number | null
    boundaries?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    passport?: PassportCreateNestedOneWithoutWaterBodyInput
    measurements?: MeasurementCreateNestedManyWithoutWaterBodyInput
  }

  export type WaterBodyUncheckedCreateInput = {
    id?: number
    cadastralNumber?: string | null
    locationDesc?: string | null
    district?: string | null
    name: string
    longitude?: number | null
    latitude?: number | null
    boundaries?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    passport?: PassportUncheckedCreateNestedOneWithoutWaterBodyInput
    measurements?: MeasurementUncheckedCreateNestedManyWithoutWaterBodyInput
  }

  export type WaterBodyUpdateInput = {
    cadastralNumber?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    boundaries?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    passport?: PassportUpdateOneWithoutWaterBodyNestedInput
    measurements?: MeasurementUpdateManyWithoutWaterBodyNestedInput
  }

  export type WaterBodyUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    cadastralNumber?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    boundaries?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    passport?: PassportUncheckedUpdateOneWithoutWaterBodyNestedInput
    measurements?: MeasurementUncheckedUpdateManyWithoutWaterBodyNestedInput
  }

  export type WaterBodyCreateManyInput = {
    id?: number
    cadastralNumber?: string | null
    locationDesc?: string | null
    district?: string | null
    name: string
    longitude?: number | null
    latitude?: number | null
    boundaries?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WaterBodyUpdateManyMutationInput = {
    cadastralNumber?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    boundaries?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterBodyUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    cadastralNumber?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    boundaries?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PassportCreateInput = {
    invertebrates?: string | null
    mammals?: string | null
    ichthyofauna?: string | null
    waterProtectionStrip?: string | null
    waterProtectionZone?: string | null
    economicDesc?: string | null
    fisheryType?: string | null
    fishProductivity?: number | null
    volumeMinM3?: number | null
    avgDepthM?: number | null
    maxDepthM?: number | null
    currentDepthM?: number | null
    catchmentAreaSqKm?: number | null
    coastlineDevelopment?: number | null
    coastlineLengthKm?: number | null
    maxWidthKm?: number | null
    lengthKm?: number | null
    altitudeM?: number | null
    overgrowthAreaHa?: number | null
    areaHa?: number | null
    waterBody: WaterBodyCreateNestedOneWithoutPassportInput
  }

  export type PassportUncheckedCreateInput = {
    id?: number
    invertebrates?: string | null
    mammals?: string | null
    ichthyofauna?: string | null
    waterProtectionStrip?: string | null
    waterProtectionZone?: string | null
    economicDesc?: string | null
    fisheryType?: string | null
    fishProductivity?: number | null
    volumeMinM3?: number | null
    avgDepthM?: number | null
    maxDepthM?: number | null
    currentDepthM?: number | null
    catchmentAreaSqKm?: number | null
    coastlineDevelopment?: number | null
    coastlineLengthKm?: number | null
    maxWidthKm?: number | null
    lengthKm?: number | null
    altitudeM?: number | null
    overgrowthAreaHa?: number | null
    areaHa?: number | null
    waterBodyId: number
  }

  export type PassportUpdateInput = {
    invertebrates?: NullableStringFieldUpdateOperationsInput | string | null
    mammals?: NullableStringFieldUpdateOperationsInput | string | null
    ichthyofauna?: NullableStringFieldUpdateOperationsInput | string | null
    waterProtectionStrip?: NullableStringFieldUpdateOperationsInput | string | null
    waterProtectionZone?: NullableStringFieldUpdateOperationsInput | string | null
    economicDesc?: NullableStringFieldUpdateOperationsInput | string | null
    fisheryType?: NullableStringFieldUpdateOperationsInput | string | null
    fishProductivity?: NullableFloatFieldUpdateOperationsInput | number | null
    volumeMinM3?: NullableFloatFieldUpdateOperationsInput | number | null
    avgDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    maxDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    currentDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    catchmentAreaSqKm?: NullableFloatFieldUpdateOperationsInput | number | null
    coastlineDevelopment?: NullableFloatFieldUpdateOperationsInput | number | null
    coastlineLengthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    maxWidthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    altitudeM?: NullableFloatFieldUpdateOperationsInput | number | null
    overgrowthAreaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    areaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    waterBody?: WaterBodyUpdateOneRequiredWithoutPassportNestedInput
  }

  export type PassportUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    invertebrates?: NullableStringFieldUpdateOperationsInput | string | null
    mammals?: NullableStringFieldUpdateOperationsInput | string | null
    ichthyofauna?: NullableStringFieldUpdateOperationsInput | string | null
    waterProtectionStrip?: NullableStringFieldUpdateOperationsInput | string | null
    waterProtectionZone?: NullableStringFieldUpdateOperationsInput | string | null
    economicDesc?: NullableStringFieldUpdateOperationsInput | string | null
    fisheryType?: NullableStringFieldUpdateOperationsInput | string | null
    fishProductivity?: NullableFloatFieldUpdateOperationsInput | number | null
    volumeMinM3?: NullableFloatFieldUpdateOperationsInput | number | null
    avgDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    maxDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    currentDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    catchmentAreaSqKm?: NullableFloatFieldUpdateOperationsInput | number | null
    coastlineDevelopment?: NullableFloatFieldUpdateOperationsInput | number | null
    coastlineLengthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    maxWidthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    altitudeM?: NullableFloatFieldUpdateOperationsInput | number | null
    overgrowthAreaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    areaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    waterBodyId?: IntFieldUpdateOperationsInput | number
  }

  export type PassportCreateManyInput = {
    id?: number
    invertebrates?: string | null
    mammals?: string | null
    ichthyofauna?: string | null
    waterProtectionStrip?: string | null
    waterProtectionZone?: string | null
    economicDesc?: string | null
    fisheryType?: string | null
    fishProductivity?: number | null
    volumeMinM3?: number | null
    avgDepthM?: number | null
    maxDepthM?: number | null
    currentDepthM?: number | null
    catchmentAreaSqKm?: number | null
    coastlineDevelopment?: number | null
    coastlineLengthKm?: number | null
    maxWidthKm?: number | null
    lengthKm?: number | null
    altitudeM?: number | null
    overgrowthAreaHa?: number | null
    areaHa?: number | null
    waterBodyId: number
  }

  export type PassportUpdateManyMutationInput = {
    invertebrates?: NullableStringFieldUpdateOperationsInput | string | null
    mammals?: NullableStringFieldUpdateOperationsInput | string | null
    ichthyofauna?: NullableStringFieldUpdateOperationsInput | string | null
    waterProtectionStrip?: NullableStringFieldUpdateOperationsInput | string | null
    waterProtectionZone?: NullableStringFieldUpdateOperationsInput | string | null
    economicDesc?: NullableStringFieldUpdateOperationsInput | string | null
    fisheryType?: NullableStringFieldUpdateOperationsInput | string | null
    fishProductivity?: NullableFloatFieldUpdateOperationsInput | number | null
    volumeMinM3?: NullableFloatFieldUpdateOperationsInput | number | null
    avgDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    maxDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    currentDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    catchmentAreaSqKm?: NullableFloatFieldUpdateOperationsInput | number | null
    coastlineDevelopment?: NullableFloatFieldUpdateOperationsInput | number | null
    coastlineLengthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    maxWidthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    altitudeM?: NullableFloatFieldUpdateOperationsInput | number | null
    overgrowthAreaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    areaHa?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type PassportUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    invertebrates?: NullableStringFieldUpdateOperationsInput | string | null
    mammals?: NullableStringFieldUpdateOperationsInput | string | null
    ichthyofauna?: NullableStringFieldUpdateOperationsInput | string | null
    waterProtectionStrip?: NullableStringFieldUpdateOperationsInput | string | null
    waterProtectionZone?: NullableStringFieldUpdateOperationsInput | string | null
    economicDesc?: NullableStringFieldUpdateOperationsInput | string | null
    fisheryType?: NullableStringFieldUpdateOperationsInput | string | null
    fishProductivity?: NullableFloatFieldUpdateOperationsInput | number | null
    volumeMinM3?: NullableFloatFieldUpdateOperationsInput | number | null
    avgDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    maxDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    currentDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    catchmentAreaSqKm?: NullableFloatFieldUpdateOperationsInput | number | null
    coastlineDevelopment?: NullableFloatFieldUpdateOperationsInput | number | null
    coastlineLengthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    maxWidthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    altitudeM?: NullableFloatFieldUpdateOperationsInput | number | null
    overgrowthAreaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    areaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    waterBodyId?: IntFieldUpdateOperationsInput | number
  }

  export type MeasurementCreateInput = {
    trophicStatus?: string | null
    zoobenthosGroups?: string | null
    zoobenthosTaxa?: string | null
    zooplanktonGroups?: string | null
    zooplanktonTaxa?: string | null
    phytoplanktonDev?: string | null
    overgrowthDegree?: string | null
    biogenicCompounds?: string | null
    dissolvedGases?: string | null
    turbidity?: string | null
    overgrowthPercent?: number | null
    potassiumSodium?: number | null
    hydrocarbonates?: number | null
    sulfates?: number | null
    chlorides?: number | null
    magnesium?: number | null
    calcium?: number | null
    hardness?: number | null
    salinity?: number | null
    mineralization?: number | null
    permanganateOxid?: number | null
    ph?: number | null
    recordDate?: Date | string | null
    waterBody: WaterBodyCreateNestedOneWithoutMeasurementsInput
  }

  export type MeasurementUncheckedCreateInput = {
    id?: number
    trophicStatus?: string | null
    zoobenthosGroups?: string | null
    zoobenthosTaxa?: string | null
    zooplanktonGroups?: string | null
    zooplanktonTaxa?: string | null
    phytoplanktonDev?: string | null
    overgrowthDegree?: string | null
    biogenicCompounds?: string | null
    dissolvedGases?: string | null
    turbidity?: string | null
    overgrowthPercent?: number | null
    potassiumSodium?: number | null
    hydrocarbonates?: number | null
    sulfates?: number | null
    chlorides?: number | null
    magnesium?: number | null
    calcium?: number | null
    hardness?: number | null
    salinity?: number | null
    mineralization?: number | null
    permanganateOxid?: number | null
    ph?: number | null
    recordDate?: Date | string | null
    waterBodyId: number
  }

  export type MeasurementUpdateInput = {
    trophicStatus?: NullableStringFieldUpdateOperationsInput | string | null
    zoobenthosGroups?: NullableStringFieldUpdateOperationsInput | string | null
    zoobenthosTaxa?: NullableStringFieldUpdateOperationsInput | string | null
    zooplanktonGroups?: NullableStringFieldUpdateOperationsInput | string | null
    zooplanktonTaxa?: NullableStringFieldUpdateOperationsInput | string | null
    phytoplanktonDev?: NullableStringFieldUpdateOperationsInput | string | null
    overgrowthDegree?: NullableStringFieldUpdateOperationsInput | string | null
    biogenicCompounds?: NullableStringFieldUpdateOperationsInput | string | null
    dissolvedGases?: NullableStringFieldUpdateOperationsInput | string | null
    turbidity?: NullableStringFieldUpdateOperationsInput | string | null
    overgrowthPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    potassiumSodium?: NullableFloatFieldUpdateOperationsInput | number | null
    hydrocarbonates?: NullableFloatFieldUpdateOperationsInput | number | null
    sulfates?: NullableFloatFieldUpdateOperationsInput | number | null
    chlorides?: NullableFloatFieldUpdateOperationsInput | number | null
    magnesium?: NullableFloatFieldUpdateOperationsInput | number | null
    calcium?: NullableFloatFieldUpdateOperationsInput | number | null
    hardness?: NullableFloatFieldUpdateOperationsInput | number | null
    salinity?: NullableFloatFieldUpdateOperationsInput | number | null
    mineralization?: NullableFloatFieldUpdateOperationsInput | number | null
    permanganateOxid?: NullableFloatFieldUpdateOperationsInput | number | null
    ph?: NullableFloatFieldUpdateOperationsInput | number | null
    recordDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    waterBody?: WaterBodyUpdateOneRequiredWithoutMeasurementsNestedInput
  }

  export type MeasurementUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    trophicStatus?: NullableStringFieldUpdateOperationsInput | string | null
    zoobenthosGroups?: NullableStringFieldUpdateOperationsInput | string | null
    zoobenthosTaxa?: NullableStringFieldUpdateOperationsInput | string | null
    zooplanktonGroups?: NullableStringFieldUpdateOperationsInput | string | null
    zooplanktonTaxa?: NullableStringFieldUpdateOperationsInput | string | null
    phytoplanktonDev?: NullableStringFieldUpdateOperationsInput | string | null
    overgrowthDegree?: NullableStringFieldUpdateOperationsInput | string | null
    biogenicCompounds?: NullableStringFieldUpdateOperationsInput | string | null
    dissolvedGases?: NullableStringFieldUpdateOperationsInput | string | null
    turbidity?: NullableStringFieldUpdateOperationsInput | string | null
    overgrowthPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    potassiumSodium?: NullableFloatFieldUpdateOperationsInput | number | null
    hydrocarbonates?: NullableFloatFieldUpdateOperationsInput | number | null
    sulfates?: NullableFloatFieldUpdateOperationsInput | number | null
    chlorides?: NullableFloatFieldUpdateOperationsInput | number | null
    magnesium?: NullableFloatFieldUpdateOperationsInput | number | null
    calcium?: NullableFloatFieldUpdateOperationsInput | number | null
    hardness?: NullableFloatFieldUpdateOperationsInput | number | null
    salinity?: NullableFloatFieldUpdateOperationsInput | number | null
    mineralization?: NullableFloatFieldUpdateOperationsInput | number | null
    permanganateOxid?: NullableFloatFieldUpdateOperationsInput | number | null
    ph?: NullableFloatFieldUpdateOperationsInput | number | null
    recordDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    waterBodyId?: IntFieldUpdateOperationsInput | number
  }

  export type MeasurementCreateManyInput = {
    id?: number
    trophicStatus?: string | null
    zoobenthosGroups?: string | null
    zoobenthosTaxa?: string | null
    zooplanktonGroups?: string | null
    zooplanktonTaxa?: string | null
    phytoplanktonDev?: string | null
    overgrowthDegree?: string | null
    biogenicCompounds?: string | null
    dissolvedGases?: string | null
    turbidity?: string | null
    overgrowthPercent?: number | null
    potassiumSodium?: number | null
    hydrocarbonates?: number | null
    sulfates?: number | null
    chlorides?: number | null
    magnesium?: number | null
    calcium?: number | null
    hardness?: number | null
    salinity?: number | null
    mineralization?: number | null
    permanganateOxid?: number | null
    ph?: number | null
    recordDate?: Date | string | null
    waterBodyId: number
  }

  export type MeasurementUpdateManyMutationInput = {
    trophicStatus?: NullableStringFieldUpdateOperationsInput | string | null
    zoobenthosGroups?: NullableStringFieldUpdateOperationsInput | string | null
    zoobenthosTaxa?: NullableStringFieldUpdateOperationsInput | string | null
    zooplanktonGroups?: NullableStringFieldUpdateOperationsInput | string | null
    zooplanktonTaxa?: NullableStringFieldUpdateOperationsInput | string | null
    phytoplanktonDev?: NullableStringFieldUpdateOperationsInput | string | null
    overgrowthDegree?: NullableStringFieldUpdateOperationsInput | string | null
    biogenicCompounds?: NullableStringFieldUpdateOperationsInput | string | null
    dissolvedGases?: NullableStringFieldUpdateOperationsInput | string | null
    turbidity?: NullableStringFieldUpdateOperationsInput | string | null
    overgrowthPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    potassiumSodium?: NullableFloatFieldUpdateOperationsInput | number | null
    hydrocarbonates?: NullableFloatFieldUpdateOperationsInput | number | null
    sulfates?: NullableFloatFieldUpdateOperationsInput | number | null
    chlorides?: NullableFloatFieldUpdateOperationsInput | number | null
    magnesium?: NullableFloatFieldUpdateOperationsInput | number | null
    calcium?: NullableFloatFieldUpdateOperationsInput | number | null
    hardness?: NullableFloatFieldUpdateOperationsInput | number | null
    salinity?: NullableFloatFieldUpdateOperationsInput | number | null
    mineralization?: NullableFloatFieldUpdateOperationsInput | number | null
    permanganateOxid?: NullableFloatFieldUpdateOperationsInput | number | null
    ph?: NullableFloatFieldUpdateOperationsInput | number | null
    recordDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type MeasurementUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    trophicStatus?: NullableStringFieldUpdateOperationsInput | string | null
    zoobenthosGroups?: NullableStringFieldUpdateOperationsInput | string | null
    zoobenthosTaxa?: NullableStringFieldUpdateOperationsInput | string | null
    zooplanktonGroups?: NullableStringFieldUpdateOperationsInput | string | null
    zooplanktonTaxa?: NullableStringFieldUpdateOperationsInput | string | null
    phytoplanktonDev?: NullableStringFieldUpdateOperationsInput | string | null
    overgrowthDegree?: NullableStringFieldUpdateOperationsInput | string | null
    biogenicCompounds?: NullableStringFieldUpdateOperationsInput | string | null
    dissolvedGases?: NullableStringFieldUpdateOperationsInput | string | null
    turbidity?: NullableStringFieldUpdateOperationsInput | string | null
    overgrowthPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    potassiumSodium?: NullableFloatFieldUpdateOperationsInput | number | null
    hydrocarbonates?: NullableFloatFieldUpdateOperationsInput | number | null
    sulfates?: NullableFloatFieldUpdateOperationsInput | number | null
    chlorides?: NullableFloatFieldUpdateOperationsInput | number | null
    magnesium?: NullableFloatFieldUpdateOperationsInput | number | null
    calcium?: NullableFloatFieldUpdateOperationsInput | number | null
    hardness?: NullableFloatFieldUpdateOperationsInput | number | null
    salinity?: NullableFloatFieldUpdateOperationsInput | number | null
    mineralization?: NullableFloatFieldUpdateOperationsInput | number | null
    permanganateOxid?: NullableFloatFieldUpdateOperationsInput | number | null
    ph?: NullableFloatFieldUpdateOperationsInput | number | null
    recordDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    waterBodyId?: IntFieldUpdateOperationsInput | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    login?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrder
    password?: SortOrder
    bio?: SortOrder
    mime?: SortOrder
    timestamp?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    login?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrder
    password?: SortOrder
    bio?: SortOrder
    mime?: SortOrder
    timestamp?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    login?: SortOrder
    email?: SortOrder
    avatarUrl?: SortOrder
    password?: SortOrder
    bio?: SortOrder
    mime?: SortOrder
    timestamp?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type PassportNullableScalarRelationFilter = {
    is?: PassportWhereInput | null
    isNot?: PassportWhereInput | null
  }

  export type MeasurementListRelationFilter = {
    every?: MeasurementWhereInput
    some?: MeasurementWhereInput
    none?: MeasurementWhereInput
  }

  export type MeasurementOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WaterBodyCountOrderByAggregateInput = {
    id?: SortOrder
    cadastralNumber?: SortOrder
    locationDesc?: SortOrder
    district?: SortOrder
    name?: SortOrder
    longitude?: SortOrder
    latitude?: SortOrder
    boundaries?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WaterBodyAvgOrderByAggregateInput = {
    id?: SortOrder
    longitude?: SortOrder
    latitude?: SortOrder
  }

  export type WaterBodyMaxOrderByAggregateInput = {
    id?: SortOrder
    cadastralNumber?: SortOrder
    locationDesc?: SortOrder
    district?: SortOrder
    name?: SortOrder
    longitude?: SortOrder
    latitude?: SortOrder
    boundaries?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WaterBodyMinOrderByAggregateInput = {
    id?: SortOrder
    cadastralNumber?: SortOrder
    locationDesc?: SortOrder
    district?: SortOrder
    name?: SortOrder
    longitude?: SortOrder
    latitude?: SortOrder
    boundaries?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WaterBodySumOrderByAggregateInput = {
    id?: SortOrder
    longitude?: SortOrder
    latitude?: SortOrder
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type WaterBodyScalarRelationFilter = {
    is?: WaterBodyWhereInput
    isNot?: WaterBodyWhereInput
  }

  export type PassportCountOrderByAggregateInput = {
    id?: SortOrder
    invertebrates?: SortOrder
    mammals?: SortOrder
    ichthyofauna?: SortOrder
    waterProtectionStrip?: SortOrder
    waterProtectionZone?: SortOrder
    economicDesc?: SortOrder
    fisheryType?: SortOrder
    fishProductivity?: SortOrder
    volumeMinM3?: SortOrder
    avgDepthM?: SortOrder
    maxDepthM?: SortOrder
    currentDepthM?: SortOrder
    catchmentAreaSqKm?: SortOrder
    coastlineDevelopment?: SortOrder
    coastlineLengthKm?: SortOrder
    maxWidthKm?: SortOrder
    lengthKm?: SortOrder
    altitudeM?: SortOrder
    overgrowthAreaHa?: SortOrder
    areaHa?: SortOrder
    waterBodyId?: SortOrder
  }

  export type PassportAvgOrderByAggregateInput = {
    id?: SortOrder
    fishProductivity?: SortOrder
    volumeMinM3?: SortOrder
    avgDepthM?: SortOrder
    maxDepthM?: SortOrder
    currentDepthM?: SortOrder
    catchmentAreaSqKm?: SortOrder
    coastlineDevelopment?: SortOrder
    coastlineLengthKm?: SortOrder
    maxWidthKm?: SortOrder
    lengthKm?: SortOrder
    altitudeM?: SortOrder
    overgrowthAreaHa?: SortOrder
    areaHa?: SortOrder
    waterBodyId?: SortOrder
  }

  export type PassportMaxOrderByAggregateInput = {
    id?: SortOrder
    invertebrates?: SortOrder
    mammals?: SortOrder
    ichthyofauna?: SortOrder
    waterProtectionStrip?: SortOrder
    waterProtectionZone?: SortOrder
    economicDesc?: SortOrder
    fisheryType?: SortOrder
    fishProductivity?: SortOrder
    volumeMinM3?: SortOrder
    avgDepthM?: SortOrder
    maxDepthM?: SortOrder
    currentDepthM?: SortOrder
    catchmentAreaSqKm?: SortOrder
    coastlineDevelopment?: SortOrder
    coastlineLengthKm?: SortOrder
    maxWidthKm?: SortOrder
    lengthKm?: SortOrder
    altitudeM?: SortOrder
    overgrowthAreaHa?: SortOrder
    areaHa?: SortOrder
    waterBodyId?: SortOrder
  }

  export type PassportMinOrderByAggregateInput = {
    id?: SortOrder
    invertebrates?: SortOrder
    mammals?: SortOrder
    ichthyofauna?: SortOrder
    waterProtectionStrip?: SortOrder
    waterProtectionZone?: SortOrder
    economicDesc?: SortOrder
    fisheryType?: SortOrder
    fishProductivity?: SortOrder
    volumeMinM3?: SortOrder
    avgDepthM?: SortOrder
    maxDepthM?: SortOrder
    currentDepthM?: SortOrder
    catchmentAreaSqKm?: SortOrder
    coastlineDevelopment?: SortOrder
    coastlineLengthKm?: SortOrder
    maxWidthKm?: SortOrder
    lengthKm?: SortOrder
    altitudeM?: SortOrder
    overgrowthAreaHa?: SortOrder
    areaHa?: SortOrder
    waterBodyId?: SortOrder
  }

  export type PassportSumOrderByAggregateInput = {
    id?: SortOrder
    fishProductivity?: SortOrder
    volumeMinM3?: SortOrder
    avgDepthM?: SortOrder
    maxDepthM?: SortOrder
    currentDepthM?: SortOrder
    catchmentAreaSqKm?: SortOrder
    coastlineDevelopment?: SortOrder
    coastlineLengthKm?: SortOrder
    maxWidthKm?: SortOrder
    lengthKm?: SortOrder
    altitudeM?: SortOrder
    overgrowthAreaHa?: SortOrder
    areaHa?: SortOrder
    waterBodyId?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type MeasurementCountOrderByAggregateInput = {
    id?: SortOrder
    trophicStatus?: SortOrder
    zoobenthosGroups?: SortOrder
    zoobenthosTaxa?: SortOrder
    zooplanktonGroups?: SortOrder
    zooplanktonTaxa?: SortOrder
    phytoplanktonDev?: SortOrder
    overgrowthDegree?: SortOrder
    biogenicCompounds?: SortOrder
    dissolvedGases?: SortOrder
    turbidity?: SortOrder
    overgrowthPercent?: SortOrder
    potassiumSodium?: SortOrder
    hydrocarbonates?: SortOrder
    sulfates?: SortOrder
    chlorides?: SortOrder
    magnesium?: SortOrder
    calcium?: SortOrder
    hardness?: SortOrder
    salinity?: SortOrder
    mineralization?: SortOrder
    permanganateOxid?: SortOrder
    ph?: SortOrder
    recordDate?: SortOrder
    waterBodyId?: SortOrder
  }

  export type MeasurementAvgOrderByAggregateInput = {
    id?: SortOrder
    overgrowthPercent?: SortOrder
    potassiumSodium?: SortOrder
    hydrocarbonates?: SortOrder
    sulfates?: SortOrder
    chlorides?: SortOrder
    magnesium?: SortOrder
    calcium?: SortOrder
    hardness?: SortOrder
    salinity?: SortOrder
    mineralization?: SortOrder
    permanganateOxid?: SortOrder
    ph?: SortOrder
    waterBodyId?: SortOrder
  }

  export type MeasurementMaxOrderByAggregateInput = {
    id?: SortOrder
    trophicStatus?: SortOrder
    zoobenthosGroups?: SortOrder
    zoobenthosTaxa?: SortOrder
    zooplanktonGroups?: SortOrder
    zooplanktonTaxa?: SortOrder
    phytoplanktonDev?: SortOrder
    overgrowthDegree?: SortOrder
    biogenicCompounds?: SortOrder
    dissolvedGases?: SortOrder
    turbidity?: SortOrder
    overgrowthPercent?: SortOrder
    potassiumSodium?: SortOrder
    hydrocarbonates?: SortOrder
    sulfates?: SortOrder
    chlorides?: SortOrder
    magnesium?: SortOrder
    calcium?: SortOrder
    hardness?: SortOrder
    salinity?: SortOrder
    mineralization?: SortOrder
    permanganateOxid?: SortOrder
    ph?: SortOrder
    recordDate?: SortOrder
    waterBodyId?: SortOrder
  }

  export type MeasurementMinOrderByAggregateInput = {
    id?: SortOrder
    trophicStatus?: SortOrder
    zoobenthosGroups?: SortOrder
    zoobenthosTaxa?: SortOrder
    zooplanktonGroups?: SortOrder
    zooplanktonTaxa?: SortOrder
    phytoplanktonDev?: SortOrder
    overgrowthDegree?: SortOrder
    biogenicCompounds?: SortOrder
    dissolvedGases?: SortOrder
    turbidity?: SortOrder
    overgrowthPercent?: SortOrder
    potassiumSodium?: SortOrder
    hydrocarbonates?: SortOrder
    sulfates?: SortOrder
    chlorides?: SortOrder
    magnesium?: SortOrder
    calcium?: SortOrder
    hardness?: SortOrder
    salinity?: SortOrder
    mineralization?: SortOrder
    permanganateOxid?: SortOrder
    ph?: SortOrder
    recordDate?: SortOrder
    waterBodyId?: SortOrder
  }

  export type MeasurementSumOrderByAggregateInput = {
    id?: SortOrder
    overgrowthPercent?: SortOrder
    potassiumSodium?: SortOrder
    hydrocarbonates?: SortOrder
    sulfates?: SortOrder
    chlorides?: SortOrder
    magnesium?: SortOrder
    calcium?: SortOrder
    hardness?: SortOrder
    salinity?: SortOrder
    mineralization?: SortOrder
    permanganateOxid?: SortOrder
    ph?: SortOrder
    waterBodyId?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PassportCreateNestedOneWithoutWaterBodyInput = {
    create?: XOR<PassportCreateWithoutWaterBodyInput, PassportUncheckedCreateWithoutWaterBodyInput>
    connectOrCreate?: PassportCreateOrConnectWithoutWaterBodyInput
    connect?: PassportWhereUniqueInput
  }

  export type MeasurementCreateNestedManyWithoutWaterBodyInput = {
    create?: XOR<MeasurementCreateWithoutWaterBodyInput, MeasurementUncheckedCreateWithoutWaterBodyInput> | MeasurementCreateWithoutWaterBodyInput[] | MeasurementUncheckedCreateWithoutWaterBodyInput[]
    connectOrCreate?: MeasurementCreateOrConnectWithoutWaterBodyInput | MeasurementCreateOrConnectWithoutWaterBodyInput[]
    createMany?: MeasurementCreateManyWaterBodyInputEnvelope
    connect?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
  }

  export type PassportUncheckedCreateNestedOneWithoutWaterBodyInput = {
    create?: XOR<PassportCreateWithoutWaterBodyInput, PassportUncheckedCreateWithoutWaterBodyInput>
    connectOrCreate?: PassportCreateOrConnectWithoutWaterBodyInput
    connect?: PassportWhereUniqueInput
  }

  export type MeasurementUncheckedCreateNestedManyWithoutWaterBodyInput = {
    create?: XOR<MeasurementCreateWithoutWaterBodyInput, MeasurementUncheckedCreateWithoutWaterBodyInput> | MeasurementCreateWithoutWaterBodyInput[] | MeasurementUncheckedCreateWithoutWaterBodyInput[]
    connectOrCreate?: MeasurementCreateOrConnectWithoutWaterBodyInput | MeasurementCreateOrConnectWithoutWaterBodyInput[]
    createMany?: MeasurementCreateManyWaterBodyInputEnvelope
    connect?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PassportUpdateOneWithoutWaterBodyNestedInput = {
    create?: XOR<PassportCreateWithoutWaterBodyInput, PassportUncheckedCreateWithoutWaterBodyInput>
    connectOrCreate?: PassportCreateOrConnectWithoutWaterBodyInput
    upsert?: PassportUpsertWithoutWaterBodyInput
    disconnect?: PassportWhereInput | boolean
    delete?: PassportWhereInput | boolean
    connect?: PassportWhereUniqueInput
    update?: XOR<XOR<PassportUpdateToOneWithWhereWithoutWaterBodyInput, PassportUpdateWithoutWaterBodyInput>, PassportUncheckedUpdateWithoutWaterBodyInput>
  }

  export type MeasurementUpdateManyWithoutWaterBodyNestedInput = {
    create?: XOR<MeasurementCreateWithoutWaterBodyInput, MeasurementUncheckedCreateWithoutWaterBodyInput> | MeasurementCreateWithoutWaterBodyInput[] | MeasurementUncheckedCreateWithoutWaterBodyInput[]
    connectOrCreate?: MeasurementCreateOrConnectWithoutWaterBodyInput | MeasurementCreateOrConnectWithoutWaterBodyInput[]
    upsert?: MeasurementUpsertWithWhereUniqueWithoutWaterBodyInput | MeasurementUpsertWithWhereUniqueWithoutWaterBodyInput[]
    createMany?: MeasurementCreateManyWaterBodyInputEnvelope
    set?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    disconnect?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    delete?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    connect?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    update?: MeasurementUpdateWithWhereUniqueWithoutWaterBodyInput | MeasurementUpdateWithWhereUniqueWithoutWaterBodyInput[]
    updateMany?: MeasurementUpdateManyWithWhereWithoutWaterBodyInput | MeasurementUpdateManyWithWhereWithoutWaterBodyInput[]
    deleteMany?: MeasurementScalarWhereInput | MeasurementScalarWhereInput[]
  }

  export type PassportUncheckedUpdateOneWithoutWaterBodyNestedInput = {
    create?: XOR<PassportCreateWithoutWaterBodyInput, PassportUncheckedCreateWithoutWaterBodyInput>
    connectOrCreate?: PassportCreateOrConnectWithoutWaterBodyInput
    upsert?: PassportUpsertWithoutWaterBodyInput
    disconnect?: PassportWhereInput | boolean
    delete?: PassportWhereInput | boolean
    connect?: PassportWhereUniqueInput
    update?: XOR<XOR<PassportUpdateToOneWithWhereWithoutWaterBodyInput, PassportUpdateWithoutWaterBodyInput>, PassportUncheckedUpdateWithoutWaterBodyInput>
  }

  export type MeasurementUncheckedUpdateManyWithoutWaterBodyNestedInput = {
    create?: XOR<MeasurementCreateWithoutWaterBodyInput, MeasurementUncheckedCreateWithoutWaterBodyInput> | MeasurementCreateWithoutWaterBodyInput[] | MeasurementUncheckedCreateWithoutWaterBodyInput[]
    connectOrCreate?: MeasurementCreateOrConnectWithoutWaterBodyInput | MeasurementCreateOrConnectWithoutWaterBodyInput[]
    upsert?: MeasurementUpsertWithWhereUniqueWithoutWaterBodyInput | MeasurementUpsertWithWhereUniqueWithoutWaterBodyInput[]
    createMany?: MeasurementCreateManyWaterBodyInputEnvelope
    set?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    disconnect?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    delete?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    connect?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    update?: MeasurementUpdateWithWhereUniqueWithoutWaterBodyInput | MeasurementUpdateWithWhereUniqueWithoutWaterBodyInput[]
    updateMany?: MeasurementUpdateManyWithWhereWithoutWaterBodyInput | MeasurementUpdateManyWithWhereWithoutWaterBodyInput[]
    deleteMany?: MeasurementScalarWhereInput | MeasurementScalarWhereInput[]
  }

  export type WaterBodyCreateNestedOneWithoutPassportInput = {
    create?: XOR<WaterBodyCreateWithoutPassportInput, WaterBodyUncheckedCreateWithoutPassportInput>
    connectOrCreate?: WaterBodyCreateOrConnectWithoutPassportInput
    connect?: WaterBodyWhereUniqueInput
  }

  export type WaterBodyUpdateOneRequiredWithoutPassportNestedInput = {
    create?: XOR<WaterBodyCreateWithoutPassportInput, WaterBodyUncheckedCreateWithoutPassportInput>
    connectOrCreate?: WaterBodyCreateOrConnectWithoutPassportInput
    upsert?: WaterBodyUpsertWithoutPassportInput
    connect?: WaterBodyWhereUniqueInput
    update?: XOR<XOR<WaterBodyUpdateToOneWithWhereWithoutPassportInput, WaterBodyUpdateWithoutPassportInput>, WaterBodyUncheckedUpdateWithoutPassportInput>
  }

  export type WaterBodyCreateNestedOneWithoutMeasurementsInput = {
    create?: XOR<WaterBodyCreateWithoutMeasurementsInput, WaterBodyUncheckedCreateWithoutMeasurementsInput>
    connectOrCreate?: WaterBodyCreateOrConnectWithoutMeasurementsInput
    connect?: WaterBodyWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type WaterBodyUpdateOneRequiredWithoutMeasurementsNestedInput = {
    create?: XOR<WaterBodyCreateWithoutMeasurementsInput, WaterBodyUncheckedCreateWithoutMeasurementsInput>
    connectOrCreate?: WaterBodyCreateOrConnectWithoutMeasurementsInput
    upsert?: WaterBodyUpsertWithoutMeasurementsInput
    connect?: WaterBodyWhereUniqueInput
    update?: XOR<XOR<WaterBodyUpdateToOneWithWhereWithoutMeasurementsInput, WaterBodyUpdateWithoutMeasurementsInput>, WaterBodyUncheckedUpdateWithoutMeasurementsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type PassportCreateWithoutWaterBodyInput = {
    invertebrates?: string | null
    mammals?: string | null
    ichthyofauna?: string | null
    waterProtectionStrip?: string | null
    waterProtectionZone?: string | null
    economicDesc?: string | null
    fisheryType?: string | null
    fishProductivity?: number | null
    volumeMinM3?: number | null
    avgDepthM?: number | null
    maxDepthM?: number | null
    currentDepthM?: number | null
    catchmentAreaSqKm?: number | null
    coastlineDevelopment?: number | null
    coastlineLengthKm?: number | null
    maxWidthKm?: number | null
    lengthKm?: number | null
    altitudeM?: number | null
    overgrowthAreaHa?: number | null
    areaHa?: number | null
  }

  export type PassportUncheckedCreateWithoutWaterBodyInput = {
    id?: number
    invertebrates?: string | null
    mammals?: string | null
    ichthyofauna?: string | null
    waterProtectionStrip?: string | null
    waterProtectionZone?: string | null
    economicDesc?: string | null
    fisheryType?: string | null
    fishProductivity?: number | null
    volumeMinM3?: number | null
    avgDepthM?: number | null
    maxDepthM?: number | null
    currentDepthM?: number | null
    catchmentAreaSqKm?: number | null
    coastlineDevelopment?: number | null
    coastlineLengthKm?: number | null
    maxWidthKm?: number | null
    lengthKm?: number | null
    altitudeM?: number | null
    overgrowthAreaHa?: number | null
    areaHa?: number | null
  }

  export type PassportCreateOrConnectWithoutWaterBodyInput = {
    where: PassportWhereUniqueInput
    create: XOR<PassportCreateWithoutWaterBodyInput, PassportUncheckedCreateWithoutWaterBodyInput>
  }

  export type MeasurementCreateWithoutWaterBodyInput = {
    trophicStatus?: string | null
    zoobenthosGroups?: string | null
    zoobenthosTaxa?: string | null
    zooplanktonGroups?: string | null
    zooplanktonTaxa?: string | null
    phytoplanktonDev?: string | null
    overgrowthDegree?: string | null
    biogenicCompounds?: string | null
    dissolvedGases?: string | null
    turbidity?: string | null
    overgrowthPercent?: number | null
    potassiumSodium?: number | null
    hydrocarbonates?: number | null
    sulfates?: number | null
    chlorides?: number | null
    magnesium?: number | null
    calcium?: number | null
    hardness?: number | null
    salinity?: number | null
    mineralization?: number | null
    permanganateOxid?: number | null
    ph?: number | null
    recordDate?: Date | string | null
  }

  export type MeasurementUncheckedCreateWithoutWaterBodyInput = {
    id?: number
    trophicStatus?: string | null
    zoobenthosGroups?: string | null
    zoobenthosTaxa?: string | null
    zooplanktonGroups?: string | null
    zooplanktonTaxa?: string | null
    phytoplanktonDev?: string | null
    overgrowthDegree?: string | null
    biogenicCompounds?: string | null
    dissolvedGases?: string | null
    turbidity?: string | null
    overgrowthPercent?: number | null
    potassiumSodium?: number | null
    hydrocarbonates?: number | null
    sulfates?: number | null
    chlorides?: number | null
    magnesium?: number | null
    calcium?: number | null
    hardness?: number | null
    salinity?: number | null
    mineralization?: number | null
    permanganateOxid?: number | null
    ph?: number | null
    recordDate?: Date | string | null
  }

  export type MeasurementCreateOrConnectWithoutWaterBodyInput = {
    where: MeasurementWhereUniqueInput
    create: XOR<MeasurementCreateWithoutWaterBodyInput, MeasurementUncheckedCreateWithoutWaterBodyInput>
  }

  export type MeasurementCreateManyWaterBodyInputEnvelope = {
    data: MeasurementCreateManyWaterBodyInput | MeasurementCreateManyWaterBodyInput[]
    skipDuplicates?: boolean
  }

  export type PassportUpsertWithoutWaterBodyInput = {
    update: XOR<PassportUpdateWithoutWaterBodyInput, PassportUncheckedUpdateWithoutWaterBodyInput>
    create: XOR<PassportCreateWithoutWaterBodyInput, PassportUncheckedCreateWithoutWaterBodyInput>
    where?: PassportWhereInput
  }

  export type PassportUpdateToOneWithWhereWithoutWaterBodyInput = {
    where?: PassportWhereInput
    data: XOR<PassportUpdateWithoutWaterBodyInput, PassportUncheckedUpdateWithoutWaterBodyInput>
  }

  export type PassportUpdateWithoutWaterBodyInput = {
    invertebrates?: NullableStringFieldUpdateOperationsInput | string | null
    mammals?: NullableStringFieldUpdateOperationsInput | string | null
    ichthyofauna?: NullableStringFieldUpdateOperationsInput | string | null
    waterProtectionStrip?: NullableStringFieldUpdateOperationsInput | string | null
    waterProtectionZone?: NullableStringFieldUpdateOperationsInput | string | null
    economicDesc?: NullableStringFieldUpdateOperationsInput | string | null
    fisheryType?: NullableStringFieldUpdateOperationsInput | string | null
    fishProductivity?: NullableFloatFieldUpdateOperationsInput | number | null
    volumeMinM3?: NullableFloatFieldUpdateOperationsInput | number | null
    avgDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    maxDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    currentDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    catchmentAreaSqKm?: NullableFloatFieldUpdateOperationsInput | number | null
    coastlineDevelopment?: NullableFloatFieldUpdateOperationsInput | number | null
    coastlineLengthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    maxWidthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    altitudeM?: NullableFloatFieldUpdateOperationsInput | number | null
    overgrowthAreaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    areaHa?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type PassportUncheckedUpdateWithoutWaterBodyInput = {
    id?: IntFieldUpdateOperationsInput | number
    invertebrates?: NullableStringFieldUpdateOperationsInput | string | null
    mammals?: NullableStringFieldUpdateOperationsInput | string | null
    ichthyofauna?: NullableStringFieldUpdateOperationsInput | string | null
    waterProtectionStrip?: NullableStringFieldUpdateOperationsInput | string | null
    waterProtectionZone?: NullableStringFieldUpdateOperationsInput | string | null
    economicDesc?: NullableStringFieldUpdateOperationsInput | string | null
    fisheryType?: NullableStringFieldUpdateOperationsInput | string | null
    fishProductivity?: NullableFloatFieldUpdateOperationsInput | number | null
    volumeMinM3?: NullableFloatFieldUpdateOperationsInput | number | null
    avgDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    maxDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    currentDepthM?: NullableFloatFieldUpdateOperationsInput | number | null
    catchmentAreaSqKm?: NullableFloatFieldUpdateOperationsInput | number | null
    coastlineDevelopment?: NullableFloatFieldUpdateOperationsInput | number | null
    coastlineLengthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    maxWidthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthKm?: NullableFloatFieldUpdateOperationsInput | number | null
    altitudeM?: NullableFloatFieldUpdateOperationsInput | number | null
    overgrowthAreaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    areaHa?: NullableFloatFieldUpdateOperationsInput | number | null
  }

  export type MeasurementUpsertWithWhereUniqueWithoutWaterBodyInput = {
    where: MeasurementWhereUniqueInput
    update: XOR<MeasurementUpdateWithoutWaterBodyInput, MeasurementUncheckedUpdateWithoutWaterBodyInput>
    create: XOR<MeasurementCreateWithoutWaterBodyInput, MeasurementUncheckedCreateWithoutWaterBodyInput>
  }

  export type MeasurementUpdateWithWhereUniqueWithoutWaterBodyInput = {
    where: MeasurementWhereUniqueInput
    data: XOR<MeasurementUpdateWithoutWaterBodyInput, MeasurementUncheckedUpdateWithoutWaterBodyInput>
  }

  export type MeasurementUpdateManyWithWhereWithoutWaterBodyInput = {
    where: MeasurementScalarWhereInput
    data: XOR<MeasurementUpdateManyMutationInput, MeasurementUncheckedUpdateManyWithoutWaterBodyInput>
  }

  export type MeasurementScalarWhereInput = {
    AND?: MeasurementScalarWhereInput | MeasurementScalarWhereInput[]
    OR?: MeasurementScalarWhereInput[]
    NOT?: MeasurementScalarWhereInput | MeasurementScalarWhereInput[]
    id?: IntFilter<"Measurement"> | number
    trophicStatus?: StringNullableFilter<"Measurement"> | string | null
    zoobenthosGroups?: StringNullableFilter<"Measurement"> | string | null
    zoobenthosTaxa?: StringNullableFilter<"Measurement"> | string | null
    zooplanktonGroups?: StringNullableFilter<"Measurement"> | string | null
    zooplanktonTaxa?: StringNullableFilter<"Measurement"> | string | null
    phytoplanktonDev?: StringNullableFilter<"Measurement"> | string | null
    overgrowthDegree?: StringNullableFilter<"Measurement"> | string | null
    biogenicCompounds?: StringNullableFilter<"Measurement"> | string | null
    dissolvedGases?: StringNullableFilter<"Measurement"> | string | null
    turbidity?: StringNullableFilter<"Measurement"> | string | null
    overgrowthPercent?: FloatNullableFilter<"Measurement"> | number | null
    potassiumSodium?: FloatNullableFilter<"Measurement"> | number | null
    hydrocarbonates?: FloatNullableFilter<"Measurement"> | number | null
    sulfates?: FloatNullableFilter<"Measurement"> | number | null
    chlorides?: FloatNullableFilter<"Measurement"> | number | null
    magnesium?: FloatNullableFilter<"Measurement"> | number | null
    calcium?: FloatNullableFilter<"Measurement"> | number | null
    hardness?: FloatNullableFilter<"Measurement"> | number | null
    salinity?: FloatNullableFilter<"Measurement"> | number | null
    mineralization?: FloatNullableFilter<"Measurement"> | number | null
    permanganateOxid?: FloatNullableFilter<"Measurement"> | number | null
    ph?: FloatNullableFilter<"Measurement"> | number | null
    recordDate?: DateTimeNullableFilter<"Measurement"> | Date | string | null
    waterBodyId?: IntFilter<"Measurement"> | number
  }

  export type WaterBodyCreateWithoutPassportInput = {
    cadastralNumber?: string | null
    locationDesc?: string | null
    district?: string | null
    name: string
    longitude?: number | null
    latitude?: number | null
    boundaries?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    measurements?: MeasurementCreateNestedManyWithoutWaterBodyInput
  }

  export type WaterBodyUncheckedCreateWithoutPassportInput = {
    id?: number
    cadastralNumber?: string | null
    locationDesc?: string | null
    district?: string | null
    name: string
    longitude?: number | null
    latitude?: number | null
    boundaries?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    measurements?: MeasurementUncheckedCreateNestedManyWithoutWaterBodyInput
  }

  export type WaterBodyCreateOrConnectWithoutPassportInput = {
    where: WaterBodyWhereUniqueInput
    create: XOR<WaterBodyCreateWithoutPassportInput, WaterBodyUncheckedCreateWithoutPassportInput>
  }

  export type WaterBodyUpsertWithoutPassportInput = {
    update: XOR<WaterBodyUpdateWithoutPassportInput, WaterBodyUncheckedUpdateWithoutPassportInput>
    create: XOR<WaterBodyCreateWithoutPassportInput, WaterBodyUncheckedCreateWithoutPassportInput>
    where?: WaterBodyWhereInput
  }

  export type WaterBodyUpdateToOneWithWhereWithoutPassportInput = {
    where?: WaterBodyWhereInput
    data: XOR<WaterBodyUpdateWithoutPassportInput, WaterBodyUncheckedUpdateWithoutPassportInput>
  }

  export type WaterBodyUpdateWithoutPassportInput = {
    cadastralNumber?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    boundaries?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    measurements?: MeasurementUpdateManyWithoutWaterBodyNestedInput
  }

  export type WaterBodyUncheckedUpdateWithoutPassportInput = {
    id?: IntFieldUpdateOperationsInput | number
    cadastralNumber?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    boundaries?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    measurements?: MeasurementUncheckedUpdateManyWithoutWaterBodyNestedInput
  }

  export type WaterBodyCreateWithoutMeasurementsInput = {
    cadastralNumber?: string | null
    locationDesc?: string | null
    district?: string | null
    name: string
    longitude?: number | null
    latitude?: number | null
    boundaries?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    passport?: PassportCreateNestedOneWithoutWaterBodyInput
  }

  export type WaterBodyUncheckedCreateWithoutMeasurementsInput = {
    id?: number
    cadastralNumber?: string | null
    locationDesc?: string | null
    district?: string | null
    name: string
    longitude?: number | null
    latitude?: number | null
    boundaries?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    passport?: PassportUncheckedCreateNestedOneWithoutWaterBodyInput
  }

  export type WaterBodyCreateOrConnectWithoutMeasurementsInput = {
    where: WaterBodyWhereUniqueInput
    create: XOR<WaterBodyCreateWithoutMeasurementsInput, WaterBodyUncheckedCreateWithoutMeasurementsInput>
  }

  export type WaterBodyUpsertWithoutMeasurementsInput = {
    update: XOR<WaterBodyUpdateWithoutMeasurementsInput, WaterBodyUncheckedUpdateWithoutMeasurementsInput>
    create: XOR<WaterBodyCreateWithoutMeasurementsInput, WaterBodyUncheckedCreateWithoutMeasurementsInput>
    where?: WaterBodyWhereInput
  }

  export type WaterBodyUpdateToOneWithWhereWithoutMeasurementsInput = {
    where?: WaterBodyWhereInput
    data: XOR<WaterBodyUpdateWithoutMeasurementsInput, WaterBodyUncheckedUpdateWithoutMeasurementsInput>
  }

  export type WaterBodyUpdateWithoutMeasurementsInput = {
    cadastralNumber?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    boundaries?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    passport?: PassportUpdateOneWithoutWaterBodyNestedInput
  }

  export type WaterBodyUncheckedUpdateWithoutMeasurementsInput = {
    id?: IntFieldUpdateOperationsInput | number
    cadastralNumber?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    boundaries?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    passport?: PassportUncheckedUpdateOneWithoutWaterBodyNestedInput
  }

  export type MeasurementCreateManyWaterBodyInput = {
    id?: number
    trophicStatus?: string | null
    zoobenthosGroups?: string | null
    zoobenthosTaxa?: string | null
    zooplanktonGroups?: string | null
    zooplanktonTaxa?: string | null
    phytoplanktonDev?: string | null
    overgrowthDegree?: string | null
    biogenicCompounds?: string | null
    dissolvedGases?: string | null
    turbidity?: string | null
    overgrowthPercent?: number | null
    potassiumSodium?: number | null
    hydrocarbonates?: number | null
    sulfates?: number | null
    chlorides?: number | null
    magnesium?: number | null
    calcium?: number | null
    hardness?: number | null
    salinity?: number | null
    mineralization?: number | null
    permanganateOxid?: number | null
    ph?: number | null
    recordDate?: Date | string | null
  }

  export type MeasurementUpdateWithoutWaterBodyInput = {
    trophicStatus?: NullableStringFieldUpdateOperationsInput | string | null
    zoobenthosGroups?: NullableStringFieldUpdateOperationsInput | string | null
    zoobenthosTaxa?: NullableStringFieldUpdateOperationsInput | string | null
    zooplanktonGroups?: NullableStringFieldUpdateOperationsInput | string | null
    zooplanktonTaxa?: NullableStringFieldUpdateOperationsInput | string | null
    phytoplanktonDev?: NullableStringFieldUpdateOperationsInput | string | null
    overgrowthDegree?: NullableStringFieldUpdateOperationsInput | string | null
    biogenicCompounds?: NullableStringFieldUpdateOperationsInput | string | null
    dissolvedGases?: NullableStringFieldUpdateOperationsInput | string | null
    turbidity?: NullableStringFieldUpdateOperationsInput | string | null
    overgrowthPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    potassiumSodium?: NullableFloatFieldUpdateOperationsInput | number | null
    hydrocarbonates?: NullableFloatFieldUpdateOperationsInput | number | null
    sulfates?: NullableFloatFieldUpdateOperationsInput | number | null
    chlorides?: NullableFloatFieldUpdateOperationsInput | number | null
    magnesium?: NullableFloatFieldUpdateOperationsInput | number | null
    calcium?: NullableFloatFieldUpdateOperationsInput | number | null
    hardness?: NullableFloatFieldUpdateOperationsInput | number | null
    salinity?: NullableFloatFieldUpdateOperationsInput | number | null
    mineralization?: NullableFloatFieldUpdateOperationsInput | number | null
    permanganateOxid?: NullableFloatFieldUpdateOperationsInput | number | null
    ph?: NullableFloatFieldUpdateOperationsInput | number | null
    recordDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type MeasurementUncheckedUpdateWithoutWaterBodyInput = {
    id?: IntFieldUpdateOperationsInput | number
    trophicStatus?: NullableStringFieldUpdateOperationsInput | string | null
    zoobenthosGroups?: NullableStringFieldUpdateOperationsInput | string | null
    zoobenthosTaxa?: NullableStringFieldUpdateOperationsInput | string | null
    zooplanktonGroups?: NullableStringFieldUpdateOperationsInput | string | null
    zooplanktonTaxa?: NullableStringFieldUpdateOperationsInput | string | null
    phytoplanktonDev?: NullableStringFieldUpdateOperationsInput | string | null
    overgrowthDegree?: NullableStringFieldUpdateOperationsInput | string | null
    biogenicCompounds?: NullableStringFieldUpdateOperationsInput | string | null
    dissolvedGases?: NullableStringFieldUpdateOperationsInput | string | null
    turbidity?: NullableStringFieldUpdateOperationsInput | string | null
    overgrowthPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    potassiumSodium?: NullableFloatFieldUpdateOperationsInput | number | null
    hydrocarbonates?: NullableFloatFieldUpdateOperationsInput | number | null
    sulfates?: NullableFloatFieldUpdateOperationsInput | number | null
    chlorides?: NullableFloatFieldUpdateOperationsInput | number | null
    magnesium?: NullableFloatFieldUpdateOperationsInput | number | null
    calcium?: NullableFloatFieldUpdateOperationsInput | number | null
    hardness?: NullableFloatFieldUpdateOperationsInput | number | null
    salinity?: NullableFloatFieldUpdateOperationsInput | number | null
    mineralization?: NullableFloatFieldUpdateOperationsInput | number | null
    permanganateOxid?: NullableFloatFieldUpdateOperationsInput | number | null
    ph?: NullableFloatFieldUpdateOperationsInput | number | null
    recordDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type MeasurementUncheckedUpdateManyWithoutWaterBodyInput = {
    id?: IntFieldUpdateOperationsInput | number
    trophicStatus?: NullableStringFieldUpdateOperationsInput | string | null
    zoobenthosGroups?: NullableStringFieldUpdateOperationsInput | string | null
    zoobenthosTaxa?: NullableStringFieldUpdateOperationsInput | string | null
    zooplanktonGroups?: NullableStringFieldUpdateOperationsInput | string | null
    zooplanktonTaxa?: NullableStringFieldUpdateOperationsInput | string | null
    phytoplanktonDev?: NullableStringFieldUpdateOperationsInput | string | null
    overgrowthDegree?: NullableStringFieldUpdateOperationsInput | string | null
    biogenicCompounds?: NullableStringFieldUpdateOperationsInput | string | null
    dissolvedGases?: NullableStringFieldUpdateOperationsInput | string | null
    turbidity?: NullableStringFieldUpdateOperationsInput | string | null
    overgrowthPercent?: NullableFloatFieldUpdateOperationsInput | number | null
    potassiumSodium?: NullableFloatFieldUpdateOperationsInput | number | null
    hydrocarbonates?: NullableFloatFieldUpdateOperationsInput | number | null
    sulfates?: NullableFloatFieldUpdateOperationsInput | number | null
    chlorides?: NullableFloatFieldUpdateOperationsInput | number | null
    magnesium?: NullableFloatFieldUpdateOperationsInput | number | null
    calcium?: NullableFloatFieldUpdateOperationsInput | number | null
    hardness?: NullableFloatFieldUpdateOperationsInput | number | null
    salinity?: NullableFloatFieldUpdateOperationsInput | number | null
    mineralization?: NullableFloatFieldUpdateOperationsInput | number | null
    permanganateOxid?: NullableFloatFieldUpdateOperationsInput | number | null
    ph?: NullableFloatFieldUpdateOperationsInput | number | null
    recordDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}