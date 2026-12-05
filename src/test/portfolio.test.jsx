import { render, screen, within } from '@testing-library/react';
import App from '../App.jsx';

test('shows the portfolio and featured work immediately without a splash', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Sathvik\s*Bhaskar/);
  expect(screen.getAllByRole('article')).toHaveLength(3);
  expect(screen.getByText('3 tables')).toBeVisible();
  expect(screen.getByText('1 table')).toBeVisible();
});

test('distinguishes live demos, verification, and project source', () => {
  render(<App />);
  const projects = screen.getAllByRole('article');
  expect(within(projects[0]).getByRole('link', { name: 'Launch engine tour' }))
    .toHaveAttribute('href', 'https://ignis-playground.onrender.com/#tour');
  expect(within(projects[1]).getByRole('link', { name: 'See verification' }))
    .toHaveAttribute('href', 'https://github.com/SathvikBhaskar/OrbitMesh/blob/master/docs/verification.md');
  expect(within(projects[2]).getByRole('link', { name: 'Try the organizer' }))
    .toHaveAttribute('href', 'https://easypdf-app.onrender.com/organize-pdf');
  projects.forEach(project => expect(within(project).getByRole('link', { name: 'View source' })).toBeVisible());
});

test('navigation links match live section IDs', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: 'Main navigation' });
  within(nav).getAllByRole('link').forEach(link => {
    expect(document.querySelector(link.getAttribute('href'))).toBeInTheDocument();
  });
});
