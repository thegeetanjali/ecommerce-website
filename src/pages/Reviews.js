import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ReviewsContainer = styled.div`
  padding: 5rem 0;
  background: #f9f9f9;
  min-height: calc(100vh - 300px);
`;

const ReviewsContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const SectionTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 3rem;
  color: #1a1a1a;
`;

const ReviewsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 3rem 2rem;
  margin-top: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ReviewCard = styled(motion.div)`
  background: white;
  border-radius: 15px;
  padding: 3rem 2rem 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease;
  position: relative;
  margin-top: 60px;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
  }
`;

const ReviewHeader = styled.div`
  display: flex;
  align-items: center;
  margin: -80px 0 2rem 0;
`;

const ReviewerAvatar = styled.div`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: #f0f0f0;
  background-image: url(${props => props.image || 'none'});
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  margin-right: 1.5rem;
  position: relative;
  overflow: visible;
  border: 4px solid white;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
  
  &::after {
    content: '✓';
    display: ${props => props.verified ? 'flex' : 'none'};
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    background: #4CAF50;
    color: white;
    border-radius: 50%;
    position: absolute;
    bottom: 4px;
    right: 4px;
    font-size: 16px;
    border: 3px solid white;
  }
`;

const ReviewerInfo = styled.div`
  h4 {
    margin: 0;
    font-size: 1.1rem;
    color: #1a1a1a;
  }
  
  .rating {
    color: #ffd700;
    margin-top: 0.25rem;
  }
`;

const ReviewText = styled.p`
  color: #666;
  line-height: 1.6;
  margin: 0;
`;

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: 'Rahul Sharma',
      rating: 5,
      text: 'Amazing products and excellent customer service! The delivery was super fast and the product quality exceeded my expectations.',
      date: '2 weeks ago',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      verified: true
    },
    {
      id: 2,
      name: 'Priya Patel',
      rating: 4,
      text: 'Great shopping experience. The products are of good quality and the prices are very reasonable. Will definitely shop again!',
      date: '1 month ago',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      verified: false
    },
    {
      id: 3,
      name: 'Amit Singh',
      rating: 5,
      text: 'I\'ve been a customer for over a year now and I\'m always satisfied with my purchases. The customer support team is very helpful.',
      date: '3 weeks ago',
      image: 'https://randomuser.me/api/portraits/men/75.jpg',
      verified: true
    },
    {
      id: 4,
      name: 'Neha Gupta',
      rating: 5,
      text: 'Outstanding quality and fast shipping! The products look exactly as shown on the website. Highly recommended!',
      date: '1 week ago',
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      verified: true
    },
    {
      id: 5,
      name: 'Vikram Mehta',
      rating: 4,
      text: 'Great variety of products and excellent customer support. Had a small issue with my order but it was resolved quickly.',
      date: '2 months ago',
      image: 'https://randomuser.me/api/portraits/men/22.jpg',
      verified: false
    },
    {
      id: 6,
      name: 'Ananya Reddy',
      rating: 5,
      text: 'Love the quality of products and the shopping experience was smooth. Will be coming back for more!',
      date: '5 days ago',
      image: 'https://randomuser.me/api/portraits/women/33.jpg',
      verified: true
    }
  ];

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <ReviewsContainer>
      <ReviewsContent>
        <SectionTitle>What Our Customers Say</SectionTitle>
        <ReviewsGrid>
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ReviewHeader>
                <ReviewerAvatar 
                  image={review.image}
                  verified={review.verified}
                >
                  {!review.image && review.name.charAt(0)}
                </ReviewerAvatar>
                <ReviewerInfo>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <h4 style={{ margin: 0, marginRight: '8px' }}>{review.name}</h4>
                    {review.verified && (
                      <span style={{ color: '#4CAF50', fontSize: '14px', display: 'flex', alignItems: 'center' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" fill="currentColor"/>
                        </svg>
                        <span style={{ marginLeft: '4px' }}>Verified</span>
                      </span>
                    )}
                  </div>
                  <div className="rating">
                    {renderStars(review.rating)}
                    <span style={{ color: '#666', fontSize: '0.9rem', marginLeft: '8px' }}>{review.rating}/5</span>
                  </div>
                </ReviewerInfo>
              </ReviewHeader>
              <ReviewText>{review.text}</ReviewText>
              <div style={{ marginTop: '1rem', color: '#999', fontSize: '0.9rem' }}>
                {review.date}
              </div>
            </ReviewCard>
          ))}
        </ReviewsGrid>
      </ReviewsContent>
    </ReviewsContainer>
  );
};

export default Reviews;
