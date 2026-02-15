import React from 'react';
import {
  Box,
  Heading,
  Container,
  SimpleGrid,
  Text,
  Input,
  Stack,
} from '@chakra-ui/react';
import { FaSearch } from 'react-icons/fa';
import { useTenders } from '../context/TenderContext';
import TenderCard from '../components/TenderCard';

const ActiveTenders: React.FC = () => {
  const { tenders } = useTenders();

  return (
    <Container maxW="container.xl" py={10}>
      <Stack gap={8}>
        <Box textAlign="center" mb={8}>
          <Heading size="2xl" mb={4} color="white">
            Active Tenders
          </Heading>
          <Text color="gray.400" fontSize="lg">
            Browse and bid on open construction projects.
          </Text>
        </Box>

        <Box maxW="md" mx="auto" position="relative">
             <Input 
                placeholder="Search tenders..." 
                bg="gray.900" 
                border="1px" 
                borderColor="gray.800" 
                color="white"
                pl={10}
                size="lg"
              />
              <Box position="absolute" left={3} top="50%" transform="translateY(-50%)">
                <FaSearch color="gray" />
              </Box>
        </Box>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={8} pt={8}>
          {tenders.map((tender) => (
            <TenderCard key={tender.id} tender={tender} />
          ))}
        </SimpleGrid>

        {tenders.length === 0 && (
          <Box textAlign="center" py={20}>
            <Text color="gray.500" fontSize="xl">No active tenders found.</Text>
          </Box>
        )}
      </Stack>
    </Container>
  );
};

export default ActiveTenders;
