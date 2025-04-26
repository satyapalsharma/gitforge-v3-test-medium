import { Router, Request, Response } from 'express';
import type { ChartConfig, ChartType } from '../types/chart';
import { ChartService } from '../services/chartService';

const router = Router();
const chartService = new ChartService();

const SUPPORTED_CHART_TYPES: ChartType[] = ['bar', 'line', 'pie'];

/**
 * GET /api/charts/types
 * Retrieve the list of supported chart types.
 * Returns 200 with an array of chart type strings.
 */
router.get('/api/charts/types', (_req: Request, res: Response) => {
  res.status(200).json(SUPPORTED_CHART_TYPES);
});

/**
 * POST /api/charts/data
 * Generate mock chart data based on the provided configuration.
 *
 * Expects JSON body: { config: ChartConfig }
 *
 * - `config.title` (string, required): The chart title.
 * - `config.type` (ChartType, required): One of 'bar', 'line', 'pie'.
 * - `config.width` (number, optional): Chart width.
 * - `config.height` (number, optional): Chart height.
 *
 * Returns 200 with { success: true, data: ChartDataset } on success.
 * Returns 400 with { error: string } if the config is invalid.
 */
router.post('/api/charts/data', (req: Request, res: Response) => {
  try {
    const { config } = req.body as { config?: ChartConfig };

    if (!config) {
      res.status(400).json({ error: 'Request body must include a "config" object' });
      return;
    }

    if (!chartService.validateConfig(config)) {
      res.status(400).json({ error: 'Invalid chart configuration. A valid "title" and "type" (bar, line, or pie) are required.' });
      return;
    }

    const data = chartService.generateMockData(config);
    res.status(200).json({ success: true, data });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    res.status(400).json({ error: message });
  }
});

export default router;