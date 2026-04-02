import streamifier from "streamifier";
import cloudinary from "../config/cloudinary";

export interface UploadOptions {
  folder: string;
  resourceType?: "image" | "raw" | "auto";
  tags?: string[];
}

export interface CloudinaryUploadResult {
  secure_url: string;
  public_id: string;
  resource_type: string;
  original_filename: string;
  bytes: number;
  format?: string;
  version?: number;
}

export class CloudinaryService {
  private ensureConfigured() {
    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      throw new Error(
        "Cloudinary credentials are missing. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET."
      );
    }
  }

  async uploadBuffer(
    buffer: Buffer,
    options: UploadOptions
  ): Promise<CloudinaryUploadResult> {
    this.ensureConfigured();

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: options.folder,
          resource_type: options.resourceType ?? "auto",
          tags: options.tags ?? [],
          use_filename: true,
          unique_filename: true,
          overwrite: false
        },
        (error, result) => {
          if (error) {
            const message =
              typeof error === "object" && error && "message" in error
                ? String((error as { message?: unknown }).message)
                : "Cloudinary upload failed";
            return reject(new Error(message));
          }

          if (!result) {
            return reject(new Error("Cloudinary upload failed"));
          }

          resolve(result as CloudinaryUploadResult);
        }
      );

      streamifier.createReadStream(buffer).pipe(uploadStream);
    });
  }

  async destroy(
    publicId: string,
    resourceType: "image" | "raw" | "video" = "raw"
  ) {
    this.ensureConfigured();

    return cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  }

  async deleteFile(publicId: string): Promise<void> {
    await this.destroy(publicId, "raw").catch(async () => {
      await this.destroy(publicId, "image").catch(async () => {
        await this.destroy(publicId, "video");
      });
    });
  }
}

export const cloudinaryService = new CloudinaryService();
