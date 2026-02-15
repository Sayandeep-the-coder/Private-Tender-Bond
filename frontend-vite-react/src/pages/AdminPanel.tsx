import React, { useState } from 'react';
import {
  Box,
  Heading,
  Container,
  Input,
  Button,
  Stack,
  Badge,
  Flex,
  Text,
} from '@chakra-ui/react';
import { useTenders } from '../context/TenderContext';

const AdminPanel: React.FC = () => {
  const { addTender, tenders, closeTender, selectWinner } = useTenders();
  
  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');

  const handleCreateTender = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !deadline) return;

    addTender({
      name,
      description,
      deadline: new Date(deadline).toISOString(),
    });

    alert('Tender Created Successfully');

    setName('');
    setDescription('');
    setDeadline('');
  };

  const handleClose = (id: string) => {
    closeTender(id);
    alert('Tender Closed');
  };

  const handleSelectWinner = (tenderId: string, winner: string) => {
    selectWinner(tenderId, winner);
    alert('Winner Announced');
  };

  return (
    <Container maxW="container.xl" py={10}>
      <Flex justify="space-between" align="center" mb={10}>
        <Heading size="xl" color="white">Admin Panel</Heading>
        <Badge bg="purple.500" color="white" p={2} rounded="md">ADMIN MODE</Badge>
      </Flex>

      <Stack gap={10}>
            <Box maxW="container.md" bg="gray.900" p={8} rounded="lg" border="1px" borderColor="gray.800">
                <Heading size="md" mb={6} color="white">Create New Tender</Heading>
              <form onSubmit={handleCreateTender}>
                <Stack gap={6}>
                  <Box>
                    <Text mb={2} color="gray.400" fontSize="sm">Project Name</Text>
                    <Input 
                      value={name} 
                      onChange={(e) => setName(e.target.value)} 
                      bg="black"
                      border="1px"
                      borderColor="gray.700"
                      color="white"
                    />
                  </Box>

                  <Box>
                    <Text mb={2} color="gray.400" fontSize="sm">Description</Text>
                    <Input 
                      value={description} 
                      onChange={(e) => setDescription(e.target.value)} 
                      bg="black"
                      border="1px"
                      borderColor="gray.700"
                      color="white"
                    />
                  </Box>

                  <Box>
                    <Text mb={2} color="gray.400" fontSize="sm">Deadline</Text>
                    <Input 
                      type="datetime-local" 
                      value={deadline} 
                      onChange={(e) => setDeadline(e.target.value)} 
                      bg="black"
                      border="1px"
                      borderColor="gray.700"
                      color="white"
                    />
                  </Box>

                  <Button type="submit" variant="solid" bg="brand.neon" color="black" size="lg" w="full">
                    Create New Tender
                  </Button>
                </Stack>
              </form>
            </Box>

             <Box bg="gray.900" rounded="lg" border="1px" borderColor="gray.800" overflowX="auto" p={6}>
                <Heading size="md" mb={6} color="white">Manage Tenders</Heading>
                <Stack gap={4}>
                  {tenders.map((tender) => (
                    <Flex key={tender.id} justify="space-between" align="center" p={4} bg="black" rounded="md" border="1px" borderColor="gray.800">
                       <Box>
                          <Text color="white" fontWeight="bold">{tender.name}</Text>
                          <Badge bg={tender.status === 'OPEN' ? 'green.500' : 'red.500'} color="white" size="xs">{tender.status}</Badge>
                          <Text color="gray.500" fontSize="xs" mt={1}>{tender.bids.length} Bids</Text>
                       </Box>
                       <Box>
                        {tender.status === 'OPEN' ? (
                          <Button size="sm" onClick={() => handleClose(tender.id)} variant="outline" color="red.500" borderColor="red.500">
                            Close Tender
                          </Button>
                        ) : (
                           !tender.winner ? (
                             <Stack direction="row" gap={2}>
                               {tender.bids.map((bid, i) => (
                                 <Button key={i} size="xs" onClick={() => handleSelectWinner(tender.id, bid.bidder)}>
                                   Pick {bid.bidder.substr(0,4)}
                                 </Button>
                               ))}
                             </Stack>
                           ) : (
                             <Text color="brand.neon" fontSize="sm">Winner Picked</Text>
                           )
                        )}
                       </Box>
                    </Flex>
                  ))}
                </Stack>
            </Box>
      </Stack>
    </Container>
  );
};

export default AdminPanel;
