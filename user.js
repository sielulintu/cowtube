const Video = require("./video");
class User {
  constructor(name, email, description) {
    this.name = name;
    this.email = email;
    this.description = description;
    this.videos = [];
  }
  createVideo(name, length, description) {
    const vid = new Video(name, length, description, this);
    this.videos.push(vid);
  }

  likeVideo(video, action) {
    if (action === "like") {
      video.likeCount = video.likeCount + 1;
    } else if (action === "dislike") {
      video.likeCount = video.likeCount - 1;
    }
  }
  commentVideo(video, comment) {
    video.comments.push({ comment, author: this });
  }
}
module.exports = User;
