class Video {
  static all = [];
  constructor(name, durationMinutes, description, owner) {
    this.name = name;
    this.description = description;
    this.durationMinutes = durationMinutes;
    this.likeCount = 0;
    this.likers = [];
    this.comments = [];
    this.owner = owner;
    Video.all.push(this);
    //File Location
  }
  addComment(user, text) {
    this.comments.push({ text, user });
  }
  addLike(user, action) {
    if (this.likers.includes(user) === false) {
      this.likers.push({ liker: user, count: 0 });
    }
    const index = this.likers.findIndex((c) => c.liker === user);
    if (
      (this.likers[index].count === 0 || this.likers[index].count === -1) &&
      action === "like"
    ) {
      this.likeCount = this.likeCount + 1 - this.likers[index].count;
      this.likers[index].count = 1;
    } else if (
      (this.likers[index].count === 0 || this.likers[index].count === +1) &&
      action === "dislike"
    ) {
      this.likeCount = this.likeCount - 1 + this.likers[index].count;
      this.likers[index].count = -1;
    } else if (
      (this.likers[index].count === -1 || this.likers[index].count === +1) &&
      action === "neutralize"
    ) {
      this.likeCount = this.likeCount - this.likers[index].count;
      this.likers[index].count = 0;
    } else {
      console.log("invalid action");
    }
  }
}
module.exports = Video;
