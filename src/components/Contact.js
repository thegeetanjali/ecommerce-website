import React, { useState } from 'react';
import styled from 'styled-components';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';

const ContactContainer = styled.div`
  max-width: 1200px;
  margin: 4rem auto;
  padding: 0 2rem;
`;

const ContactHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: #333;
  }
  
  p {
    color: #666;
    font-size: 1.1rem;
    max-width: 700px;
    margin: 0 auto;
    line-height: 1.6;
  }
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
`;

const ContactInfo = styled.div`
  h2 {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    color: #333;
  }
`;

const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 1.5rem;
  
  svg {
    font-size: 1.5rem;
    color: #1a1a1a;
    margin-right: 1rem;
    margin-top: 0.3rem;
  }
  
  div {
    h3 {
      font-size: 1.1rem;
      margin-bottom: 0.3rem;
      color: #333;
    }
    
    p, a {
      color: #666;
      margin: 0;
      line-height: 1.6;
      text-decoration: none;
      display: block;
      
      &:hover {
        color: #1a1a1a;
      }
    }
  }
`;

const ContactForm = styled.form`
  background: #f9f9f9;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
  
  h2 {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
    color: #333;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #444;
  }
  
  input, textarea {
    width: 100%;
    padding: 0.8rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
    transition: border-color 0.3s ease;
    
    &:focus {
      outline: none;
      border-color: #1a1a1a;
    }
  }
  
  textarea {
    min-height: 150px;
    resize: vertical;
  }
`;

const SubmitButton = styled.button`
  background: #1a1a1a;
  color: white;
  border: none;
  padding: 0.8rem 2rem;
  font-size: 1rem;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: background-color 0.3s ease;
  
  &:hover {
    background: #333;
  }
`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // You can add your form submission logic here
  };

  return (
    <ContactContainer>
      <ContactHeader>
        <h1>Get In Touch</h1>
        <p>Have questions or feedback? We'd love to hear from you. Fill out the form below or use our contact information to reach us.</p>
      </ContactHeader>
      
      <ContactGrid>
        <ContactInfo>
          <h2>Contact Information</h2>
          <InfoItem>
            <FiMapPin />
            <div>
              <h3>Our Location</h3>
              <p>123 Commerce Street,<br />City, State 12345</p>
            </div>
          </InfoItem>
          
          <InfoItem>
            <FiPhone />
            <div>
              <h3>Phone Number</h3>
              <p>+91 1234567890</p>
            </div>
          </InfoItem>
          
          <InfoItem>
            <FiMail />
            <div>
              <h3>Email Address</h3>
              <p>support@denvick.com</p>
            </div>
          </InfoItem>
        </ContactInfo>
        
        <ContactForm onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>
          <FormGroup>
            <label htmlFor="name">Your Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              value={formData.name}
              onChange={handleChange}
              required 
            />
          </FormGroup>
          
          <FormGroup>
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </FormGroup>
          
          <FormGroup>
            <label htmlFor="subject">Subject</label>
            <input 
              type="text" 
              id="subject" 
              name="subject" 
              value={formData.subject}
              onChange={handleChange}
              required 
            />
          </FormGroup>
          
          <FormGroup>
            <label htmlFor="message">Your Message</label>
            <textarea 
              id="message" 
              name="message" 
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </FormGroup>
          
          <SubmitButton type="submit">
            <FiSend /> Send Message
          </SubmitButton>
        </ContactForm>
      </ContactGrid>
    </ContactContainer>
  );
};

export default Contact;
