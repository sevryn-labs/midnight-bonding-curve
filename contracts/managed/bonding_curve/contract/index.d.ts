import type * as __compactRuntime from '@midnight-ntwrk/compact-runtime';

export type Witnesses<PS> = {
  calculateCost(context: __compactRuntime.WitnessContext<Ledger, PS>,
                slope_0: bigint,
                s_old_0: bigint,
                s_new_0: bigint): [PS, bigint];
  callerAddress(context: __compactRuntime.WitnessContext<Ledger, PS>): [PS, Uint8Array];
}

export type ImpureCircuits<PS> = {
  buy(context: __compactRuntime.CircuitContext<PS>,
      n_0: bigint,
      maxCost_0: bigint): __compactRuntime.CircuitResults<PS, []>;
  sell(context: __compactRuntime.CircuitContext<PS>,
       n_0: bigint,
       minRefund_0: bigint): __compactRuntime.CircuitResults<PS, []>;
  transfer(context: __compactRuntime.CircuitContext<PS>,
           to_0: Uint8Array,
           amount_0: bigint): __compactRuntime.CircuitResults<PS, []>;
  approve(context: __compactRuntime.CircuitContext<PS>,
          spender_0: Uint8Array,
          amount_0: bigint): __compactRuntime.CircuitResults<PS, []>;
  transferFrom(context: __compactRuntime.CircuitContext<PS>,
               tokenOwner_0: Uint8Array,
               to_0: Uint8Array,
               amount_0: bigint): __compactRuntime.CircuitResults<PS, []>;
  pause(context: __compactRuntime.CircuitContext<PS>): __compactRuntime.CircuitResults<PS, []>;
  unpause(context: __compactRuntime.CircuitContext<PS>): __compactRuntime.CircuitResults<PS, []>;
  transferOwnership(context: __compactRuntime.CircuitContext<PS>,
                    newOwner_0: Uint8Array): __compactRuntime.CircuitResults<PS, []>;
  getPrice(context: __compactRuntime.CircuitContext<PS>): __compactRuntime.CircuitResults<PS, bigint>;
  getSpotCost(context: __compactRuntime.CircuitContext<PS>, n_0: bigint): __compactRuntime.CircuitResults<PS, bigint>;
  getSpotRefund(context: __compactRuntime.CircuitContext<PS>, n_0: bigint): __compactRuntime.CircuitResults<PS, bigint>;
  quoteBuy(context: __compactRuntime.CircuitContext<PS>, n_0: bigint): __compactRuntime.CircuitResults<PS, bigint>;
  quoteSell(context: __compactRuntime.CircuitContext<PS>, n_0: bigint): __compactRuntime.CircuitResults<PS, bigint>;
  getSupply(context: __compactRuntime.CircuitContext<PS>): __compactRuntime.CircuitResults<PS, bigint>;
  getReserve(context: __compactRuntime.CircuitContext<PS>): __compactRuntime.CircuitResults<PS, bigint>;
  balanceOf(context: __compactRuntime.CircuitContext<PS>, account_0: Uint8Array): __compactRuntime.CircuitResults<PS, bigint>;
  allowance(context: __compactRuntime.CircuitContext<PS>,
            tokenOwner_0: Uint8Array,
            spender_0: Uint8Array): __compactRuntime.CircuitResults<PS, bigint>;
}

export type PureCircuits = {
}

export type Circuits<PS> = {
  buy(context: __compactRuntime.CircuitContext<PS>,
      n_0: bigint,
      maxCost_0: bigint): __compactRuntime.CircuitResults<PS, []>;
  sell(context: __compactRuntime.CircuitContext<PS>,
       n_0: bigint,
       minRefund_0: bigint): __compactRuntime.CircuitResults<PS, []>;
  transfer(context: __compactRuntime.CircuitContext<PS>,
           to_0: Uint8Array,
           amount_0: bigint): __compactRuntime.CircuitResults<PS, []>;
  approve(context: __compactRuntime.CircuitContext<PS>,
          spender_0: Uint8Array,
          amount_0: bigint): __compactRuntime.CircuitResults<PS, []>;
  transferFrom(context: __compactRuntime.CircuitContext<PS>,
               tokenOwner_0: Uint8Array,
               to_0: Uint8Array,
               amount_0: bigint): __compactRuntime.CircuitResults<PS, []>;
  pause(context: __compactRuntime.CircuitContext<PS>): __compactRuntime.CircuitResults<PS, []>;
  unpause(context: __compactRuntime.CircuitContext<PS>): __compactRuntime.CircuitResults<PS, []>;
  transferOwnership(context: __compactRuntime.CircuitContext<PS>,
                    newOwner_0: Uint8Array): __compactRuntime.CircuitResults<PS, []>;
  getPrice(context: __compactRuntime.CircuitContext<PS>): __compactRuntime.CircuitResults<PS, bigint>;
  getSpotCost(context: __compactRuntime.CircuitContext<PS>, n_0: bigint): __compactRuntime.CircuitResults<PS, bigint>;
  getSpotRefund(context: __compactRuntime.CircuitContext<PS>, n_0: bigint): __compactRuntime.CircuitResults<PS, bigint>;
  quoteBuy(context: __compactRuntime.CircuitContext<PS>, n_0: bigint): __compactRuntime.CircuitResults<PS, bigint>;
  quoteSell(context: __compactRuntime.CircuitContext<PS>, n_0: bigint): __compactRuntime.CircuitResults<PS, bigint>;
  getSupply(context: __compactRuntime.CircuitContext<PS>): __compactRuntime.CircuitResults<PS, bigint>;
  getReserve(context: __compactRuntime.CircuitContext<PS>): __compactRuntime.CircuitResults<PS, bigint>;
  balanceOf(context: __compactRuntime.CircuitContext<PS>, account_0: Uint8Array): __compactRuntime.CircuitResults<PS, bigint>;
  allowance(context: __compactRuntime.CircuitContext<PS>,
            tokenOwner_0: Uint8Array,
            spender_0: Uint8Array): __compactRuntime.CircuitResults<PS, bigint>;
}

export type Ledger = {
  readonly totalSupply: bigint;
  readonly reserveBalance: bigint;
  readonly curveSlope: bigint;
  readonly paused: boolean;
  readonly owner: Uint8Array;
  readonly supplyCap: bigint;
  balances: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: Uint8Array): boolean;
    lookup(key_0: Uint8Array): bigint;
    [Symbol.iterator](): Iterator<[Uint8Array, bigint]>
  };
  allowances: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: Uint8Array): boolean;
    lookup(key_0: Uint8Array): {
      isEmpty(): boolean;
      size(): bigint;
      member(key_1: Uint8Array): boolean;
      lookup(key_1: Uint8Array): bigint;
      [Symbol.iterator](): Iterator<[Uint8Array, bigint]>
    }
  };
}

export type ContractReferenceLocations = any;

export declare const contractReferenceLocations : ContractReferenceLocations;

export declare class Contract<PS = any, W extends Witnesses<PS> = Witnesses<PS>> {
  witnesses: W;
  circuits: Circuits<PS>;
  impureCircuits: ImpureCircuits<PS>;
  constructor(witnesses: W);
  initialState(context: __compactRuntime.ConstructorContext<PS>,
               initialSlope_0: bigint,
               initialOwner_0: Uint8Array,
               cap_0: bigint): __compactRuntime.ConstructorResult<PS>;
}

export declare function ledger(state: __compactRuntime.StateValue | __compactRuntime.ChargedState): Ledger;
export declare const pureCircuits: PureCircuits;
