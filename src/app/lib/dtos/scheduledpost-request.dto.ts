export class ScheduledPostDTO {
  content?: string;
  status?: string;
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
