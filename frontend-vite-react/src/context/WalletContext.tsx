import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { type ConnectedAPI, type Configuration } from '@midnight-ntwrk/dapp-connector-api';

interface WalletContextType {
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  walletAddress: string | null;
  isConnected: boolean;
  wallet: ConnectedAPI | null;
  uriconfig: Configuration | undefined;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [wallet, setWallet] = useState<ConnectedAPI | null>(null);
  const [uriconfig, setUriConfig] = useState<Configuration | undefined>(undefined);

  useEffect(() => {
    const init = async () => {
      const midnight = (window as any).midnight;
      if (midnight && midnight.mnLace) {
        try {
          const api = await midnight.mnLace.enable();
          setWallet(api);
        } catch (e) {
          console.error('Failed to auto-enable wallet:', e);
        }
      }
    };
    init();
  }, []);

  const connectWallet = async () => {
    try {
      const midnight = (window as any).midnight;
      if (!midnight || !midnight.mnLace) {
        alert('Midnight Lace wallet not found. Please install it.');
        return;
      }

      const api = await midnight.mnLace.enable();
      setWallet(api);
      
      const state = await api.state();
      if (state.address) {
        setWalletAddress(state.address);
      }
      
      const config = await api.serviceUriConfig();
      setUriConfig(config);

    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
    setWallet(null);
    setUriConfig(undefined);
  };

  return (
    <WalletContext.Provider 
      value={{ 
        connectWallet, 
        disconnectWallet, 
        walletAddress, 
        isConnected: !!walletAddress,
        wallet,
        uriconfig
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = (): WalletContextType => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};
