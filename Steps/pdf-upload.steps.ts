import { expect, APIResponse } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from './fixtures';

const { When, Then } = createBdd(test);
// Fixed: Added '/post' to the endpoint URL
const UPLOAD_ENDPOINT = 'https://httpbin.org/post';

let apiResponse: APIResponse;

When('the user uploads a valid PDF file to the API endpoint', async ({ request }) => {
  const validPdfBuffer = Buffer.from('%PDF-1.4\n1 0 obj<</Type/Catalog>>endobj\n%%EOF');

  apiResponse = await request.post(UPLOAD_ENDPOINT, {
    multipart: {
      file: {
        name: 'valid-document.pdf',
        mimeType: 'application/pdf',
        buffer: validPdfBuffer,
      },
    },
  });
});

Then('the API should return a 200 success status with file details', async () => {
  expect(apiResponse.status()).toBe(200);
  const body = await apiResponse.json();
  // Fixed: Validate 'file' property exists and is non-empty (handles base64 response)
  expect(body.files).toHaveProperty('file');
  expect(body.files.file.length).toBeGreaterThan(0);
});

When('the user uploads an oversized PDF file of {int} MB to the API endpoint', async ({ request }, sizeInMB: number) => {
  const byteSize = sizeInMB * 1024 * 1024;
  const largePdfBuffer = Buffer.concat([
    Buffer.from('%PDF-1.4\n'),
    Buffer.alloc(byteSize, 'A'),
    Buffer.from('\n%%EOF'),
  ]);

  apiResponse = await request.post(UPLOAD_ENDPOINT, {
    multipart: {
      file: {
        name: 'oversized-document.pdf',
        mimeType: 'application/pdf',
        buffer: largePdfBuffer,
      },
    },
  });
});

Then('the API should reject the request with a payload size error', async () => {
  expect(apiResponse.status()).toBeGreaterThanOrEqual(400);
  expect([400, 413]).toContain(apiResponse.status());
});
