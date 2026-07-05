import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Timeline from '../Timeline';
import { timeline } from '../../data/timeline';

describe('Timeline', () => {
  it('renders every phase period from data', () => {
    render(<Timeline />);
    for (const phase of timeline) {
      // 데스크톱/모바일 반응형 마크업에 각각 렌더링되므로 1개 이상 존재
      expect(screen.getAllByText(phase.period).length).toBeGreaterThanOrEqual(1);
    }
  });
});
