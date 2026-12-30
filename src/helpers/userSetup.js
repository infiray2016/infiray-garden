// 옵시디언의 ![[이름.mp4]] 를 영상 재생기로 바꾼다. 발행 플러그인은 영상을 올리지 않고 img/user 아래의 영상을 지우므로,
// 영상 파일은 플러그인이 건드리지 않는 src/site/img/guide-video 에 둔다.
const VIDEO_EMBED = /!\[\[([^\]|]+\.mp4)(?:\|[^\]]*)?\]\]/g;
const VIDEO_DIR = "/img/guide-video/";

function videoTag(_match, link) {
  const name = link.split("/").pop().trim().normalize("NFC");
  return `<video controls playsinline preload="metadata" style="width:100%;border-radius:8px" src="${VIDEO_DIR}${encodeURIComponent(name)}"></video>`;
}

function userMarkdownSetup(md) {
  // The md parameter stands for the markdown-it instance used throughout the site generator.
  // Feel free to add any plugin you want here instead of /.eleventy.js
  md.core.ruler.before("normalize", "video_embed", (state) => {
    state.src = state.src.replace(VIDEO_EMBED, videoTag);
  });
}
function userEleventySetup(eleventyConfig) {
  // The eleventyConfig parameter stands for the the config instantiated in /.eleventy.js.
  // Feel free to add any plugin you want here instead of /.eleventy.js
}
exports.userMarkdownSetup = userMarkdownSetup;
exports.userEleventySetup = userEleventySetup;
