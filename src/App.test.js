import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// Renders the whole page and walks the main flow, so a React or animation
// library upgrade that breaks the app at run time fails here and not in the browser.
const makeFile = (name) => new File([name], name, { type: 'text/plain', lastModified: 1 });

let consoleError;

beforeEach(() => {
  consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  consoleError.mockRestore();
});

test('adds files, shows their new names and removes one', () => {
  const { container } = render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  expect(screen.queryByText('No files selected')).not.toBeNull();

  const picker = container.querySelector('input[type="file"]');
  fireEvent.change(picker, {
    target: { files: [makeFile('holiday.jpg'), makeFile('notes.txt')] },
  });
  expect(screen.queryByTitle('file_1.jpg')).not.toBeNull();
  expect(screen.queryByTitle('file_2.txt')).not.toBeNull();

  fireEvent.change(screen.getByLabelText('Name Pattern'), { target: { value: 'trip_{index}' } });
  expect(screen.queryByTitle('trip_2.txt')).not.toBeNull();

  fireEvent.click(screen.getByLabelText('Remove holiday.jpg'));
  expect(screen.queryByTitle('holiday.jpg')).toBeNull();
  expect(screen.queryByTitle('trip_1.txt')).not.toBeNull();

  expect(consoleError).not.toHaveBeenCalled();
});

test('draws the animated background', () => {
  const { container } = render(<App />);
  // Four sides with four beams each
  expect(container.querySelectorAll('[style*="--aspect-ratio"]')).toHaveLength(16);
  expect(consoleError).not.toHaveBeenCalled();
});
