export enum HgtpNetwork {
  MAINNET = "mainnet",
  INTEGRATIONNET = "integrationnet",
  TESTNET = "testnet",
  MAINNET_1 = "mainnet1",
}

export const NetworkNames: Record<HgtpNetwork, string> = {
  [HgtpNetwork.MAINNET]: "Mainnet",
  [HgtpNetwork.INTEGRATIONNET]: "Integrationnet",
  [HgtpNetwork.TESTNET]: "Testnet",
  [HgtpNetwork.MAINNET_1]: "Mainnet (Old)",
};

export const isHgtpNetwork = (network: any): network is HgtpNetwork =>
  Object.values(HgtpNetwork).includes(network);

export const NetworkEpochInSeconds = 65;

export const DelegatedStakeNetworkLockHours: Record<HgtpNetwork, number> = {
  // A withdrawal is released one epoch after it is accepted.
  [HgtpNetwork.MAINNET]: NetworkEpochInSeconds / 3600, // 1 epoch
  [HgtpNetwork.INTEGRATIONNET]: 1 * 24, // 1 Day
  [HgtpNetwork.TESTNET]: 1, // 1 Hour
  [HgtpNetwork.MAINNET_1]: NetworkEpochInSeconds / 3600, // 1 epoch
};
