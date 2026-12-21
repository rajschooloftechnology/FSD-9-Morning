document.getElementById("addPasswordFrom").addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Password Saved");
});

function AddNewPassword() {
  const webNM = document.getElementById("websiteName").value.trim();
  const webURL = document.getElementById("websiteUrl").value.trim();
  const webUN = document.getElementById("websiteUserName").value.trim();
  const webPS = document.getElementById("websitePassword").value;
  const webCPS = document.getElementById("websiteCFPassword").value;

  if (!webNM || !webURL || !webUN || !webPS || !webCPS) {
    alert("All Feilds Required");
    return;
  }

  if (webCPS !== webPS) {
    alert("Password Don't Match");
    return;
  }

  const packetId = Math.floor(Math.random() * 1000000);

  const passwordPacket = {
    PacketId: packetId,
    WebsiteName: webNM,
    WebsiteURL: webURL,
    WebsiteUserName: webUN,
    WebsitePassword: webPS,
  };

  console.log(passwordPacket);
}
