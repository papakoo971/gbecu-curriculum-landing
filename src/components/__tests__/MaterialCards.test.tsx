import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import MaterialCards from '../MaterialCards';
import { materials } from '../../data/materials';

describe('MaterialCards', () => {
  it('renders a card title for every material', () => {
    render(<MaterialCards />);
    for (const card of materials) {
      expect(screen.getByText(card.title)).toBeInTheDocument();
    }
  });

  it('renders every material link as a new-tab anchor', () => {
    render(<MaterialCards />);
    const totalLinks = materials.reduce((n, c) => n + c.links.length, 0);
    const anchors = screen
      .getAllByRole('link')
      .filter((a) => a.getAttribute('target') === '_blank');
    expect(anchors.length).toBe(totalLinks);
    for (const a of anchors) {
      expect(a).toHaveAttribute('rel', expect.stringContaining('noopener'));
    }
  });
});
