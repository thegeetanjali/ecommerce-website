import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

const HeroContainer = styled.section`
  min-height: 80vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  position: relative;
  overflow: hidden;
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  z-index: 2;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }
`;

const HeroText = styled.div`
  h1 {
    font-size: 3.5rem;
    font-weight: 700;
    line-height: 1.1;
    margin-bottom: 1.5rem;
    letter-spacing: -0.02em;

    @media (max-width: 768px) {
      font-size: 2.5rem;
    }
  }

  p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    opacity: 0.9;
    line-height: 1.6;
  }
`;

const CTAButton = styled(Link)`
  display: inline-block;
  background: white;
  color: #1a1a1a;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
  }
`;

const HeroImage = styled.div`
  position: relative;
  height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    height: 300px;
  }
`;

const ProductShowcase = styled.div`
  position: relative;
  width: 100%;
  max-width: 450px;
  height: 320px;
  overflow: hidden;
  border-radius: 15px;
`;

const ProductCarousel = styled.div`
  display: flex;
  width: ${props => props.totalCards * 100}%;
  height: 100%;
  transform: translateX(-${props => props.currentIndex * (100 / props.totalCards)}%);
  transition: transform 0.5s ease-in-out;
`;

const CarouselIndicators = styled.div`
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  z-index: 10;
`;

const Indicator = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${props => props.active ? '#ffd700' : 'rgba(255, 255, 255, 0.5)'};
  cursor: pointer;
  transition: all 0.3s ease;
`;

const ProductCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-align: center;
  position: relative;
  overflow: hidden;
  width: ${props => 100 / props.totalCards}%;
  flex-shrink: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;

  h3 {
    font-size: 1.4rem;
    margin-bottom: 0.8rem;
    margin-top: 0.8rem;
    font-weight: 600;
  }

  p {
    font-size: 1.8rem;
    font-weight: 600;
    color: #ffd700;
    margin: 0;
  }
`;

const ProductImage = styled.div`
  width: 100%;
  height: 120px;
  background-image: url(${props => props.src});
  background-size: cover;
  background-position: center;
  border-radius: 10px;
  margin-bottom: 0.8rem;
`;

const SaleBadge = styled.div`
  position: absolute;
  top: 0.8rem;
  right: 0.8rem;
  background: #ff4444;
  color: white;
  padding: 0.4rem 0.8rem;
  border-radius: 12px;
  font-size: 0.9rem;
  font-weight: 600;
`;

const PriceContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const OriginalPrice = styled.span`
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.6);
  text-decoration: line-through;
`;

const BackgroundShape = styled.div`
  position: absolute;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  ${props => props.position}
  z-index: 1;
`;

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8
      }
    }
  };

  // Featured products for hero section with sale information
  const featuredProducts = [
    {
      ...products[0], // Premium Wireless Headphones
      salePrice: 1490,
      discount: "17% OFF",
      isNewLaunch: true
    },
    {
      ...products[1], // Smart Fitness Watch
      salePrice: 3290,
      discount: "18% OFF",
      isNewLaunch: true
    },
    {
      ...products[2], // Portable Bluetooth Speaker
      salePrice: 1590,
      discount: "20% OFF",
      isNewLaunch: false
    },
    {
      ...products[3], // Premium Phone Case
      salePrice: 139,
      discount: "20% OFF",
      isNewLaunch: false
    }
  ];

  // Auto-scroll functionality
  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === featuredProducts.length - 1 ? 0 : prevIndex + 1
        );
      }, 1500); // Change slide every 1.5 seconds

      return () => clearInterval(interval);
    }
  }, [isPaused, featuredProducts.length]);

  const handleIndicatorClick = (index) => {
    setCurrentIndex(index);
  };

  const handleMouseEnter = () => {
    setIsPaused(true);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
  };

  return (
    <HeroContainer>
      <BackgroundShape position="top: -150px; right: -150px;" />
      <BackgroundShape position="bottom: -150px; left: -150px;" />
      
      <HeroContent>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <HeroText>
            <motion.h1 variants={itemVariants}>
              Discover Premium Products
            </motion.h1>
            <motion.p variants={itemVariants}>
              Experience the finest collection of curated products designed for the modern lifestyle. Quality, style, and innovation in every purchase.
            </motion.p>
            <motion.div variants={itemVariants}>
              <CTAButton to="/products">
                Shop Now
              </CTAButton>
            </motion.div>
          </HeroText>
        </motion.div>

        <HeroImage>
          <ProductShowcase
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <ProductCarousel 
              currentIndex={currentIndex} 
              totalCards={featuredProducts.length}
            >
              {featuredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  totalCards={featuredProducts.length}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  <ProductImage src={product.image} />
                  <SaleBadge>{product.discount}</SaleBadge>
                  <h3>{product.name}</h3>
                  <PriceContainer>
                    <OriginalPrice>₹{product.price}</OriginalPrice>
                    <p>₹{product.salePrice}</p>
                  </PriceContainer>
                </ProductCard>
              ))}
            </ProductCarousel>
            
            <CarouselIndicators>
              {featuredProducts.map((_, index) => (
                <Indicator
                  key={index}
                  active={index === currentIndex}
                  onClick={() => handleIndicatorClick(index)}
                />
              ))}
            </CarouselIndicators>
          </ProductShowcase>
        </HeroImage>
      </HeroContent>
    </HeroContainer>
  );
};

export default Hero;
