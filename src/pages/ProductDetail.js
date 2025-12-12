import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiStar, FiShoppingCart, FiArrowLeft, FiCheck, FiHeart } from 'react-icons/fi';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductDetailContainer = styled.div`
  min-height: 100vh;
  padding: 2rem 0;
`;

const ProductContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  color: #666;
  font-weight: 500;
  margin-bottom: 2rem;
  transition: color 0.3s ease;

  &:hover {
    color: #1a1a1a;
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ProductImageSection = styled.div`
  position: sticky;
  top: 100px;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 500px;
  object-fit: cover;
  border-radius: 15px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
`;

const ProductInfo = styled.div``;

const ProductCategory = styled.span`
  color: #666;
  font-size: 0.9rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
`;

const ProductName = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  margin: 1rem 0;
  color: #1a1a1a;
  line-height: 1.2;
`;

const ProductRating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const Stars = styled.div`
  display: flex;
  gap: 0.2rem;
`;

const RatingText = styled.span`
  color: #666;
  font-size: 0.9rem;
`;

const ProductPrice = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 1.5rem;
`;

const ProductDescription = styled.p`
  color: #666;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
`;

const ProductFeatures = styled.div`
  margin-bottom: 2rem;
`;

const FeaturesTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #1a1a1a;
`;

const FeaturesList = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.5rem;
`;

const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #666;
  font-size: 0.95rem;

  svg {
    color: #00aa44;
    flex-shrink: 0;
  }
`;

const ProductActions = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
`;

const QuantityButton = styled.button`
  background: #f5f5f5;
  color: #1a1a1a;
  padding: 0.75rem 1rem;
  font-weight: 600;
  transition: background 0.3s ease;

  &:hover {
    background: #e0e0e0;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const QuantityInput = styled.input`
  width: 60px;
  text-align: center;
  padding: 0.75rem 0.5rem;
  border: none;
  font-weight: 600;
`;

const AddToCartButton = styled.button`
  background: #1a1a1a;
  color: white;
  padding: 0.75rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  flex: 1;
  justify-content: center;

  &:hover:not(:disabled) {
    background: #333;
    transform: translateY(-2px);
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const WishlistButton = styled.button`
  background: transparent;
  color: ${props => props.isWishlisted ? '#ff4444' : '#1a1a1a'};
  border: none;
  padding: 0.75rem;
  border-radius: 8px;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    color: #ff4444;
    transform: scale(1.1);
  }
`;

const StockStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  font-weight: 500;
  color: ${props => props.inStock ? '#00aa44' : '#ff4444'};
`;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <ProductDetailContainer>
        <ProductContent>
          <h1>Product not found</h1>
        </ProductContent>
      </ProductDetailContainer>
    );
  }

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleWishlistToggle = () => {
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
    <ProductDetailContainer>
      <ProductContent>
        <BackButton onClick={() => navigate(-1)}>
          <FiArrowLeft />
          Back to Products
        </BackButton>

        <ProductGrid>
          <ProductImageSection>
            <ProductImage src={product.image} alt={product.name} />
          </ProductImageSection>

          <ProductInfo>
            <ProductCategory>{product.category}</ProductCategory>
            <ProductName>{product.name}</ProductName>
            
            <ProductRating>
              <Stars>{renderStars(product.rating)}</Stars>
              <RatingText>({product.rating} out of 5)</RatingText>
            </ProductRating>

            <ProductPrice>₹{product.price}</ProductPrice>

            <StockStatus inStock={product.inStock}>
              <FiCheck />
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </StockStatus>

            <ProductDescription>{product.description}</ProductDescription>

            <ProductFeatures>
              <FeaturesTitle>Key Features</FeaturesTitle>
              <FeaturesList>
                {product.features.map((feature, index) => (
                  <FeatureItem key={index}>
                    <FiCheck />
                    {feature}
                  </FeatureItem>
                ))}
              </FeaturesList>
            </ProductFeatures>

            <ProductActions>
              <QuantitySelector>
                <QuantityButton 
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  -
                </QuantityButton>
                <QuantityInput 
                  type="number" 
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Math.min(10, parseInt(e.target.value) || 1)))}
                />
                <QuantityButton 
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= 10}
                >
                  +
                </QuantityButton>
              </QuantitySelector>

              <AddToCartButton 
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                <FiShoppingCart />
                Add to Cart
              </AddToCartButton>

              <WishlistButton 
                onClick={handleWishlistToggle}
                isWishlisted={isInWishlist(product.id)}
              >
                <FiHeart />
              </WishlistButton>
            </ProductActions>
          </ProductInfo>
        </ProductGrid>
      </ProductContent>
    </ProductDetailContainer>
  );
};

export default ProductDetail;
