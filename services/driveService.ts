import { getAccessToken } from './authService';

export const uploadFileToDrive = async (blobUrl: string, fileName: string, mimeType: string) => {
  const token = await getAccessToken();
  if (!token) throw new Error("Google Drive OAuth token not found. Please reconnect.");

  const response = await fetch(blobUrl);
  const blob = await response.blob();

  const metadata = {
    name: fileName,
    mimeType,
  };

  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append('file', blob);

  const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: form,
  });

  if (!res.ok) {
    throw new Error('Failed to upload file to Google Drive.');
  }

  return await res.json();
};
