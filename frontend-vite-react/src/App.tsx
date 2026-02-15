import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Box } from '@chakra-ui/react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ActiveTenders from './pages/ActiveTenders';
import TenderDetails from './pages/TenderDetails';
import AdminPanel from './pages/AdminPanel';

const App: React.FC = () => {
  return (
    <Box minH="100vh" display="flex" flexDirection="column">
      <Navbar />
      <Box flex="1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tenders" element={<ActiveTenders />} />
          <Route path="/tender/:id" element={<TenderDetails />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </Box>
    </Box>
  );
};

export default App;
