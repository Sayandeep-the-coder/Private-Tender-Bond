export class Contract {
    static ledger(state: any): any { throw new Error('Not implemented'); }
}
export const ledger = {
    ZswapSecretKeys: { fromSeed: (seed: any) => seed },
    DustSecretKey: { fromSeed: (seed: any) => seed },
};
