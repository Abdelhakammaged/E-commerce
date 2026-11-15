// cleanup-uploaded-files.filter.ts
import { ArgumentsHost, Catch } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { Request } from 'express';
import {
  deleteProductImageFiles,
  toProductImageUrls,
} from './product-images.storage';

@Catch()
export class CleanupUploadedFilesFilter extends BaseExceptionFilter {
  async catch(exception: unknown, host: ArgumentsHost) {
    const req = host.switchToHttp().getRequest<Request>();
    const files = Array.isArray(req.files) ? req.files : [];

    if (files.length) {
      await deleteProductImageFiles(toProductImageUrls(files));
    }

    super.catch(exception, host);
  }
}
