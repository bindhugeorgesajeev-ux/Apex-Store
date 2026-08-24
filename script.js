const buttons = document.querySelectorAll(".game button");

const links = [
  "https://play.google.com/store/apps/details?id=com.konami.pesam",
  "https://play.google.com/store/apps/details?id=com.maleo.bussimulatorid",
  "https://play.google.com/store/apps/details?id=com.dts.freefireth",
  "https://play.google.com/store/apps/details?id=com.tencent.ig",
  "#",
  "#",
  "#"
];

buttons.forEach((button, index) => {
  button.onclick = function () {
    if (links[index] !== "#") {
      window.open(links[index], "_blank");
    } else {
      alert("Official page coming soon! 🎮");
    }
  };
});
