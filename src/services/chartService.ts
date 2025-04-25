import type { ChartConfig, ChartDataset, ChartType } from '../types/chart';

const VALID_CHART_TYPES: ChartType[] = ['bar', 'line', 'pie'];

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const PIE_LABELS = ['Product A', 'Product B', 'Product C', 'Product D'];

const PIE_COLORS = [
  '#FF6384',
  '#36A2EB',
  '#FFCE56',
  '#4BC0C0',
];

const LINE_COLORS = {
  border: '#FF6384',
  background: 'rgba(255, 99, 132, 0.2)',
};

const BAR_COLORS = [
  'rgba(54, 162, 235, 0.7)',
  'rgba(255, 99, 132, 0.7)',
  'rgba(255, 206, 86, 0.7)',
  'rgba(75, 192, 192, 0.7)',
  'rgba(153, 102, 255, 0.7)',
  'rgba(255, 159, 64, 0.7)',
  'rgba(199, 199, 199, 0.7)',
  'rgba(83, 102, 255, 0.7)',
  'rgba(255, 99, 64, 0.7)',
  'rgba(54, 162, 100, 0.7)',
  'rgba(255, 206, 200, 0.7)',
  'rgba(153, 50, 255, 0.7)',
];

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateBarData(): ChartDataset {
  const data = MONTHS.map(() => randomInt(5000, 25000));

  return {
    labels: [...MONTHS],
    datasets: [
      {
        label: 'Monthly Sales ($)',
        data,
        backgroundColor: MONTHS.map((_, i) => BAR_COLORS[i % BAR_COLORS.length]),
        borderColor: 'rgba(54, 162, 235, 1)',
      },
    ],
  };
}

function generateLineData(): ChartDataset {
  const data = MONTHS.map(() => randomInt(-5, 40));

  return {
    labels: [...MONTHS],
    datasets: [
      {
        label: 'Average Temperature (°C)',
        data,
        backgroundColor: [LINE_COLORS.background],
        borderColor: LINE_COLORS.border,
      },
    ],
  };
}

function generatePieData(): ChartDataset {
  const data = PIE_LABELS.map(() => randomInt(10, 50));

  return {
    labels: [...PIE_LABELS],
    datasets: [
      {
        label: 'Market Share (%)',
        data,
        backgroundColor: [...PIE_COLORS],
      },
    ],
  };
}

export class ChartService {
  /**
   * Generate mock chart data based on the provided chart configuration.
   *
   * @param config - The chart configuration specifying type, title, and optional dimensions.
   * @returns A ChartDataset with labels and data appropriate for the chart type.
   *
   * Supported chart types:
   * - `bar`: Monthly sales figures (12 months)
   * - `line`: Monthly average temperature
   * - `pie`: Market share breakdown by product
   */
  generateMockData(config: ChartConfig): ChartDataset {
    switch (config.type) {
      case 'bar':
        return generateBarData();
      case 'line':
        return generateLineData();
      case 'pie':
        return generatePieData();
    }
  }

  /**
   * Validate that a chart configuration contains all required fields
   * and uses a supported chart type.
   *
   * @param config - The chart configuration to validate.
   * @returns `true` if the configuration is valid, `false` otherwise.
   */
  validateConfig(config: ChartConfig): boolean {
    if (!config.title || typeof config.title !== 'string' || config.title.trim().length === 0) {
      return false;
    }

    if (!config.type || !VALID_CHART_TYPES.includes(config.type)) {
      return false;
    }

    return true;
  }
}