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
}
module.exports = User;
