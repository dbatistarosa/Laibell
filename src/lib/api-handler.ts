import { NextRequest, NextResponse } from 'next/server';
import { AppError, ValidationError } from '@/lib/errors';
import { ZodError } from 'zod';

type Handler = (req: NextRequest) => Promise<NextResponse>;

export function withErrorHandler(handler: Handler) {
  return async (req: NextRequest) => {
    try {
      return await handler(req);
    } catch (error: any) {
      console.error('[API Error]', error);

      if (error instanceof ZodError) {
        const errors: Record<string, string> = {};
        error.errors.forEach((err) => {
          const path = err.path.join('.');
          errors[path] = err.message;
        });
        return NextResponse.json(
          { error: 'Validation error', errors },
          { status: 400 }
        );
      }

      if (error instanceof AppError) {
        return NextResponse.json(
          { error: error.message, code: error.code },
          { status: error.status }
        );
      }

      return NextResponse.json(
        { error: 'Internal server error' },
        { status: 500 }
      );
    }
  };
}
