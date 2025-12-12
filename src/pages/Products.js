import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiStar, FiShoppingCart, FiHeart, FiSearch } from 'react-icons/fi';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductsContainer = styled.div`
  min-height: 100vh;
  padding: 2rem 0;
  background: #f8f9fa;
`;

const ProductsContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const PageTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #1a1a1a;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const PageSubtitle = styled.p`
  font-size: 1.2rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
`;

const FilterSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
  gap: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

const FilterTabs = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const FilterTab = styled.button`
  padding: 0.5rem 1.5rem;
  border-radius: 25px;
  background: ${props => props.active ? '#1a1a1a' : 'white'};
  color: ${props => props.active ? 'white' : '#666'};
  border: 1px solid ${props => props.active ? '#1a1a1a' : '#e0e0e0'};
  font-weight: 500;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.active ? '#1a1a1a' : '#f5f5f5'};
  }
`;

const SearchContainer = styled.div`
  position: relative;
  max-width: 300px;
  width: 100%;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 3rem;
  border: 1px solid #e0e0e0;
  border-radius: 25px;
  font-size: 1rem;
  transition: border-color 0.3s ease;

  &:focus {
    border-color: #1a1a1a;
    outline: none;
  }
`;

const SearchIcon = styled(FiSearch)`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #666;
  font-size: 1.2rem;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const ProductCard = styled(motion.div)`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  position: relative;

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
`;

const ProductPrice = styled.span`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;
`;

const ProductActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const AddToCartButton = styled.button`
  background: #1a1a1a;
  color: white;
  border: none;
  padding: 0.75rem 1rem;
  border-radius: 25px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  opacity: ${props => props.disabled ? 0.5 : 1};
  flex: 1;

  &:hover:not(:disabled) {
    background: #333;
    transform: translateY(-2px);
  }
`;

const WishlistButton = styled.button`
  background: transparent;
  color: ${props => props.isWishlisted ? '#ff4444' : '#1a1a1a'};
  border: none;
  padding: 0.75rem;
  border-radius: 50%;
  font-size: 1.2rem;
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

const NoResults = styled.div`
  text-align: center;
  padding: 3rem;
  color: #666;
  font-size: 1.1rem;
`;

const Products = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const categories = ['All', 'Electronics', 'Accessories'];
  
  const filteredProducts = products.filter(product => {
    const matchesCategory = activeFilter === 'All' || product.category === activeFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
    <ProductsContainer>
      <ProductsContent>
        <PageHeader>
          <PageTitle>Our Products</PageTitle>
          <PageSubtitle>
            Discover our complete collection of premium products designed for the modern lifestyle
          </PageSubtitle>
        </PageHeader>

        <FilterSection>
          <FilterTabs>
            {categories.map(category => (
              <FilterTab
                key={category}
                active={activeFilter === category}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </FilterTab>
            ))}
          </FilterTabs>
          
          <SearchContainer>
            <SearchIcon />
            <SearchInput
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchContainer>
        </FilterSection>

        {filteredProducts.length === 0 ? (
          <NoResults>
            No products found matching your criteria. Try adjusting your filters or search term.
          </NoResults>
        ) : (
          <ProductsGrid>
            {filteredProducts.map((product, index) => (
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
        )}
      </ProductsContent>
    </ProductsContainer>
  );
};

export default Products;
