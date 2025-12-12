import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';

const FooterContainer = styled.footer`
  background: #1a1a1a;
  color: white;
  padding: 3rem 0 1rem;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const FooterSection = styled.div`
  h3 {
    font-size: 1.2rem;
    font-weight: 600;
    margin-bottom: 1rem;
    color: white;
  }
`;

const FooterLinks = styled.ul`
  list-style: none;
  
  li {
    margin-bottom: 0.5rem;
    
    a {
      color: #ccc;
      transition: color 0.3s ease;
      
      &:hover {
        color: white;
      }
    }
  }
`;

const ContactInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  color: #ccc;
  
  svg {
    flex-shrink: 0;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  
  a {
    color: #ccc;
    font-size: 1.2rem;
    transition: color 0.3s ease;
    
    &:hover {
      color: white;
    }
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid #333;
  padding-top: 1rem;
  text-align: center;
  color: #ccc;
  font-size: 0.9rem;
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
  line-height: 1;
`;

const LogoMain = styled.span`
  font-size: 1.5rem;
`;


const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterGrid>
          <FooterSection>
            <Logo>
              <LogoMain>Denvick</LogoMain>
            </Logo>
            <p style={{ color: '#ccc', lineHeight: '1.6' }}>
            Quality products, great deals, and hassle-free shopping.
            </p>
            <SocialLinks>
              <a href="#" aria-label="Facebook">
                <FiFacebook />
              </a>
              <a href="#" aria-label="Twitter">
                <FiTwitter />
              </a>
              <a href="#" aria-label="Instagram">
                <FiInstagram />
              </a>
            </SocialLinks>
          </FooterSection>

          <FooterSection>
            <h3>Quick Links</h3>
            <FooterLinks>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/reviews">Reviews</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/cart">Shopping Cart</Link></li>
            </FooterLinks>
          </FooterSection>

          <FooterSection>
            <h3>Customer Service</h3>
            <FooterLinks>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Shipping Info</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">Size Guide</a></li>
              <li><a href="#">Track Your Order</a></li>
            </FooterLinks>
          </FooterSection>

          <FooterSection>
            <h3>Contact Us</h3>
            <ContactInfo>
              <FiMapPin />
              <span>123 Commerce Street, City, State 12345</span>
            </ContactInfo>
            <ContactInfo>
              <FiPhone />
              <span>+91 1234567890</span>
            </ContactInfo>
            <ContactInfo>
              <FiMail />
              <span>support@denvick.com</span>
            </ContactInfo>
          </FooterSection>
        </FooterGrid>

        <FooterBottom>
          <p>&copy; 2024 Denvick. All rights reserved. | Privacy Policy | Terms of Service</p>
        </FooterBottom>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
