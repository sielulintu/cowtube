class Video {
  constructor(name, length, description, owner) {
    this.name = name;
    this.description = description;
    this.length = length;
    this.likeCount = 0;
    this.likers = [];
    this.comments = [];
    this.owner = owner;
    //File Location
  }
}
module.exports = Video;
