import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiTrash2, FiShoppingCart, FiHeart } from 'react-icons/fi';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const WishlistContainer = styled.div`
  min-height: 100vh;
  padding: 2rem 0;
  background: #f8f9fa;
`;

const WishlistContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const WishlistHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const WishlistTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const WishlistSubtitle = styled.p`
  color: #666;
  font-size: 1.1rem;
`;

const WishlistGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
`;

const WishlistItem = styled(motion.div)`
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

const ItemImage = styled.div`
  width: 100%;
  height: 200px;
  background-image: url(${props => props.src});
  background-size: cover;
  background-position: center;
  position: relative;
`;

const RemoveButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.9);
  color: #ff4444;
  border: none;
  border-radius: 50%;
  width: 35px;
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #ff4444;
    color: white;
    transform: scale(1.1);
  }
`;

const ItemInfo = styled.div`
  padding: 1.5rem;
`;

const ItemName = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const ItemCategory = styled.span`
  color: #666;
  font-size: 0.9rem;
  font-weight: 500;
`;

const ItemPrice = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin: 1rem 0;
`;

const ItemActions = styled.div`
  display: flex;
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
  flex: 1;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background: #333;
    transform: translateY(-2px);
  }
`;

const ViewProductButton = styled(Link)`
  background: transparent;
  color: #1a1a1a;
  border: 1px solid #1a1a1a;
  padding: 0.75rem 1rem;
  border-radius: 25px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  text-decoration: none;

  &:hover {
    background: #1a1a1a;
    color: white;
  }
`;

const EmptyWishlist = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const EmptyWishlistIcon = styled.div`
  font-size: 4rem;
  color: #ccc;
  margin-bottom: 1rem;
`;

const EmptyWishlistTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 1rem;
`;

const EmptyWishlistText = styled.p`
  color: #666;
  margin-bottom: 2rem;
`;

const ShopButton = styled(Link)`
  display: inline-block;
  background: #1a1a1a;
  color: white;
  padding: 1rem 2rem;
  border-radius: 25px;
  font-weight: 600;
  transition: background 0.3s ease;
  text-decoration: none;

  &:hover {
    background: #333;
  }
`;

const Wishlist = () => {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleRemoveFromWishlist = (productId) => {
    removeFromWishlist(productId);
  };

  if (items.length === 0) {
    return (
      <WishlistContainer>
        <WishlistContent>
          <WishlistHeader>
            <WishlistTitle>Your Wishlist</WishlistTitle>
            <WishlistSubtitle>Your wishlist is empty</WishlistSubtitle>
          </WishlistHeader>
          
          <EmptyWishlist>
            <EmptyWishlistIcon>
              <FiHeart />
            </EmptyWishlistIcon>
            <EmptyWishlistTitle>Your wishlist is empty</EmptyWishlistTitle>
            <EmptyWishlistText>
              Save items you love to your wishlist and shop them later.
            </EmptyWishlistText>
            <ShopButton to="/">Start Shopping</ShopButton>
          </EmptyWishlist>
        </WishlistContent>
      </WishlistContainer>
    );
  }

  return (
    <WishlistContainer>
      <WishlistContent>
        <WishlistHeader>
          <WishlistTitle>Your Wishlist</WishlistTitle>
          <WishlistSubtitle>{items.length} item{items.length !== 1 ? 's' : ''} in your wishlist</WishlistSubtitle>
        </WishlistHeader>

        <WishlistGrid>
          {items.map((item) => (
            <WishlistItem
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ItemImage src={item.image}>
                <RemoveButton onClick={() => handleRemoveFromWishlist(item.id)}>
                  <FiTrash2 />
                </RemoveButton>
              </ItemImage>
              
              <ItemInfo>
                <ItemCategory>{item.category}</ItemCategory>
                <ItemName>{item.name}</ItemName>
                <ItemPrice>${item.price}</ItemPrice>
                
                <ItemActions>
                  <AddToCartButton onClick={() => handleAddToCart(item)}>
                    <FiShoppingCart />
                    Add to Cart
                  </AddToCartButton>
                  <ViewProductButton to={`/product/${item.id}`}>
                    View
                  </ViewProductButton>
                </ItemActions>
              </ItemInfo>
            </WishlistItem>
          ))}
        </WishlistGrid>
      </WishlistContent>
    </WishlistContainer>
  );
};

export default Wishlist;
