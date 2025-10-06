import { PostStatus } from "../database/models/Post";

export class ScheduledPostDTO {
  content?: string;
  status?: PostStatus;
  scheduledAt?: Date;
  createdAt?: Date;
  socialMediaPlatform?: string;

  constructor(content, status, scheduledAt, socialMediaPlatform) {
    this.content = content;
    this.status = status;
    this.scheduledAt = scheduledAt;
    this.socialMediaPlatform = socialMediaPlatform;
  }
}
