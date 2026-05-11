import axios, { AxiosInstance } from 'axios';

interface HighsfieldGenerateRequest {
  prompt: string;
  model: string;
  width?: number;
  height?: number;
  guidance_scale?: number;
  num_inference_steps?: number;
}

interface HighsfieldGenerateResponse {
  id: string;
  status: 'queued' | 'processing' | 'completed' | 'failed';
  result?: {
    url: string;
    seed: number;
  };
  error?: string;
}

class HighsfieldClient {
  private client: AxiosInstance;
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.client = axios.create({
      baseURL: 'https://api.higgsfield.ai/v1',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    });
  }

  async generateImage(
    req: HighsfieldGenerateRequest
  ): Promise<HighsfieldGenerateResponse> {
    try {
      const response = await this.client.post('/generate', {
        prompt: req.prompt,
        model: req.model,
        width: req.width || 1024,
        height: req.height || 1024,
        guidance_scale: req.guidance_scale || 7.5,
        num_inference_steps: 30,
      });

      return response.data;
    } catch (error: any) {
      console.error('[Higgsfield Error]', error.response?.data || error.message);
      throw new Error(`Higgsfield API Error: ${error.message}`);
    }
  }

  async getGenerationStatus(generationId: string): Promise<HighsfieldGenerateResponse> {
    try {
      const response = await this.client.get(`/generate/${generationId}`);
      return response.data;
    } catch (error: any) {
      console.error('[Higgsfield Status Error]', error.message);
      throw new Error(`Higgsfield Status Error: ${error.message}`);
    }
  }

  async pollGenerationComplete(
    generationId: string,
    maxAttempts: number = 300, // 5 mins with 1s polling
    pollInterval: number = 1000
  ): Promise<string> {
    let attempts = 0;

    while (attempts < maxAttempts) {
      const status = await this.getGenerationStatus(generationId);

      if (status.status === 'completed' && status.result?.url) {
        return status.result.url;
      }

      if (status.status === 'failed') {
        throw new Error(`Generation failed: ${status.error || 'Unknown error'}`);
      }

      await new Promise((resolve) => setTimeout(resolve, pollInterval));
      attempts++;
    }

    throw new Error('Generation polling timeout');
  }
}

export function createHighsfieldClient() {
  const apiKey = process.env.HIGGSFIELD_API_KEY;
  if (!apiKey) {
    throw new Error('HIGGSFIELD_API_KEY is not set');
  }
  return new HighsfieldClient(apiKey);
}

export default HighsfieldClient;
