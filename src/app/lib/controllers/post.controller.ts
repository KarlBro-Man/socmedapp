import { DraftPostDTO } from "../dtos/draftpost-request.dto";
import { ScheduledPostDTO } from "../dtos/scheduledpost-request.dto";
import { PostService } from "../services/post.service";

export class PostController {
  async saveScheduledPost(scheduledPost: ScheduledPostDTO) {
    const postService = new PostService();
    return postService.saveScheduledPost(scheduledPost);
  }

  async getUserPosts(userId) {
    const postService = new PostService();
    return await postService.getUserPosts(userId);
  }

  async saveDraftPost(draftPost: DraftPostDTO) {
    const postService = new PostService();
    return await postService.saveDraftPost(draftPost);
  }

  async getDraftPosts() {
    const postService = new PostService();
    return await postService.getDraftPosts();
  }

  async getApprovedPosts() {
    const postService = new PostService();
    return await postService.getApprovedPosts();
  }

  async approvePost(id: number, scheduledAt: Date) {
    const postService = new PostService();
    return await postService.approvePost(id, scheduledAt);
  }

  async returnToDraft(id: number) {
    const postService = new PostService();
    return await postService.returnToDraft(id);
  }

  async deletePost(id: any) {
    const parsedId = parseInt(id);
    const postService = new PostService();
    return await postService.deletePost(parsedId);
  }
}
