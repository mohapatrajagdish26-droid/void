import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the VOID launch screen', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: /start void/i })).toBeInTheDocument();
});
