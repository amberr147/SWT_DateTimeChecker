import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import DateTimeChecker from '../components/DateTimeChecker';

describe('DateTimeChecker Component', () => {
  beforeEach(() => {
    // Reset any mocks before each test
    jest.clearAllMocks();
  });

  test('renders date time checker form', () => {
    render(<DateTimeChecker />);
    
    expect(screen.getByText('Date & Time Validator')).toBeInTheDocument();
    expect(screen.getByLabelText(/Date:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Time \(Optional\):/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Timezone:/i)).toBeInTheDocument();
  });

  test('validates empty date input', async () => {
    render(<DateTimeChecker />);
    
    const checkButton = screen.getByText('Check Date & Time');
    fireEvent.click(checkButton);
    
    await waitFor(() => {
      expect(screen.getByText(/Please enter a date/i)).toBeInTheDocument();
    });
  });

  test('shows success message for valid date', async () => {
    render(<DateTimeChecker />);
    
    // Set a valid date
    const dateInput = screen.getByLabelText(/Date:/i);
    fireEvent.change(dateInput, { target: { value: '2024-12-25' } });
    
    const checkButton = screen.getByText('Check Date & Time');
    fireEvent.click(checkButton);
    
    await waitFor(() => {
      expect(screen.getByText(/Valid Date & Time/i)).toBeInTheDocument();
    });
  });

  test('sets current date and time when "Set to Now" clicked', () => {
    render(<DateTimeChecker />);
    
    const setNowButton = screen.getByText('Set to Now');
    fireEvent.click(setNowButton);
    
    const dateInput = screen.getByLabelText(/Date:/i);
    const timeInput = screen.getByLabelText(/Time \(Optional\):/i);
    
    expect(dateInput.value).not.toBe('');
    expect(timeInput.value).not.toBe('');
  });

  test('clears form when "Clear" clicked', () => {
    render(<DateTimeChecker />);
    
    // Set some values first
    const dateInput = screen.getByLabelText(/Date:/i);
    const timeInput = screen.getByLabelText(/Time \(Optional\):/i);
    
    fireEvent.change(dateInput, { target: { value: '2024-12-25' } });
    fireEvent.change(timeInput, { target: { value: '12:30' } });
    
    const clearButton = screen.getByText('Clear');
    fireEvent.click(clearButton);
    
    expect(dateInput.value).toBe('');
    expect(timeInput.value).toBe('');
  });

  test('changes timezone selection', () => {
    render(<DateTimeChecker />);
    
    const timezoneSelect = screen.getByLabelText(/Timezone:/i);
    fireEvent.change(timezoneSelect, { target: { value: 'Asia/Ho_Chi_Minh' } });
    
    expect(timezoneSelect.value).toBe('Asia/Ho_Chi_Minh');
  });

  test('displays current time in selected timezone', () => {
    render(<DateTimeChecker />);
    
    expect(screen.getByText('Current Time in Selected Timezone')).toBeInTheDocument();
  });

  test('shows relative time information', async () => {
    render(<DateTimeChecker />);
    
    // Set a future date
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowString = tomorrow.toISOString().split('T')[0];
    
    const dateInput = screen.getByLabelText(/Date:/i);
    fireEvent.change(dateInput, { target: { value: tomorrowString } });
    
    const checkButton = screen.getByText('Check Date & Time');
    fireEvent.click(checkButton);
    
    await waitFor(() => {
      expect(screen.getByText(/in the future/i)).toBeInTheDocument();
    });
  });

  test('handles weekend detection', async () => {
    render(<DateTimeChecker />);
    
    // Set a known Saturday (2024-12-28 is a Saturday)
    const dateInput = screen.getByLabelText(/Date:/i);
    fireEvent.change(dateInput, { target: { value: '2024-12-28' } });
    
    const checkButton = screen.getByText('Check Date & Time');
    fireEvent.click(checkButton);
    
    await waitFor(() => {
      expect(screen.getByText(/Weekend:/i)).toBeInTheDocument();
    });
  });
});