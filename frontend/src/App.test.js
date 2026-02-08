import { render, screen } from '@testing-library/react';
import App from './App';

test('renders HRMS Lite navbar', () => {
  render(<App />);
  const brand = screen.getByText(/HRMS Lite/i);
  expect(brand).toBeInTheDocument();
});
