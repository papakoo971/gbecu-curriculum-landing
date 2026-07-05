import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Timeline from '../Timeline';
import { timeline } from '../../data/timeline';

describe('Timeline', () => {
  it('renders every phase period from data', () => {
    render(<Timeline />);
    for (const phase of timeline) {
      expect(screen.getByText(phase.period)).toBeInTheDocument();
    }
  });
});
