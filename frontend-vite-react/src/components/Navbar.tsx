import React from 'react';
import {
  Box,
  Flex,
  Heading,
  Button,
  Stack,
  Container,
  Text,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';
import { FaWallet } from 'react-icons/fa';

const Navbar: React.FC = () => {
  const { isConnected, connectWallet, disconnectWallet, walletAddress } = useWallet();

  return (
    <Box
      bg="black"
      borderBottom="1px"
      borderBottomColor="gray.800"
      position="sticky"
      top={0}
      zIndex={100}
    >
      <Container maxW="container.xl">
        <Flex h={16} alignItems="center" justifyContent="space-between">
          <RouterLink to="/">
            <Heading size="md" color="brand.neon">
              Private Tender Bond
            </Heading>
          </RouterLink>

          <Flex alignItems="center">
            <Stack direction="row" gap={8} mr={8} display={{ base: 'none', md: 'flex' }}>
              <RouterLink to="/">
                <Text fontWeight="medium" _hover={{ color: 'brand.neon' }}>Home</Text>
              </RouterLink>
              <RouterLink to="/tenders">
                <Text fontWeight="medium" _hover={{ color: 'brand.neon' }}>Active Tenders</Text>
              </RouterLink>
              <RouterLink to="/admin">
                <Text fontWeight="medium" _hover={{ color: 'brand.neon' }}>Admin Panel</Text>
              </RouterLink>
            </Stack>

            {isConnected ? (
              <Button
                variant="outline"
                onClick={disconnectWallet}
                borderColor="brand.neon"
                color="brand.neon"
                size="sm"
              >
                <FaWallet style={{ marginRight: '8px' }} />
                {walletAddress?.substring(0, 6)}...{walletAddress?.substring(walletAddress.length - 4)}
              </Button>
            ) : (
              <Button
                onClick={connectWallet}
                variant="solid"
                bg="brand.neon"
                color="black"
                size="sm"
              >
                <FaWallet style={{ marginRight: '8px' }} />
                Connect Wallet
              </Button>
            )}
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
};

export default Navbar;
