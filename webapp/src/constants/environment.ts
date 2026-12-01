// Environment configuration
export const ENV = {
  INDEXER_URL: import.meta.env.VITE_INDEXER_URL || 'https://celo-indexer-reader.namespace.ninja',
  PARENT_NAME: import.meta.env.PARENT_NAME || "celo.eth",
  RPC_URL: import.meta.env.VITE_RPC_URL || 'https://rpc.namespace.ninja',
  MAX_SELF_CLAIM_COUNT: import.meta.env.MAX_SELF_CLAIM_COUNT ? Number(import.meta.env.MAX_SELF_CLAIM_COUNT) : 1,
  SET_DEFAULT_IMAGE_RECORDS: import.meta.env.SET_DEFAULT_IMAGE_RECORDS ? Boolean(import.meta.env.SET_DEFAULT_IMAGE_RECORDS) : true
} as const;
