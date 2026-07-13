const express = require("express");
const {RtcTokenBuilder, RtcRole} = require("agora-token");

const app = express();
const PORT = process.env.PORT || 3000;
const AGORA_APP_ID = "cf64c590687a48958596fb2921f9e765";
const AGORA_APP_CERT = "8335ecc459e048a8b6f7c1e696b93e55";

app.get("/", (req, res) => res.send("Sizux Token Server OK"));
app.get("/token", (req, res) => {
  const channelName = Math.floor(Math.random() * 100000).toString();
  const token = RtcTokenBuilder.buildTokenWithUid(
    AGORA_APP_ID, AGORA_APP_CERT, channelName, 0,
    RtcRole.PUBLISHER, Math.floor(Date.now() / 1000) + 36000,
  );
  res.json({agoraToken: token, channelName: channelName});
});

app.listen(PORT, () => console.log(`Server on port ${PORT}`));
