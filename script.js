const pageFlip = new St.PageFlip(
  document.getElementById("book"),
  {
    width: 180,
    height: 260,
    size: "stretch",
    showCover: true,
    maxShadowOpacity: 0.6,
    drawShadow: true,
    mobileScrollSupport: false
  }
);

pageFlip.loadFromImages([
  // COVER (thicker looking)
  "https://uploads.onecompiler.io/447x6ynd7/447x6xpg3/1.png",

  // INNER PAGES (paper-textured images)
  "https://uploads.onecompiler.io/447x6ynd7/447x6xpg3/2.png",
  "https://uploads.onecompiler.io/447x6ynd7/447x6xpg3/3.png",
  "https://uploads.onecompiler.io/447x6ynd7/447x6xpg3/4.png",
  "https://uploads.onecompiler.io/447x6ynd7/447x6xpg3/5.png",
  "https://uploads.onecompiler.io/447x6ynd7/447x6xpg3/6.png",
  "https://uploads.onecompiler.io/447x6ynd7/447x6xpg3/7.png",
  "https://uploads.onecompiler.io/447x6ynd7/447x6xpg3/8.png",
  "https://uploads.onecompiler.io/447x6ynd7/447x6xpg3/9.png"
  
  
]);
