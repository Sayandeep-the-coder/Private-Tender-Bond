import './globals';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { ChakraProvider } from '@chakra-ui/react';
import { BrowserRouter } from 'react-router-dom';
import theme from './theme';
import App from './App';
import { WalletProvider } from './context/WalletContext';
import { TenderProvider } from './context/TenderContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ChakraProvider value={theme}>
      <WalletProvider>
        <TenderProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </TenderProvider>
      </WalletProvider>
    </ChakraProvider>
  </React.StrictMode>
);
