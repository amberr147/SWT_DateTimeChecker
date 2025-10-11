// import { render, screen, fireEvent, waitFor } from "@testing-library/react";
// import "@testing-library/jest-dom";
// import DateTimeChecker from "../components/DateTimeChecker";

// describe("DateTimeChecker Component", () => {
//   beforeEach(() => {
//     // Reset any mocks before each test
//     jest.clearAllMocks();
//   });

//   //Test render UI components
//   test("renders date time checker form", () => {
//     render(<DateTimeChecker />);

//     expect(
//       screen.getByText("Enhanced Date & Time Validator")
//     ).toBeInTheDocument();
//     expect(
//       screen.getByLabelText(/Date \(dd\/mm\/yyyy\):/i)
//     ).toBeInTheDocument();
//     expect(screen.getByLabelText(/Time \(optional\):/i)).toBeInTheDocument();
//     expect(screen.getByLabelText(/Timezone:/i)).toBeInTheDocument();
//   });

//   //Test validation when date input is empty
//   test("validates empty date input", async () => {
//     render(<DateTimeChecker />);

//     const checkButton = screen.getByText("Check Date & Time");
//     fireEvent.click(checkButton);

//     await waitFor(() => {
//       expect(screen.getByText(/Please enter a date/i)).toBeInTheDocument();
//     });
//   });

//   //Test validation when date input is valid
//   test("shows success message for valid date", async () => {
//     render(<DateTimeChecker />);

//     // Set a valid date in dd/mm/yyyy format
//     const dateInput = screen.getByLabelText(/Date \(dd\/mm\/yyyy\):/i);
//     fireEvent.change(dateInput, { target: { value: "25/12/2024" } });

//     const checkButton = screen.getByText("Check Date & Time");
//     fireEvent.click(checkButton);

//     await waitFor(() => {
//       expect(screen.getByText(/Valid Date & Time/i)).toBeInTheDocument();
//     });
//   });

//   //Test setting current date and time
//   test('sets current date and time when "Set to Now" clicked', () => {
//     render(<DateTimeChecker />);

//     const setNowButton = screen.getByText("Set to Now");
//     fireEvent.click(setNowButton);

//     const dateInput = screen.getByLabelText(/Date \(dd\/mm\/yyyy\):/i);
//     const timeInput = screen.getByLabelText(/Time \(optional\):/i);

//     expect(dateInput.value).not.toBe("");
//     expect(timeInput.value).not.toBe("");
//   });

//   test('clears form when "Clear" clicked', () => {
//     render(<DateTimeChecker />);

//     // Set some values first
//     const dateInput = screen.getByLabelText(/Date \(dd\/mm\/yyyy\):/i);
//     const timeInput = screen.getByLabelText(/Time \(optional\):/i);

//     fireEvent.change(dateInput, { target: { value: "25/12/2024" } });
//     fireEvent.change(timeInput, { target: { value: "12:30" } });

//     const clearButton = screen.getByText("Clear");
//     fireEvent.click(clearButton);

//     expect(dateInput.value).toBe("");
//     expect(timeInput.value).toBe("");
//   });

//   test("changes timezone selection", () => {
//     render(<DateTimeChecker />);

//     const timezoneSelect = screen.getByLabelText(/Timezone:/i);
//     fireEvent.change(timezoneSelect, { target: { value: "Asia/Ho_Chi_Minh" } });

//     expect(timezoneSelect.value).toBe("Asia/Ho_Chi_Minh");
//   });

//   test("displays current time in selected timezone", () => {
//     render(<DateTimeChecker />);

//     expect(screen.getByText(/Current Time in/i)).toBeInTheDocument();
//   });

//   test("shows date information for future date", async () => {
//     render(<DateTimeChecker />);

//     // Set a future date in dd/mm/yyyy format
//     const tomorrow = new Date();
//     tomorrow.setDate(tomorrow.getDate() + 1);
//     const day = tomorrow.getDate().toString().padStart(2, "0");
//     const month = (tomorrow.getMonth() + 1).toString().padStart(2, "0");
//     const year = tomorrow.getFullYear();
//     const tomorrowString = `${day}/${month}/${year}`;

//     const dateInput = screen.getByLabelText(/Date \(dd\/mm\/yyyy\):/i);
//     fireEvent.change(dateInput, { target: { value: tomorrowString } });

//     const checkButton = screen.getByText("Check Date & Time");
//     fireEvent.click(checkButton);

//     await waitFor(() => {
//       expect(screen.getByText(/Valid Date & Time/i)).toBeInTheDocument();
//     });
//   });

//   test("handles date validation correctly", async () => {
//     render(<DateTimeChecker />);

//     // Set a known Saturday (28/12/2024 is a Saturday)
//     const dateInput = screen.getByLabelText(/Date \(dd\/mm\/yyyy\):/i);
//     fireEvent.change(dateInput, { target: { value: "28/12/2024" } });

//     const checkButton = screen.getByText("Check Date & Time");
//     fireEvent.click(checkButton);

//     await waitFor(() => {
//       expect(screen.getByText(/Valid Date & Time/i)).toBeInTheDocument();
//     });

//     expect(screen.getByText(/Days in month: 31/i)).toBeInTheDocument();
//   });

//   test("handles leap year date correctly - February 29, 2000", async () => {
//     render(<DateTimeChecker />);

//     // Test leap year February 29, 2000 (2000 is a leap year)
//     const dateInput = screen.getByLabelText(/Date \(dd\/mm\/yyyy\):/i);
//     fireEvent.change(dateInput, { target: { value: "29/02/2000" } });

//     const checkButton = screen.getByText("Check Date & Time");
//     fireEvent.click(checkButton);

//     await waitFor(() => {
//       expect(screen.getByText(/Valid Date & Time/i)).toBeInTheDocument();
//     });

//     // Verify it shows February 29, not February 28
//     expect(screen.getByText(/February 29, 2000/i)).toBeInTheDocument();
//     expect(screen.getByText(/Days in month: 29/i)).toBeInTheDocument();
//   });

//   test("rejects invalid leap year date - February 29, 1900", async () => {
//     render(<DateTimeChecker />);

//     // Test non-leap year February 29, 1900 (1900 is not a leap year)
//     const dateInput = screen.getByLabelText(/Date \(dd\/mm\/yyyy\):/i);
//     fireEvent.change(dateInput, { target: { value: "29/02/1900" } });

//     const checkButton = screen.getByText("Check Date & Time");
//     fireEvent.click(checkButton);

//     await waitFor(() => {
//       expect(screen.getByText(/NOT correct date time/i)).toBeInTheDocument();
//     });
//   });
// });
