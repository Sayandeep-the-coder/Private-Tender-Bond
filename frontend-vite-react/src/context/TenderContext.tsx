import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useWallet } from './WalletContext';


// We need to know the deployed contract address. 
// In a real app, this comes from config or a registry.
// For now, we'll use a placeholder or let the user input it if needed.
const CONTRACT_ADDRESS = 'REPLACE_WITH_DEPLOYED_CONTRACT_ADDRESS';

export interface Tender {
  id: string;
  name: string;
  description: string;
  deadline: string;
  status: 'OPEN' | 'CLOSED';
  winner?: string;
  bids: Bid[];
}

export interface Bid {
  bidder: string;
  amount: number;
  timestamp: string;
}

interface TenderContextType {
  tenders: Tender[];
  addTender: (tender: Omit<Tender, 'id' | 'status' | 'bids'>) => Promise<void>;
  closeTender: (id: string) => Promise<void>;
  submitBid: (tenderId: string, bid: Omit<Bid, 'timestamp'>) => Promise<void>;
  selectWinner: (tenderId: string, winner: string) => Promise<void>;
  getTenderById: (id: string) => Tender | undefined;
}

const TenderContext = createContext<TenderContextType | undefined>(undefined);

export const TenderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { wallet } = useWallet();
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [ptbContract, setPtbContract] = useState<any | null>(null);

  useEffect(() => {
    console.log("Using contract address:", CONTRACT_ADDRESS);
    if (wallet && CONTRACT_ADDRESS !== 'REPLACE_WITH_DEPLOYED_CONTRACT_ADDRESS') {
      // In a real app, this is where we'd fetch and set the contract
      // const contract = await wallet.fetchContract(CONTRACT_ADDRESS);
      // setPtbContract(contract);
    }
  }, [wallet]);

  const addTender = async (tenderData: Omit<Tender, 'id' | 'status' | 'bids'>) => {
    // In this specific contract, deploying a NEW contract instance effectively "Adds a Tender".
    // We would call the deploy logic here.
    console.log("Mock deploy new tender:", tenderData);
    
    // For UI demo purposes, we keep the local state update so the UI still works
    const newTender: Tender = {
      ...tenderData,
      id: Math.random().toString(36).substr(2, 9),
      status: 'OPEN',
      bids: []
    };
    setTenders(prev => [newTender, ...prev]);
  };

  const closeTender = async (id: string) => {
    if (!wallet || !ptbContract) {
      console.warn("Wallet or Contract not ready");
      // Fallback for demo
      setTenders(prev => prev.map(t => t.id === id ? { ...t, status: 'CLOSED' } : t));
      return;
    }

    try {
      await ptbContract.callTx.closeTender();
      // await tx.submit(); // in real Midnight JS
      console.log("Closed tender on chain");
    } catch (e) {
      console.error("Failed to close tender", e);
    }
  };

  const submitBid = async (tenderId: string, bidData: Omit<Bid, 'timestamp'>) => {
      if (!wallet || !ptbContract) {
       console.warn("Wallet or Contract not ready");
        // Fallback for demo
        setTenders(prev => prev.map(t => {
            if (t.id === tenderId) {
                return {
                ...t,
                bids: [...t.bids, { ...bidData, timestamp: new Date().toISOString() }]
                };
            }
            return t;
        }));
        return;
      }

      try {
          await ptbContract.callTx.submitBond(BigInt(bidData.amount), new Uint8Array(32)); // Mock args
          console.log("Submitted bid on chain");
      } catch (e) {
          console.error("Failed to submit bid", e);
      }
  };

  const selectWinner = async (tenderId: string, winner: string) => {
     if (!wallet || !ptbContract) {
       console.warn("Wallet or Contract not ready");
        // Fallback for demo
        setTenders(prev => prev.map(t => t.id === tenderId ? { ...t, status: 'CLOSED', winner } : t));
        return;
      }
      
      try {
          // const tx = await ptbContract.callTx.selectWinner(...);
          console.log("Selected winner on chain");
      } catch (e) {
           console.error("Failed to select winner", e);
      }
  };

  const getTenderById = (id: string) => tenders.find(t => t.id === id);

  return (
    <TenderContext.Provider value={{ tenders, addTender, closeTender, submitBid, selectWinner, getTenderById }}>
      {children}
    </TenderContext.Provider>
  );
};

export const useTenders = (): TenderContextType => {
  const context = useContext(TenderContext);
  if (!context) {
    throw new Error('useTenders must be used within a TenderProvider');
  }
  return context;
};
