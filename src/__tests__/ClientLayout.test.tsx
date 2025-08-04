// __tests__/ClientLayout.test.tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ClientLayout from '../app/ClientLayout';

// ✅ 1. Mock next/navigation for path
const mockUsePathname = jest.fn();
jest.mock('next/navigation', () => ({
  usePathname: () => mockUsePathname(),
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

// ✅ 2. Mock layout components
jest.mock('@/components/layout/Navbar', () => () => <div>Mocked Navbar</div>);
jest.mock('@/components/layout/SideBar', () => () => <div>Mocked Sidebar</div>);

// ✅ 3. Mock axiosInstance with correct path - try different possible paths
jest.mock('../app/common/axiosInstance', () => ({
  get: jest.fn(),
  post: jest.fn(),
  defaults: { headers: { common: {} } },
  create: () => ({
    interceptors: {
      request: { use: jest.fn() },
      response: { use: jest.fn() },
    },
  }),
}));

// ✅ Alternative mock paths if the above doesn't work
// jest.mock('@/common/axiosInstance', () => ({ ... }));
// jest.mock('../../app/common/axiosInstance', () => ({ ... }));

describe('ClientLayout', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders layout components when not in no-layout routes', () => {
    mockUsePathname.mockReturnValue('/dashboard'); // ✅ not in noLayoutRoutes

    render(
      <ClientLayout>
        <div>Test Page Content</div>
      </ClientLayout>
    );

    expect(screen.getByText('Mocked Navbar')).toBeInTheDocument();
    expect(screen.getByText('Mocked Sidebar')).toBeInTheDocument();
    expect(screen.getByText('Test Page Content')).toBeInTheDocument();
  });

  it('renders children only when in no-layout route', () => {
    mockUsePathname.mockReturnValue('/login'); // ✅ IS in noLayoutRoutes

    render(
      <ClientLayout>
        <div>No Layout Page</div>
      </ClientLayout>
    );

    expect(screen.queryByText('Mocked Navbar')).not.toBeInTheDocument();
    expect(screen.queryByText('Mocked Sidebar')).not.toBeInTheDocument();
    expect(screen.getByText('No Layout Page')).toBeInTheDocument();
  });
});