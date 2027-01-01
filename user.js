const Video = require("./video");
class User {
  constructor(name, email, description) {
    this.name = name;
    this.email = email;
    this.description = description;
    this.videos = [];
    this.like = [];
    this.comments = [];
  }
  createVideo(name, length, description) {
    const vid = new Video(name, length, description, this);
    this.videos.push(vid);
  }

  likeVideo(video, action) {
    if (video.likers.includes(this) === false) {
      video.likers.push({ liker: this, count: 0 });
    }
    const index = video.likers.findIndex((c) => c.liker === this);
    if (
      (video.likers[index].count === 0 || video.likers[index].count === -1) &&
      action === "like"
    ) {
      video.likeCount = video.likeCount + 1 - video.likers[index].count;
      video.likers[index].count = 1;
    } else if (
      (video.likers[index].count === 0 || video.likers[index].count === +1) &&
      action === "dislike"
    ) {
      video.likeCount = video.likeCount - 1 + video.likers[index].count;
      video.likers[index].count = -1;
    } else if (
      (video.likers[index].count === -1 || video.likers[index].count === +1) &&
      action === "neutralize"
    ) {
      video.likeCount = video.likeCount - video.likers[index].count;
      video.likers[index].count = 0;
    } else {
      console.log("invalid action");
    }
  }
  commentVideo(video, comment) {
    video.comments.push({ comment, author: this });
  }
}
module.exports = User;
