import { ImageService } from "@/app/lib/services/image.service";

const imageService = new ImageService();
export async function GET() {
  return await imageService.getImages();
}
