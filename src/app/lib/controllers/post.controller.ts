import { DraftPostDTO } from "../dtos/draftpost-request.dto";
import { ScheduledPostDTO } from "../dtos/scheduledpost-request.dto";
import { PostService } from "../services/post.service";
const postService = new PostService();

export class PostController {
  async saveScheduledPost(scheduledPost: ScheduledPostDTO) {
    return postService.saveScheduledPost(scheduledPost);
  }

  async getUserPosts(userId) {
    return await postService.getUserPosts(userId);
  }

  async saveDraftPost(draftPost: DraftPostDTO) {
    return await postService.saveDraftPost(draftPost);
  }

  async getDraftPosts() {
    return await postService.getDraftPosts();
  }

  async getApprovedPosts() {
    return await postService.getApprovedPosts();
  }

  async approvePost(id: number, scheduledAt: Date) {
    return await postService.approvePost(id, scheduledAt);
  }

  async returnToDraft(id: number) {
    return await postService.returnToDraft(id);
  }

  async deletePost(id: any) {
    const parsedId = parseInt(id);
    return await postService.deletePost(parsedId);
  }
}
