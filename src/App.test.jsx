import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App Component', () => {
  it('renders heading', () => {
    render(<App />);
    expect(document.body.textContent).toBeTruthy();
  });
});
