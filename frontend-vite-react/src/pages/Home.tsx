import React from 'react';
import {
  Box,
  Heading,
  Text,
  Button,
  Container,
  SimpleGrid,
  Stack,
  Icon,
  Flex,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { FaShieldAlt, FaGavel, FaFileContract, FaNetworkWired } from 'react-icons/fa';

const Feature = ({ title, text, icon }: { title: string; text: string; icon: any }) => {
  return (
    <Stack
      bg="gray.900"
      p={8}
      rounded="lg"
      border="1px"
      borderColor="gray.800"
      transition="all 0.3s"
      gap={4}
    >
      <Flex
        w={16}
        h={16}
        align="center"
        justify="center"
        color="brand.neon"
        rounded="full"
        bg="rgba(57, 255, 20, 0.1)"
        mb={4}
      >
        <Icon as={icon} w={8} h={8} />
      </Flex>
      <Text fontWeight={600} fontSize="xl" color="white">{title}</Text>
      <Text color="gray.400">{text}</Text>
    </Stack>
  );
};

const Home: React.FC = () => {
  return (
    <Box>
      {/* Hero Section */}
      <Box
        bg="black"
        position="relative"
        overflow="hidden"
        py={20}
      >
        {/* Background Glow */}
        <Box
          position="absolute"
          top="-20%"
          left="50%"
          transform="translateX(-50%)"
          width="600px"
          height="600px"
          bg="brand.neon"
          opacity="0.1"
          filter="blur(100px)"
          borderRadius="full"
          zIndex={0}
        />
        
        <Container maxW="container.xl" position="relative" zIndex={1}>
          <Stack gap={8} align="center" textAlign="center">
            <Heading
              as="h1"
              size="4xl"
              fontWeight="extrabold"
              lineHeight="1.2"
              letterSpacing="tight"
              color="white"
            >
              Privacy-Preserving <br /> Tender Registry
            </Heading>
            <Text fontSize="xl" color="gray.400" maxW="2xl">
              Secure, transparent, and private bidding for construction projects using Midnight's zero-knowledge technology.
            </Text>
            <Stack direction={{ base: 'column', md: 'row' }} gap={4} mt={8}>
              <RouterLink to="/tenders">
                <Button
                  size="lg"
                  variant="solid"
                  bg="brand.neon"
                  color="black"
                  px={10}
                  h={14}
                >
                  View Active Tenders
                </Button>
              </RouterLink>
              <RouterLink to="/admin">
                <Button
                  size="lg"
                  variant="outline"
                  borderColor="brand.neon"
                  color="brand.neon"
                  px={10}
                  h={14}
                >
                  Admin Panel
                </Button>
              </RouterLink>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxW="container.xl" py={20}>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={10}>
          <Feature
            icon={FaShieldAlt}
            title="Private Submission"
            text="Bid amounts remain completely shielded until the tender officially closes."
          />
          <Feature
            icon={FaGavel}
            title="Fair Selection"
            text="Transparent winner selection process verifiable by all participants."
          />
          <Feature
            icon={FaFileContract}
            title="Tamper-Proof"
            text="All records are immutably stored, ensuring history cannot be altered."
          />
          <Feature
            icon={FaNetworkWired}
            title="Decentralized"
            text="Built on Midnight blockchain technology effectively utilizing ZK-Snarks."
          />
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default Home;
