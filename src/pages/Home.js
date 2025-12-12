import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import FeaturedSection from '../components/FeaturedSection';

const HomeContainer = styled.div`
  min-height: 100vh;
`;

const Home = () => {
  return (
    <HomeContainer>
      <Hero />
      <FeaturedSection />
      <ProductGrid />
    </HomeContainer>
  );
};

export default Home;
