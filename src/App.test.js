import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the store navigation', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /banana chezz ball/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /^store$/i })).toBeInTheDocument();
});
