import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const CartContainer = styled.div`
  min-height: 100vh;
  padding: 2rem 0;
  background: #f8f9fa;
`;

const CartContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const CartHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const CartTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const CartSubtitle = styled.p`
  color: #666;
  font-size: 1.1rem;
`;

const CartGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const CartItems = styled.div`
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const CartItem = styled(motion.div)`
  display: grid;
  grid-template-columns: 100px 1fr auto;
  gap: 1rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 480px) {
    grid-template-columns: 80px 1fr;
    gap: 1rem;
  }
`;

const ItemImage = styled.img`
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 10px;

  @media (max-width: 480px) {
    width: 80px;
    height: 80px;
  }
`;

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const ItemName = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
`;

const ItemPrice = styled.span`
  font-size: 1.2rem;
  font-weight: 600;
  color: #1a1a1a;
`;

const ItemControls = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1rem;

  @media (max-width: 480px) {
    grid-column: 1 / -1;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
`;

const QuantityButton = styled.button`
  background: #f5f5f5;
  color: #1a1a1a;
  padding: 0.5rem;
  font-weight: 600;
  transition: background 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: #e0e0e0;
  }
`;

const QuantityDisplay = styled.span`
  padding: 0.5rem 1rem;
  font-weight: 600;
  min-width: 50px;
  text-align: center;
`;

const RemoveButton = styled.button`
  background: #ff4444;
  color: white;
  padding: 0.5rem;
  border-radius: 6px;
  transition: background 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: #cc3333;
  }
`;

const CartSummary = styled.div`
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  height: fit-content;
  position: sticky;
  top: 100px;
`;

const SummaryTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: #1a1a1a;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  color: #666;
`;

const SummaryTotal = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 1.2rem;
  font-weight: 700;
  color: #1a1a1a;
  padding-top: 1rem;
  border-top: 1px solid #f0f0f0;
  margin-bottom: 2rem;
`;

const CheckoutButton = styled.button`
  width: 100%;
  background: #1a1a1a;
  color: white;
  padding: 1rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: background 0.3s ease;

  &:hover {
    background: #333;
  }
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const EmptyCartIcon = styled.div`
  font-size: 4rem;
  color: #ccc;
  margin-bottom: 1rem;
`;

const EmptyCartTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 1rem;
`;

const EmptyCartText = styled.p`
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

  &:hover {
    background: #333;
  }
`;

const Cart = () => {
  const { items, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();

  const subtotal = getCartTotal();
  const shipping = subtotal > 50 ? 0 : 10;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <CartContainer>
        <CartContent>
          <CartHeader>
            <CartTitle>Your Cart</CartTitle>
            <CartSubtitle>Your shopping cart is empty</CartSubtitle>
          </CartHeader>
          
          <EmptyCart>
            <EmptyCartIcon>
              <FiShoppingBag />
            </EmptyCartIcon>
            <EmptyCartTitle>Your cart is empty</EmptyCartTitle>
            <EmptyCartText>
              Looks like you haven't added any items to your cart yet.
            </EmptyCartText>
            <ShopButton to="/">Start Shopping</ShopButton>
          </EmptyCart>
        </CartContent>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <CartContent>
        <CartHeader>
          <CartTitle>Your Cart</CartTitle>
          <CartSubtitle>{items.length} item{items.length !== 1 ? 's' : ''} in your cart</CartSubtitle>
        </CartHeader>

        <CartGrid>
          <CartItems>
            {items.map((item) => (
              <CartItem
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <ItemImage src={item.image} alt={item.name} />
                
                <ItemInfo>
                  <ItemName>{item.name}</ItemName>
                  <ItemPrice>${item.price}</ItemPrice>
                </ItemInfo>

                <ItemControls>
                  <QuantityControls>
                    <QuantityButton onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <FiMinus />
                    </QuantityButton>
                    <QuantityDisplay>{item.quantity}</QuantityDisplay>
                    <QuantityButton onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <FiPlus />
                    </QuantityButton>
                  </QuantityControls>
                  
                  <RemoveButton onClick={() => removeFromCart(item.id)}>
                    <FiTrash2 />
                  </RemoveButton>
                </ItemControls>
              </CartItem>
            ))}
          </CartItems>

          <CartSummary>
            <SummaryTitle>Order Summary</SummaryTitle>
            
            <SummaryRow>
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </SummaryRow>
            
            <SummaryRow>
              <span>Shipping:</span>
              <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
            </SummaryRow>
            
            <SummaryRow>
              <span>Tax:</span>
              <span>${tax.toFixed(2)}</span>
            </SummaryRow>
            
            <SummaryTotal>
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </SummaryTotal>
            
            <CheckoutButton>
              Proceed to Checkout
            </CheckoutButton>
          </CartSummary>
        </CartGrid>
      </CartContent>
    </CartContainer>
  );
};

export default Cart;
