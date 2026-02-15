import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Heading,
  Container,
  Text,
  Badge,
  Stack,
  Flex,
  Icon,
  Separator,
  SimpleGrid,
  Button,
} from '@chakra-ui/react';
import { FaClock, FaChevronRight, FaTrophy } from 'react-icons/fa';
import { useTenders } from '../context/TenderContext';
import { useWallet } from '../context/WalletContext';
import BidForm from '../components/BidForm';

const TenderDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTenderById, submitBid } = useTenders();
  const { walletAddress } = useWallet();
  
  const tender = id ? getTenderById(id) : undefined;

  if (!tender) {
    return (
      <Container maxW="container.md" py={20} textAlign="center">
        <Heading size="lg" color="white">Tender not found</Heading>
        <Button onClick={() => navigate('/tenders')} mt={4} variant="outline">Back to Tenders</Button>
      </Container>
    );
  }

  const handleBidSubmit = (amount: number) => {
    if (walletAddress) {
      submitBid(tender.id, { bidder: walletAddress, amount });
      alert('Bid Submitted Successfully!');
    }
  };

  return (
    <Container maxW="container.xl" py={10}>
       <Flex gap='8px' align="center" mb={8} color="gray.500" fontSize="sm">
          <Text cursor="pointer" onClick={() => navigate('/')}>Home</Text>
          <FaChevronRight size={10} />
          <Text cursor="pointer" onClick={() => navigate('/tenders')}>Tenders</Text>
          <FaChevronRight size={10} />
          <Text color="brand.neon">Details</Text>
      </Flex>

      <SimpleGrid columns={{ base: 1, lg: 3 }} gap={10}>
        <Box gridColumn={{ lg: 'span 2' }}>
          <Box bg="gray.900" p={8} rounded="lg" border="1px" borderColor="gray.800" shadow="lg">
            <Flex justify="space-between" align="start" mb={6}>
              <Heading size="xl" color="white">{tender.name}</Heading>
              <Badge
                px={4}
                py={2}
                bg={tender.status === 'CLOSED' ? 'red.500' : 'brand.neon'}
                color={tender.status === 'CLOSED' ? 'white' : 'black'}
                fontSize="sm"
                rounded="full"
              >
                {tender.status}
              </Badge>
            </Flex>

            <Stack direction="row" gap={6} mb={8} color="gray.400">
              <Flex align="center">
                <Icon as={FaClock} mr={2} color="brand.neon" />
                <Text>Deadline: {new Date(tender.deadline).toLocaleString()}</Text>
              </Flex>
              <Flex align="center">
                <Text fontWeight="bold">ID:</Text>
                <Text ml={2} fontFamily="monospace">{tender.id}</Text>
              </Flex>
            </Stack>

            <Separator borderColor="gray.800" mb={8} />

            <Heading size="md" mb={4} color="white">Project Description</Heading>
            <Text color="gray.300" fontSize="lg" lineHeight="1.6" mb={8}>
              {tender.description}
            </Text>

            {tender.status === 'CLOSED' && tender.winner && (
               <Box bg="rgba(57, 255, 20, 0.1)" p={6} rounded="lg" border="1px" borderColor="brand.neon">
                 <Flex align="center" mb={2}>
                   <Icon as={FaTrophy} color="brand.neon" w={6} h={6} mr={3} />
                   <Heading size="md" color="white">Winning Bid Selected</Heading>
                 </Flex>
                 <Text color="brand.neon" fontSize="lg" fontWeight="bold">
                   Winner: {tender.winner}
                 </Text>
               </Box>
            )}
          </Box>
        </Box>

        <Box>
          {tender.status === 'OPEN' ? (
            <BidForm tenderId={tender.id} onSubmit={handleBidSubmit} />
          ) : (
             <Box bg="gray.900" p={8} rounded="lg" border="1px" borderColor="gray.800" textAlign="center">
               <Heading size="md" color="gray.500" mb={2}>Bidding Closed</Heading>
               <Text color="gray.500">This tender is no longer accepting bids.</Text>
             </Box>
          )}
        </Box>
      </SimpleGrid>
    </Container>
  );
};

export default TenderDetails;
