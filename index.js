//OOP programming based on real life objects
//Objects= user, video and their interacitons
const chalk = require("chalk");
const User = require("./user");
const Video = require("./video");
// #CREATIONS
const selma = new User("selma", "selma@gmail.com", "Cooking Vids");
const ayse = new User("ayse", "ayse@gmail.com", "HUGE ADVENTURES!");
selma.createVideo("Menemen Tarifi", 60, "Sogansiz menemen nasil yapilir ogren");
selma.createVideo("Yaprak Sarma", 80, "Sarmanin incelikleri ...");
selma.videos[1].addLike(selma, "like");
selma.videos[1].addLike(selma, "like");
selma.videos[1].addLike(selma, "like");
selma.videos[1].addLike(selma, "like");
selma.videos[0].addComment(
  ayse,
  "Low Effort Trash Content, Too Boring to Watch ewww",
);
selma.videos[0].addLike(ayse, "dislike");
selma.videos[0].addLike(ayse, "dislike");
selma.videos[0].addLike(ayse, "dislike");
selma.videos[0].addLike(ayse, "dislike");
selma.videos[1].addComment(selma, "Sarma dedigin ince olur dostimm");
selma.videos[0].addComment(selma, "This Dish, One of my favorites, yummyy:)))");

console.log(selma);
// #VIDEO
function printVideos(usr) {
  usr.videos.forEach(printVideo);
}

function printVideo(video) {
  console.log(
    ` *${chalk.blue(video.name)} which is about "${chalk.gray(video.description)}" is ${chalk.yellow(video.durationMinutes)} minutes and has ${chalk.red(video.likeCount)} likes`,
  );
}

console.log("VIDEOS =");
printVideos(selma);
//#SEARCH
console.log("Search Results:");
function videoSearch(title) {
  const found = Video.all.filter((video) =>
    video.name.toLowerCase().includes(title.toLowerCase()),
  );
  const search = title;
  found.forEach((video) =>
    console.log(`${chalk.yellow(title)} => ${chalk.blue(video.name)}`),
  );
}
videoSearch("Menemen");
videoSearch("Yaprak");
// #COMMENT
function printComment(comment) {
  console.log(` ${chalk.green(comment.user.name)}`, "=>", comment.text);
}

function printCommentVideo(vid) {
  if (vid.comments.length === 1) {
    console.log(
      ` -${chalk.blue(vid.name)} (${chalk.red(vid.likeCount)}), has  ${chalk.yellow(vid.comments.length)} comment :`,
    );
  } else if (vid.comments.length > 1) {
    console.log(
      ` -${chalk.blue(vid.name)} (${chalk.red(vid.likeCount)}), has  ${chalk.yellow(vid.comments.length)} comments :`,
    );
  }
  vid.comments.forEach(printComment);

  //specify the video
}

function printCommentAll(usr) {
  // Prints all comments in the users channel
  usr.videos.forEach(printCommentVideo);
}
console.log("COMMENTS =");
printCommentAll(selma);
