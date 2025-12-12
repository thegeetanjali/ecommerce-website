import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FiShoppingCart, FiSearch, FiMenu, FiX, FiHeart, FiLogIn } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

const HeaderContainer = styled.header`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
  padding: 1rem 0;
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: 700;
  color: #1a1a1a;
  letter-spacing: -0.02em;
  display: flex;
  flex-direction: column;
  line-height: 1;
`;

const LogoMain = styled.span`
  font-size: 1.8rem;
`;

const LogoSub = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #666;
  margin-top: -0.2rem;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'flex' : 'none'};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    padding: 2rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    gap: 1rem;
  }
`;

const NavLink = styled(Link)`
  color: #666;
  font-weight: 500;
  position: relative;
  transition: color 0.3s ease;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background: #ffd700;
    transition: width 0.3s ease;
  }
  
  &:hover {
    color: #1a1a1a;
    
    &::after {
      width: 100%;
    }
  }
`;

const SearchContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const SearchInput = styled.input`
  padding: 0.5rem 1rem 0.5rem 2.5rem;
  border: 1px solid #e0e0e0;
  border-radius: 25px;
  width: 250px;
  font-size: 0.9rem;
  transition: border-color 0.3s ease;

  &:focus {
    border-color: #1a1a1a;
  }

  @media (max-width: 768px) {
    width: 200px;
  }
`;

const SearchIcon = styled(FiSearch)`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  z-index: 1;
  font-size: 1rem;
  pointer-events: none;
`;

const CartButton = styled(Link)`
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: #1a1a1a;
  color: white;
  border-radius: 25px;
  font-weight: 500;
  transition: background 0.3s ease;

  &:hover {
    background: #333;
  }
`;

const CartCount = styled.span`
  background: #ff4444;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 600;
  position: absolute;
  top: -5px;
  right: -5px;
`;

const WishlistButton = styled(Link)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  background: transparent;
  color: #1a1a1a;
  font-size: 1.2rem;
  transition: all 0.3s ease;

  &:hover {
    color: #ff4444;
    transform: scale(1.1);
  }
`;

const WishlistCount = styled.span`
  background: #ff4444;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 600;
  position: absolute;
  top: -5px;
  right: -5px;
`;

const UserButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: #f5f5f5;
  }
`;

const UserIcon = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: #1a1a1a;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
`;

const UserMenu = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border: 1px solid #eee;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  min-width: 180px;
  z-index: 1000;
  margin-top: 0.5rem;
`;

const UserMenuItem = styled.div`
  padding: 0.75rem 1rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
  
  &:hover {
    background-color: #f9f9f9;
  }
`;

const LoginButton = styled(Link)`
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: #1a1a1a;
  color: white;
  border-radius: 25px;
  font-weight: 500;
  text-decoration: none;
  transition: background 0.3s ease;
  
  &:hover {
    background: #333;
  }
`;

const MobileMenuButton = styled.button`
  background: none;
  border: none;
  color: #1a1a1a;
  font-size: 1.5rem;
  cursor: pointer;
  display: none;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { getCartItemsCount } = useCart();
  const { getWishlistItemsCount } = useWishlist();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // In a real app, you'd navigate to search results
      console.log('Searching for:', searchQuery);
    }
  };

  const cartItemsCount = getCartItemsCount();
  const wishlistItemsCount = getWishlistItemsCount();

  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo to="/">
          <LogoMain>Denvick</LogoMain>
          
        </Logo>
        
        <Nav isOpen={isMenuOpen}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/reviews">Reviews</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          
          <SearchContainer>
            <form onSubmit={handleSearch}>
              <SearchIcon />
              <SearchInput
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </SearchContainer>
        </Nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <WishlistButton to="/wishlist">
            <FiHeart />
            {wishlistItemsCount > 0 && <WishlistCount>{wishlistItemsCount}</WishlistCount>}
          </WishlistButton>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {user ? (
              <div style={{ position: 'relative' }}>
                <UserButton onClick={() => setShowUserMenu(!showUserMenu)}>
                  <UserIcon />
                  <span>Account</span>
                </UserButton>
                {showUserMenu && (
                  <UserMenu>
                    <UserMenuItem onClick={() => navigate('/profile')}>
                      My Profile
                    </UserMenuItem>
                    <UserMenuItem onClick={handleLogout}>
                      Logout
                    </UserMenuItem>
                  </UserMenu>
                )}
              </div>
            ) : (
              <LoginButton to="/login" state={{ from: window.location.pathname }}>
                <FiLogIn />
                Login
              </LoginButton>
            )}

            <CartButton to="/cart">
              <FiShoppingCart />
              Cart
              {cartItemsCount > 0 && <CartCount>{cartItemsCount}</CartCount>}
            </CartButton>
          </div>

          <MobileMenuButton onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </MobileMenuButton>
        </div>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;
