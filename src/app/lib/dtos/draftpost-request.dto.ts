import { PostStatus } from "../database/models/Post";

export class DraftPostDTO {
  content?: string;

  constructor(content) {
    this.content = content;
  }
}
