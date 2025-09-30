import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../App';

// Mock the DateTimeChecker component to isolate App component testing
jest.mock('../components/DateTimeChecker', () => {
  return function MockDateTimeChecker() {
    return <div data-testid="date-time-checker">DateTimeChecker Component</div>;
  };
});

describe('App Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders main header', () => {
    render(<App />);
    
    expect(screen.getByText('Date Time Checker')).toBeInTheDocument();
    expect(screen.getByText('Current Date & Time')).toBeInTheDocument();
  });

  test('displays current time that updates', async () => {
    render(<App />);
    
    // Should show some time display
    const timeDisplays = screen.getAllByText(/AM|PM|\d{1,2}:\d{2}:\d{2}/);
    expect(timeDisplays.length).toBeGreaterThan(0);
  });

  test('includes DateTimeChecker component', () => {
    render(<App />);
    
    expect(screen.getByTestId('date-time-checker')).toBeInTheDocument();
  });

  test('has proper structure with header and main sections', () => {
    const { container } = render(<App />);
    
    const header = container.querySelector('.App-header');
    const main = container.querySelector('main');
    
    expect(header).toBeInTheDocument();
    expect(main).toBeInTheDocument();
  });
});