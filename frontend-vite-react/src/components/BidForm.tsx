import React, { useState } from 'react';
import {
  Box,
  Button,
  Input,
  Checkbox,
  Text,
  VStack,
} from '@chakra-ui/react';
import { useWallet } from '../context/WalletContext';

interface BidFormProps {
  tenderId: string;
  onSubmit: (amount: number) => void;
}

const BidForm: React.FC<BidFormProps> = ({ tenderId, onSubmit }) => {
  const [amount, setAmount] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { isConnected } = useWallet();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      alert('Wallet not connected. Please connect your wallet to submit a bid.');
      return;
    }

    if (!amount || isNaN(Number(amount))) {
      alert('Invalid amount. Please enter a valid bid amount.');
      return;
    }

    setIsSubmitting(true);
    // Simulate network delay
    setTimeout(() => {
      onSubmit(Number(amount));
      setIsSubmitting(false);
      setAmount('');
      setIsConfirmed(false);
    }, 1500);
  };

  return (
    <Box
      as="form"
      onSubmit={handleSubmit}
      bg="gray.900"
      p={6}
      rounded="lg"
      border="1px"
      borderColor="gray.800"
    >
      <VStack gap={4} align="stretch">
        <Text fontSize="xl" fontWeight="bold" color="white">
          Submit Private Bid
        </Text>
        
        <Box>
          <Text mb={2} color="gray.400" fontSize="sm" fontWeight="medium">Bid Amount (USD)</Text>
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter your bid amount"
            bg="black"
            border="1px"
            borderColor="gray.700"
            color="white"
          />
        </Box>

        <Checkbox.Root
          checked={isConfirmed}
          onCheckedChange={(e) => setIsConfirmed(!!e.checked)}
        >
            <Checkbox.HiddenInput />
            <Checkbox.Control />
            <Checkbox.Label color="gray.400" ml={2}>I agree to submit this as a final, binding bid.</Checkbox.Label>
        </Checkbox.Root>

        <Button
          type="submit"
          loading={isSubmitting}
          disabled={!isConfirmed || !amount}
          w="full"
          variant="solid"
          bg="brand.neon"
          color="black"
          size="lg"
          mt={2}
        >
          Submit Private Bid
        </Button>
      </VStack>
    </Box>
  );
};

export default BidForm;
