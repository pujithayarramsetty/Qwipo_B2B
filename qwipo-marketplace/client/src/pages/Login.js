import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Mail, Lock, ArrowLeft, User, Building } from 'lucide-react';
import styled, { keyframes } from 'styled-components';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

// Animations
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.8;
  }
`;

// Styled Components
const LoginContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.2) 0%, transparent 50%);
    pointer-events: none;
  }
`;

const LoginCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0;
  width: 100%;
  max-width: 1100px;
  overflow: hidden;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  min-height: 650px;
  animation: ${fadeInUp} 0.8s ease-out;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    max-width: 500px;
  }
`;

const FormPane = styled.div`
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  animation: ${slideInRight} 0.8s ease-out;

  @media (max-width: 768px) {
    padding: 2rem;
  }
`;

const ImagePane = styled.div`
  position: relative;
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;

  @media (max-width: 968px) {
    display: none;
  }
`;

const SideImage = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  position: relative;
  z-index: 2;
`;

const Illustration = styled.div`
  font-size: 4rem;
  margin-bottom: 1.5rem;
  animation: ${pulse} 2s infinite;
`;

const ImageTitle = styled.h2`
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #fff, #e2e8f0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const ImageSubtitle = styled.p`
  color: rgba(255, 255, 255, 0.9);
  font-size: 1rem;
  line-height: 1.6;
  max-width: 300px;
`;

const LoginHeader = styled.div`
  text-align: center;
  margin-bottom: 2.5rem;
`;

const LoginTitle = styled.h1`
  font-size: 2.25rem;
  font-weight: 800;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.75rem;
`;

const LoginSubtitle = styled.p`
  color: #64748b;
  font-size: 1rem;
  font-weight: 500;
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #64748b;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 2rem;
  padding: 0.5rem 0;
  transition: all 0.3s ease;
  border-radius: 8px;
  width: fit-content;

  &:hover {
    color: #374151;
    transform: translateX(-2px);
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const Label = styled.label`
  font-weight: 600;
  color: #374151;
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const InputContainer = styled.div`
  position: relative;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem 1rem;
  padding-right: ${props => props.hasIcon ? '3rem' : '1rem'};
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  font-size: 0.95rem;
  background: #ffffff;
  transition: all 0.3s ease;
  font-weight: 500;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    transform: translateY(-1px);
  }

  &.error {
    border-color: #ef4444;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 1rem 1rem;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  font-size: 0.95rem;
  background: #ffffff;
  transition: all 0.3s ease;
  font-weight: 500;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    transform: translateY(-1px);
  }
`;

const InputIcon = styled.div`
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: #667eea;
  }
`;

const ErrorText = styled.span`
  color: #ef4444;
  font-size: 0.75rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const LoginButton = styled.button`
  width: 100%;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 0.5rem;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  margin: 2rem 0;
  
  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
  }
  
  span {
    padding: 0 1rem;
    color: #64748b;
    font-size: 0.875rem;
    font-weight: 600;
    background: rgba(255, 255, 255, 0.9);
  }
`;

const SocialRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const SocialBtn = styled.button`
  padding: 0.75rem;
  border-radius: 12px;
  border: 1.5px solid #e2e8f0;
  color: #374151;
  background: #ffffff;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    border-color: #667eea;
  }

  &.google { 
    border-color: #ef4444; 
    color: #dc2626; 
    background: #fff5f5; 
    
    &:hover {
      background: #fef2f2;
      box-shadow: 0 4px 15px rgba(239, 68, 68, 0.2);
    }
  }
  
  &.facebook { 
    border-color: #3b82f6; 
    color: #2563eb; 
    background: #eff6ff; 
    
    &:hover {
      background: #dbeafe;
      box-shadow: 0 4px 15px rgba(59, 130, 246, 0.2);
    }
  }
  
  &.twitter { 
    border-color: #06b6d4; 
    color: #0891b2; 
    background: #ecfeff; 
    
    &:hover {
      background: #cffafe;
      box-shadow: 0 4px 15px rgba(6, 182, 212, 0.2);
    }
  }
`;

const LinkText = styled(Link)`
  color: #667eea;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 600;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;

  &:hover {
    color: #5a67d8;
    transform: translateX(2px);
  }
`;

const FooterText = styled.div`
  text-align: center;
  margin-top: 2rem;
  color: #64748b;
  font-size: 0.875rem;
  font-weight: 500;
`;

const LoadingSpinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({ mode: 'onChange' });

  const from = location.state?.from?.pathname || '/';

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const result = await login(data.email, data.password);
      if (result.success) {
        toast.success('Login successful!');
        navigate(from, { replace: true });
      } else {
        toast.error(result.message || 'Login failed');
      }
    } catch (error) {
      toast.error('An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <LoginContainer>
      <LoginCard>
        <FormPane>
          <BackLink to="/">
            <ArrowLeft size={18} />
            Back to Home
          </BackLink>

          <LoginHeader>
            <LoginTitle>Welcome Back</LoginTitle>
            <LoginSubtitle>Sign in to your Qwipo account to continue</LoginSubtitle>
          </LoginHeader>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <FormGroup>
              <Label htmlFor="role">
                <User size={16} />
                Who is logging in?
              </Label>
              <Select
                id="role"
                defaultValue="retailer"
                {...register('role', { required: true })}
              >
                <option value="retailer">Retailer</option>
                <option value="distributor">Distributor</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label htmlFor="email">
                <Mail size={16} />
                Email Address
              </Label>
              <InputContainer>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your business email"
                  className={errors.email ? 'error' : ''}
                  hasIcon={true}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: 'Invalid email address',
                    },
                  })}
                />
                <InputIcon>
                  <Mail size={18} />
                </InputIcon>
              </InputContainer>
              {errors.email && <ErrorText>{errors.email.message}</ErrorText>}
            </FormGroup>

            <FormGroup>
              <Label htmlFor="password">
                <Lock size={16} />
                Password
              </Label>
              <InputContainer>
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className={errors.password ? 'error' : ''}
                  hasIcon={true}
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 8,
                      message: 'Password must be at least 8 characters',
                    },
                  })}
                />
                <InputIcon onClick={togglePasswordVisibility}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </InputIcon>
              </InputContainer>
              {errors.password && <ErrorText>{errors.password.message}</ErrorText>}
            </FormGroup>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
              <LinkText to="/forgot-password">
                Forgot Password?
              </LinkText>
            </div>

            <LoginButton type="submit" disabled={isLoading || !isValid}>
              {isLoading ? (
                <>
                  <LoadingSpinner />
                  Signing In...
                </>
              ) : (
                'Sign In to Dashboard'
              )}
            </LoginButton>

            <Divider>
              <span>or continue with</span>
            </Divider>

            <SocialRow>
              <SocialBtn className="google" type="button">
                Google
              </SocialBtn>
              <SocialBtn className="facebook" type="button">
                Facebook
              </SocialBtn>
              <SocialBtn className="twitter" type="button">
                Twitter
              </SocialBtn>
            </SocialRow>

            <FooterText>
              Don't have an account?{' '}
              <LinkText to="/register">
                Create account here
              </LinkText>
            </FooterText>
          </Form>
        </FormPane>

        <ImagePane>
          <SideImage>
            <Illustration>
              <Building size={80} />
            </Illustration>
            <ImageTitle>Qwipo Marketplace</ImageTitle>
            <ImageSubtitle>
              Connect with trusted distributors and retailers. 
              Streamline your business operations with AI-powered insights.
            </ImageSubtitle>
          </SideImage>
        </ImagePane>
      </LoginCard>
    </LoginContainer>
  );
};

export default Login;