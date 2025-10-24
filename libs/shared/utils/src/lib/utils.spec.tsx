import { render } from '@testing-library/react';

import SharedUtils from './utils';

describe('SharedUtils', () => {
  
  it('should render successfully', () => {
    const { baseElement } = render(<SharedUtils />);
    expect(baseElement).toBeTruthy();
  });
  
});
