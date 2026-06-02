import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Home } from '../Home';

// Mock the translations hook
vi.mock('../../../lib/translations', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    language: 'en',
    setLanguage: vi.fn(),
  }),
}));

describe('Home Component', () => {
  it('renders the hero section with translated keys', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );
    
    // Using the translation keys as text
    expect(screen.getByText(/heroSubtitle/i)).toBeInTheDocument();
    expect(screen.getByText(/getStarted/i)).toBeInTheDocument();
    expect(screen.getByText(/takeQuiz/i)).toBeInTheDocument();
  });

  it('renders the steps', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );
    
    expect(screen.getByText(/Build Your Profile/i)).toBeInTheDocument();
    expect(screen.getByText(/Take the Assessment/i)).toBeInTheDocument();
    expect(screen.getByText(/Get Recommendations/i)).toBeInTheDocument();
  });
});
