import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('shows mount timer and toggles profile visibility', () => {
  render(<App />);

  expect(screen.getByText(/time since mount:/i)).toBeInTheDocument();

  expect(
    screen.queryByRole('heading', { name: /jane developer/i }),
  ).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /show profile/i }));

  expect(screen.getByRole('heading', { name: /jane developer/i })).toBeInTheDocument();
  expect(screen.getByText(/software engineer/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /hide profile/i }));

  expect(
    screen.queryByRole('heading', { name: /jane developer/i }),
  ).not.toBeInTheDocument();
});
