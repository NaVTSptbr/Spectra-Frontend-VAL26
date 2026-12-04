export class Config {
  serverEndpoint = "http://localhost:5200";
  redirectUrl = "https://valospectra.com";
  sponsorImageUrls: string[] = [];
  sponsorImageRotateSpeed = 5000; // in milliseconds

  mapbanEndpoint = "https://mapban-socket.valospectra.com";
  // mapbanEndpoint = "http://localhost:11201";

  attackerColorPrimary = "#FFB300"; // Amarelo ES
  attackerColorSecondary = "#FFC233";
  attackerColorShieldCurrency = "#E6A100";

  defenderColorPrimary = "#0C15AE"; // Azul ES
  defenderColorSecondary = "#2A34D0";
  defenderColorShieldCurrency = "#0C15AE";

  statsEndpoint = "https://stats.valospectra.com";
  // statsEndpoint = "http://localhost:31000";

  extrasEndpoint = "https://eu-extras.valospectra.com";
  // extrasEndpoint = "http://localhost:5101";

  public constructor(init?: Partial<Config>) {
    Object.assign(this, init);
  }
}
