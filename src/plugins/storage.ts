import { s3Storage } from '@payloadcms/storage-s3'
import type { Plugin } from 'payload'

/**
 * Mídia em storage S3-compatível (MinIO no nosso deploy; também serve R2, B2...).
 * Só liga quando as variáveis S3_* existem; sem elas a mídia fica em disco
 * (`public/media`), o que exige volume persistente no container.
 * Os arquivos continuam servidos por `/api/media/file/...`, então nada muda nas URLs.
 */
const configured = Boolean(
  process.env.S3_BUCKET && process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY,
)

export const storagePlugins: Plugin[] = configured
  ? [
      s3Storage({
        collections: { media: true },
        bucket: process.env.S3_BUCKET as string,
        config: {
          credentials: {
            accessKeyId: process.env.S3_ACCESS_KEY_ID as string,
            secretAccessKey: process.env.S3_SECRET_ACCESS_KEY as string,
          },
          region: process.env.S3_REGION || 'us-east-1', // MinIO ignora, mas o SDK exige
          endpoint: process.env.S3_ENDPOINT, // ex.: http://minio:9000 (rede interna do Dokploy)
          forcePathStyle: true, // obrigatório no MinIO (bucket no caminho, não no subdomínio)
        },
      }),
    ]
  : []
