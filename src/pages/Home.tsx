import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { productsApi, Product } from '../api/productsApi';
import Card from '../components/Card';

const HomeContainer = styled.div`
  padding-top: ${({ theme }) => theme.spacing.large};
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: ${({ theme }) => theme.id === 'theme2' ? 'center' : 'flex-start'};
  
  /* Ensure text alignment is appropriate for theme2 */
  text-align: ${({ theme }) => theme.id === 'theme2' ? 'center' : 'left'};
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  margin-bottom: ${({ theme }) => theme.spacing.large};
  color: ${({ theme }) => theme.colors.text};
  width: 100%;
  text-align: ${({ theme }) => theme.id === 'theme2' ? 'center' : 'left'};
`;

const Description = styled.p`
  margin-bottom: ${({ theme }) => theme.spacing.large};
  max-width: 800px;
  line-height: 1.6;
  text-align: ${({ theme }) => theme.id === 'theme2' ? 'center' : 'left'};
  align-self: ${({ theme }) => theme.id === 'theme2' ? 'center' : 'flex-start'};
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.medium};
  margin-top: ${({ theme }) => theme.spacing.large};
  width: 100%;
  justify-content: center;
`;

const LoadingMessage = styled.div`
  padding: ${({ theme }) => theme.spacing.large};
  text-align: center;
  color: ${({ theme }) => theme.colors.text};
`;

const ErrorMessage = styled.div`
  padding: ${({ theme }) => theme.spacing.large};
  text-align: center;
  color: ${({ theme }) => theme.colors.accent};
  border: 1px solid ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.borderRadius};
  margin-top: ${({ theme }) => theme.spacing.large};
`;

const ProductPrice = styled.div`
  font-weight: bold;
  font-size: 1.2rem;
  margin: ${({ theme }) => theme.spacing.small} 0;
  color: ${({ theme }) => theme.colors.accent || theme.colors.primary};
  display: inline-block;
  padding: 4px 8px;
  background-color: ${({ theme }) => `${theme.colors.accent || theme.colors.primary}15`};
  border-radius: ${({ theme }) => theme.borderRadius};
`

const ProductDescription = styled.p`
  margin-bottom: ${({ theme }) => theme.spacing.small};
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  font-size: 0.9rem;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.textSecondary || theme.colors.text};
  opacity: 0.9;
`

const ProductCategory = styled.div`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary || '#666'};
  margin-bottom: ${({ theme }) => theme.spacing.small};
  text-transform: capitalize;
  display: inline-block;
  padding: 2px 8px;
  background-color: ${({ theme }) => theme.colors.backgroundAlt || theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius};
  border: 1px solid ${({ theme }) => theme.colors.border || 'rgba(0,0,0,0.1)'};
`

const ProductRating = styled.div`
  font-size: 0.9rem;
  color: #f39c12;
  margin-top: ${({ theme }) => theme.spacing.small};
  display: flex;
  align-items: center;
  
  span {
    color: ${({ theme }) => theme.colors.textSecondary || '#666'};
    margin-left: 4px;
    font-size: 0.8rem;
  }
`

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  // We don't need to use the theme context in this component currently
  // const { currentTheme } = useTheme();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await productsApi.getAllProducts();
        setProducts(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Function to render star rating
  const renderRating = (rating: number) => {
    return (
      <>
        {'★'.repeat(Math.floor(rating))}
        {'☆'.repeat(5 - Math.floor(rating))}
        <span>({rating.toFixed(1)})</span>
      </>
    );
  };

  return (
    <HomeContainer>
      <Title>Welcome to Theme Switcher</Title>
      <Description>
        This is a demo application showcasing different themes. You can switch between themes using the dropdown in the header.
        Each theme not only changes colors but also alters the layout, typography, and overall feel of the application.
        Below you'll find products fetched from the Fake Store API.
      </Description>
      
      {loading ? (
        <LoadingMessage>Loading products...</LoadingMessage>
      ) : error ? (
        <ErrorMessage>{error}</ErrorMessage>
      ) : (
        <ProductsGrid className="card-grid">
          {products.map((product) => (
            <Card 
              key={product.id} 
              title={product.title}
              image={product.image}
              onClick={() => console.log(`Product clicked: ${product.id}`)}
            >
              <ProductDescription>{product.description}</ProductDescription>
              <ProductPrice>${product.price.toFixed(2)}</ProductPrice>
              <ProductCategory>{product.category}</ProductCategory>
              <ProductRating>
                {renderRating(product.rating.rate)}
              </ProductRating>
            </Card>
          ))}
        </ProductsGrid>
      )}
    </HomeContainer>
  );
};

export default Home;