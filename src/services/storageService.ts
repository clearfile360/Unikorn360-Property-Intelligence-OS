import { getSupabaseClient, isSupabaseConfigured } from './supabase';

export interface StorageUploadResult {
  storage_path: string;
  file_name: string;
  file_size_kb: number;
  file_type: string;
  public_url?: string;
}

/**
 * Upload field photo evidence to the 'task-evidence' Supabase Storage bucket.
 */
export async function uploadTaskEvidencePhoto(
  file: File,
  orgId: string,
  taskId: string
): Promise<StorageUploadResult> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    throw new Error('Supabase client is not configured. Storage uploads require an active Supabase connection.');
  }

  const timestamp = Date.now();
  const fileExt = file.name.split('.').pop() || 'jpg';
  const cleanFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
  const storagePath = `${orgId}/${taskId}/${timestamp}_${cleanFileName}`;

  const { error } = await client.storage
    .from('task-evidence')
    .upload(storagePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    throw new Error(`Failed to upload task evidence photo: ${error.message}`);
  }

  let publicUrl: string | undefined;
  try {
    const { data } = client.storage.from('task-evidence').getPublicUrl(storagePath);
    publicUrl = data?.publicUrl;
  } catch (e) {
    // Bucket might be private, which is fine
  }

  return {
    storage_path: storagePath,
    file_name: file.name,
    file_size_kb: Math.round(file.size / 1024),
    file_type: file.type || `image/${fileExt}`,
    public_url: publicUrl,
  };
}

/**
 * Upload a property municipal document (PDF/image) to the 'property-documents' Supabase Storage bucket.
 */
export async function uploadPropertyDocument(
  file: File,
  orgId: string,
  propertyId?: string
): Promise<StorageUploadResult> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    throw new Error('Supabase client is not configured. Document uploads require an active Supabase connection.');
  }

  const timestamp = Date.now();
  const cleanFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
  const targetPrefix = propertyId ? `props/${propertyId}` : 'unassigned';
  const storagePath = `${orgId}/${targetPrefix}/${timestamp}_${cleanFileName}`;

  const { error } = await client.storage
    .from('property-documents')
    .upload(storagePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    throw new Error(`Failed to upload property document: ${error.message}`);
  }

  return {
    storage_path: storagePath,
    file_name: file.name,
    file_size_kb: Math.round(file.size / 1024),
    file_type: file.type || 'application/pdf',
  };
}

/**
 * Get a signed URL for a private storage asset.
 */
export async function getSignedDownloadUrl(
  bucket: 'task-evidence' | 'property-documents',
  storagePath: string,
  expiresInSeconds = 300
): Promise<string | null> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) return null;

  try {
    const { data, error } = await client.storage
      .from(bucket)
      .createSignedUrl(storagePath, expiresInSeconds);

    if (error || !data) return null;
    return data.signedUrl;
  } catch (e) {
    return null;
  }
}
