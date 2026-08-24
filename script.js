const buttons = document.querySelectorAll(".game button");

const links = [
  "https://play.google.com/store/apps/details?id=com.konami.pesam",
  "https://play.google.com/store/apps/details?id=com.maleo.bussimulatorid",
  "https://play.google.com/store/apps/details?id=com.dts.freefireth",
  "https://play.google.com/store/apps/details?id=com.tencent.ig",
  "#",
  "#",
  "#"const rdrLink = https://www.google.com/url?sa=t&source=web&rct=j&opi=89978449&url=https://play.google.com/store/apps/details%3Fid%3Dcom.netflix.NGP.Kamo%26hl%3Den%26referrer%3Dutm_source%253Dgoogle%2526utm_medium%253Dorganic%2526utm_term%253Drdr%2Bplaystore%2Blink%2Bcopy%26pcampaignid%3DAPPU_1_xkGMasvoLO-ohvcP1MuQyQY&ved=2ahUKEwjL46q1qrmWAxVvlOEIHdQlJGkQ5YQBegQICxAC&usg=AOvVaw1I29SH1miqXYYtMz4dNewV."https://www.rockstargames.com/reddeadredemption";
#

buttons.forEach((button, index) => {
  button.onclick = function () {
    if (links[index] !== "#") {
      window.open(links[index], "_blank");
    } else {
      alert("Official page coming soon! 🎮");
    }
  };
});
