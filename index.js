//OOP programming based on real life objects
//Objects= user, video and their interacitons
const chalk = require("chalk");
const Video = require("./video");
const User = require("./user");
// #CREATIONS
const selma = new User("selma", "selma@gmail.com", "Cooking Vids");
selma.createVideo("Menemen Tarifi", 60, "Sogansiz menemen nasil yapilir ogren");
selma.createVideo("Yaprak Sarma", 80, "Sarmanin incelikleri ...");
selma.videos[1].addLike(selma, "like");
selma.videos[1].addLike(selma, "like");
selma.videos[1].addLike(selma, "like");
selma.videos[1].addLike(selma, "like");
selma.videos[1].addComment(selma, "Sarma dedigin ince olur dostimm");

console.log(selma);
// #VIDEO
function printVideos(usr) {
  usr.videos.forEach(printVideo);
}

function printVideo(video) {
  console.log(
    ` *${chalk.blue(video.name)} which is about "${chalk.gray(video.description)}" is ${chalk.yellow(video.length)} minutes and has ${chalk.red(video.likeCount)} likes`,
  );
}
console.log("VIDEOS =");
printVideos(selma);
// #COMMENT
function printComment(comment) {
  console.log(` ${chalk.green(comment.user.name)}`, "=>", comment.text);
}

function printCommentVideo(vid) {
  if (vid.comments.length === 1) {
    console.log(
      ` -${chalk.blue(vid.name)}, has  ${chalk.yellow(vid.comments.length)} comment :`,
    );
  } else if (vid.comments.length > 1) {
    console.log(
      ` -${chalk.blue(vid.name)}, has  ${chalk.yellow(vid.comments.length)} comments :`,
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
