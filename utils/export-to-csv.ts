/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Generic function to export data to CSV file
 * @param headers - Array of column headers
 * @param data - Array of data objects
 * @param filename - Name for the downloaded file (without extension)
 * @param formatters - Optional object mapping header keys to formatter functions
 */

export const exportToCsv = <T extends Record<string, any>>(
  headers: Array<{ key: keyof T; label: string }>,
  data: T[],
  filename: string = `export_${new Date().toISOString().split('T')[0]}`,
  formatters?: Partial<Record<keyof T, (value: any) => string>>,
): void => {
  try {
    const headerRow = headers.map((header) => header.label);

    const csvData = data.map((item) =>
      headers.map((header) => {
        const value = item[header.key];

        if (formatters && formatters[header.key]) {
          return formatters[header.key]!(value);
        }

        if (value === undefined || value === null) {
          return 'N/A';
        }

        return String(value);
      }),
    );

    const csvContent = [
      headerRow.join(','),
      ...csvData.map((row) => row.join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('Error exporting to CSV:', error);
    throw error; // Re-throw to allow caller to handle
  }
};
