import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const FeaturedContainer = styled.section`
  padding: 5rem 0;
  background: #f8f9fa;
`;

const FeaturedContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  text-align: center;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #1a1a1a;
`;

const SectionSubtitle = styled.p`
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 3rem;
  justify-items: center;
  
  /* Mobile - Single column */
  @media (max-width: 767px) {
    grid-template-columns: 1fr;
    gap: 1.2rem;
    max-width: 350px;
    margin: 3rem auto 0;
  }
  
  /* Tablet - 2 columns */
  @media (min-width: 768px) and (max-width: 1023px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
    max-width: 600px;
    margin: 3rem auto 0;
  }
  
  /* Small Desktop - 2 columns with more space */
  @media (min-width: 1024px) and (max-width: 1199px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.8rem;
    max-width: 650px;
    margin: 3rem auto 0;
  }
  
  /* Medium Desktop - 4 columns in a row */
  @media (min-width: 1200px) and (max-width: 1599px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem;
    max-width: 1000px;
    margin: 3rem auto 0;
  }
  
  /* Large Desktop - 4 columns with more spacing */
  @media (min-width: 1600px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 2rem;
    max-width: 1200px;
    margin: 3rem auto 0;
  }
`;

const FeatureCard = styled(motion.div)`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.08);
  text-align: center;
  transition: transform 0.3s ease;
  width: 100%;
  max-width: 280px;

  &:hover {
    transform: translateY(-3px);
  }
  
  /* Responsive padding adjustments */
  @media (max-width: 767px) {
    padding: 1.2rem;
    max-width: 100%;
  }
  
  @media (min-width: 1200px) {
    padding: 1.8rem;
    min-height: 220px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  
  @media (min-width: 1600px) {
    padding: 2rem;
    min-height: 240px;
  }
`;

const FeatureIcon = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 0.8rem;
  font-size: 1.3rem;
  color: white;
  
  @media (min-width: 1200px) {
    width: 55px;
    height: 55px;
    font-size: 1.4rem;
    margin-bottom: 1rem;
  }
  
  @media (min-width: 1600px) {
    width: 60px;
    height: 60px;
    font-size: 1.5rem;
  }
`;

const FeatureTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.8rem;
  color: #1a1a1a;
  
  @media (min-width: 1200px) {
    font-size: 1.2rem;
    margin-bottom: 0.9rem;
  }
  
  @media (min-width: 1600px) {
    font-size: 1.3rem;
  }
`;

const FeatureDescription = styled.p`
  color: #666;
  line-height: 1.5;
  font-size: 0.9rem;
  
  @media (min-width: 1200px) {
    font-size: 0.95rem;
    line-height: 1.6;
  }
  
  @media (min-width: 1600px) {
    font-size: 1rem;
  }
`;

const FeaturedSection = () => {
  const features = [
    {
      icon: '🚚',
      title: 'Free Shipping',
      description: 'Free shipping on all orders over ₹50. Fast and reliable delivery to your doorstep.'
    },
    {
      icon: '🔒',
      title: 'Secure Payment',
      description: 'Your payment information is protected with bank-level security encryption.'
    },
    {
      icon: '↩️',
      title: '30-Day Returns',
      description: 'Not satisfied? Return your purchase within 30 days for a full refund.'
    },
    {
      icon: '🎧',
      title: '24/7 Support',
      description: 'Our customer support team is available around the clock to help you.'
    }
  ];

  return (
    <FeaturedContainer>
      <FeaturedContent>
        <SectionTitle>Why Choose Denvick Enterprises?</SectionTitle>
        <SectionSubtitle>
          We're committed to providing you with the best shopping experience possible
        </SectionSubtitle>
        
        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <FeatureIcon>{feature.icon}</FeatureIcon>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </FeaturedContent>
    </FeaturedContainer>
  );
};

export default FeaturedSection;
