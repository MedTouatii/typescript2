import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders project eyebrow text', () => {
  render(<App />);
  const eyebrow = screen.getByText(/React-firstProject/i);
  expect(eyebrow).toBeInTheDocument();
});
