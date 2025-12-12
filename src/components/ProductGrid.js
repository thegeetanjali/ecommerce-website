import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FiStar, FiShoppingCart, FiHeart } from 'react-icons/fi';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductsContainer = styled.section`
  padding: 5rem 0;
  background: white;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const ProductsContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #1a1a1a;
`;


const ProductsGrid = styled.div`
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  gap: 2rem;
  width: 100%;
  padding-bottom: 1rem;
  scrollbar-width: thin;
  scrollbar-color: #888 #f1f1f1;
  
  &::-webkit-scrollbar {
    height: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 4px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 4px;
  }
  
  & > * {
    flex: 0 0 auto;
    width: 300px;
  }
  
  @media (max-width: 768px) {
    & > * {
      width: 280px;
    }
  }
`;

const ProductCard = styled(motion.div)`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 520px;

  @media (max-width: 768px) {
    min-height: auto;
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
  }
`;

const ProductImage = styled.div`
  width: 100%;
  height: 250px;
  background-image: url(${props => props.src});
  background-size: cover;
  background-position: center;
  position: relative;
`;

const ProductBadge = styled.div`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: ${props => props.outOfStock ? '#ff4444' : '#00aa44'};
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 600;
`;

const ProductInfo = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const ProductCategory = styled.span`
  color: #666;
  font-size: 0.9rem;
  font-weight: 500;
`;

const ProductName = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0.5rem 0;
  color: #1a1a1a;
`;

const ProductDescription = styled.p`
  color: #666;
  font-size: 0.9rem;
  line-height: 1.5;
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  min-height: 63px;
`;

const ProductRating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

const Stars = styled.div`
  display: flex;
  gap: 0.2rem;
`;

const RatingText = styled.span`
  color: #666;
  font-size: 0.9rem;
`;

const ProductFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid #f0f0f0;
`;

const ProductPrice = styled.span`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;
`;

const ProductActions = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
`;

const AddToCartButton = styled.button`
  background: #1a1a1a;
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 25px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  opacity: ${props => props.disabled ? 0.5 : 1};
  min-width: 140px;
  white-space: nowrap;
  font-size: 0.9rem;

  &:hover:not(:disabled) {
    background: #333;
    transform: translateY(-2px);
  }
`;

const WishlistButton = styled.button`
  background: none;
  border: none;
  color: ${props => props.isWishlisted ? '#ff4444' : '#666'};
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  border-radius: 50%;
  background: ${props => props.isWishlisted ? 'rgba(255, 68, 68, 0.1)' : 'transparent'};

  &:hover {
    color: #ff4444;
    transform: scale(1.1);
  }
`;

const ViewMoreButton = styled(Link)`
  display: inline-block;
  margin-top: 3rem;
  padding: 0.8rem 2.5rem;
  font-size: 1rem;
  font-weight: 600;
  color: #1a1a1a;
  background: transparent;
  border: 2px solid #1a1a1a;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  text-align: center;
  
  &:hover {
    background: #1a1a1a;
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`;

const ProductGrid = () => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  
  const filteredProducts = products;

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleWishlistToggle = (product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FiStar key={i} fill="#ffd700" color="#ffd700" />);
    }

    if (hasHalfStar) {
      stars.push(<FiStar key="half" color="#ffd700" />);
    }

    return stars;
  };

  return (
    <ProductsContainer id="products">
      <ProductsContent>
        <SectionHeader>
          <SectionTitle>Featured Products</SectionTitle>
        </SectionHeader>

        <ProductsGrid>
          {filteredProducts.slice(0, 3).map((product, index) => (
            <ProductCard
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link to={`/product/${product.id}`}>
                <ProductImage src={product.image}>
                  <ProductBadge outOfStock={!product.inStock}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </ProductBadge>
                </ProductImage>
              </Link>
              
              <ProductInfo>
                <ProductCategory>{product.category}</ProductCategory>
                <ProductName>{product.name}</ProductName>
                <ProductDescription>{product.description}</ProductDescription>
                
                <ProductRating>
                  <Stars>{renderStars(product.rating)}</Stars>
                  <RatingText>({product.rating})</RatingText>
                </ProductRating>
                
                <ProductFooter>
                  <ProductPrice>₹{product.price}</ProductPrice>
                  <ProductActions>
                    <AddToCartButton
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.inStock}
                    >
                      <FiShoppingCart />
                      Add to Cart
                    </AddToCartButton>
                    <WishlistButton
                      onClick={() => handleWishlistToggle(product)}
                      isWishlisted={isInWishlist(product.id)}
                    >
                      <FiHeart />
                    </WishlistButton>
                  </ProductActions>
                </ProductFooter>
              </ProductInfo>
            </ProductCard>
          ))}
        </ProductsGrid>
        
        <div style={{ display: 'flex', justifyContent: 'center', width: '100%', marginTop: '2rem' }}>
          <ViewMoreButton to="/products">
            View All Products
          </ViewMoreButton>
        </div>
      </ProductsContent>
    </ProductsContainer>
  );
};

export default ProductGrid;
