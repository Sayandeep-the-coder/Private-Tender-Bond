import React from 'react';
import {
  Box,
  Heading,
  Text,
  Badge,
  Stack,
  Button,
  Flex,
  Icon,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { FaCalendarAlt } from 'react-icons/fa';
import { Tender } from '../context/TenderContext';

interface TenderCardProps {
  tender: Tender;
}

const TenderCard: React.FC<TenderCardProps> = ({ tender }) => {
  const isClosed = tender.status === 'CLOSED';
  
  return (
    <Box
      w="full"
      bg="gray.900"
      boxShadow="lg"
      rounded="lg"
      p={6}
      border="1px"
      borderColor="gray.800"
      transition="all 0.3s"
    >
      <Flex justify="space-between" align="start" mb={4}>
        <Badge
          px={3}
          py={1}
          bg={isClosed ? 'red.500' : 'brand.neon'}
          color={isClosed ? 'white' : 'black'}
        >
          {tender.status}
        </Badge>
        <Text fontSize="xs" color="gray.500">
          ID: {tender.id}
        </Text>
      </Flex>

      <Heading size="md" mb={2} color="white">
        {tender.name}
      </Heading>

      <Text color="gray.400" mb={6}>
        {tender.description}
      </Text>

      <Stack direction="row" align="center" mb={6} color="gray.500" fontSize="sm" gap={2}>
        <Icon as={FaCalendarAlt} color="brand.neon" />
        <Text>Deadline: {new Date(tender.deadline).toLocaleDateString()}</Text>
      </Stack>

      <RouterLink to={`/tender/${tender.id}`}>
        <Button
            w="full"
            mt="auto"
            variant="outline"
            borderColor="gray.700"
            color="gray.300"
        >
            View Details
        </Button>
      </RouterLink>
    </Box>
  );
};

export default TenderCard;
