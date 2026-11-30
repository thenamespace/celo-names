// Expiry comes from the indexer as unix seconds. The L2 registry has no grace
// period: once expired, ownerOf returns zero, renew() reverts with
// SubnameDoesNotExist, and anyone can register the label again.
export const isNameExpired = (expiry: string): boolean =>
  Number(expiry) * 1000 <= Date.now();
