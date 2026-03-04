import React, { SVGProps } from 'react';
import Bitcoin from '@/public/images/bitcoin.svg';
import Ethereum from '@/public/images/ethereum.svg';
import Tether from '@/public/images/tether.svg';
import Naira from '@/public/images/naira.svg';
import Solana from '@/public/images/solana.svg';
import BNB from '@/public/images/bnb.svg';
import Tron from '@/public/images/trx.svg';
import USDC from '@/public/images/usdc.svg';

type DetailsMap = Record<
  CoinType,
  {
    coinNetwork: string;
    CoinLogo: React.FC<SVGProps<SVGElement>>;
    imageUrl: string;
    iconUrl: string;
  }
>;

export const getCoinDetails = (coin?: CoinType | Uppercase<CoinType>) => {
  const detailsMap: DetailsMap = {
    btc: {
      CoinLogo: Bitcoin,
      coinNetwork: 'Bitcoin',
      imageUrl: '/images/bitcoin.svg',
      iconUrl: '/images/btc-logo.svg',
    },
    eth: {
      CoinLogo: Ethereum,
      coinNetwork: 'Ethereum',
      imageUrl: '/images/ethereum.svg',
      iconUrl: '/images/eth-logo.svg',
    },
    usdt: {
      CoinLogo: Tether,
      coinNetwork: 'Tether',
      imageUrl: '/images/tether.svg',
      iconUrl: '/images/usdt-logo.svg',
    },
    ngn: {
      CoinLogo: Naira,
      coinNetwork: 'Naira',
      imageUrl: '/images/naira.svg',
      iconUrl: '/images/naira.svg',
    },
    sol: {
      CoinLogo: Solana,
      coinNetwork: 'Solana',
      imageUrl: '/images/solana.svg',
      iconUrl: '/images/solana.svg',
    },
    bnb: {
      CoinLogo: BNB,
      coinNetwork: 'BNB Smart Chain',
      imageUrl: '/images/bnb.svg',
      iconUrl: '/images/bnb.svg',
    },
    trx: {
      CoinLogo: Tron,
      coinNetwork: 'Tron',
      imageUrl: '/images/trx.svg',
      iconUrl: '/images/trx.svg',
    },
    usdc: {
      CoinLogo: USDC,
      coinNetwork: 'USDC Coin',
      imageUrl: '/images/usdc.svg',
      iconUrl: '/images/usdc.svg',
    },
  };

  return (
    detailsMap[coin?.toLowerCase() as CoinType] || { CoinLogo: Tether, coinNetwork: 'Invalid Coin' }
  );
};
