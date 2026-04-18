export const monadTestnet = {
  id: 10143,
  name: 'Monad Testnet',
  nativeCurrency: {
    name: 'MON',
    symbol: 'MON',
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ['https://testnet-rpc.monad.xyz'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Monad Explorer',
      url: 'https://monad-testnet.socialscan.io',
    },
  },
  rpcUrl: 'https://testnet-rpc.monad.xyz',
}

export const contractAddresses = {
  medicationRegistry: '0xB59B471d7C7c347fBCa0E89276FD07b298298daD',
  participantRegistry: '0xCBC6509c0Aa13F26585D066c79dA6850dF1ccD41',
  inventoryManager: '0x7E13EBD3E8FD47F1069BcBF2c45BB16c18ad6217',
}

export const onchainLinks = {
  network: 'Monad Testnet',
  explorerBaseUrl: 'https://monad-testnet.socialscan.io',
  contractUrls: {
    medicationRegistry: 'https://monad-testnet.socialscan.io/address/0xB59B471d7C7c347fBCa0E89276FD07b298298daD',
    participantRegistry: 'https://monad-testnet.socialscan.io/address/0xCBC6509c0Aa13F26585D066c79dA6850dF1ccD41',
    inventoryManager: 'https://monad-testnet.socialscan.io/address/0x7E13EBD3E8FD47F1069BcBF2c45BB16c18ad6217',
  },
  deployTxUrl: '',
}
