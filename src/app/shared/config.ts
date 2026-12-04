export class Config {
  serverEndpoint = "http://localhost:5200";
  redirectUrl = "https://valospectra.com";
  sponsorImageUrls: string[] = [];
  sponsorImageRotateSpeed = 5000; // in milliseconds

  mapbanEndpoint = "https://mapban-socket.valospectra.com";
  // mapbanEndpoint = "http://localhost:11201";

  attackerColorPrimary = "#FFB300";
  attackerColorSecondary = "#FFB300";
  attackerColorShieldCurrency = "#FFC233";

  defenderColorPrimary = "#3B46F2";
  defenderColorSecondary = "#5D67FF";
  defenderColorShieldCurrency = "#5D67FF";

  statsEndpoint = "https://stats.valospectra.com";
  // statsEndpoint = "http://localhost:31000";

  extrasEndpoint = "https://eu-extras.valospectra.com";
  // extrasEndpoint = "http://localhost:5101";

  public constructor(init?: Partial<Config>) {
    Object.assign(this, init);
  }
}
