const soap = require("soap");
const CALCULATOR_WSDL_URL = "http://localhost:8000/calculator?wsdl";
const TEMPERATURE_WSDL_URL = "http://localhost:8000/temperature?wsdl";
async function main() {
  try {
    // Créer le client SOAP
    const client = await soap.createClientAsync(CALCULATOR_WSDL_URL);
    const clientTemperature =
      await soap.createClientAsync(TEMPERATURE_WSDL_URL);

    console.log("✅ Client SOAP connecté !");
    console.log(
      "�� Opérations disponibles pour calculator:",
      Object.keys(client.CalculatorService.CalculatorPort),
    );
    console.log(
      "�� Opérations disponibles pour temperature:",
      Object.keys(clientTemperature.TemperatureService.TemperaturePort),
    );
    console.log("\n--- Tests des opérations ---\n");
    // Test Addition
    const addResult = await client.AddAsync({ a: 10, b: 5 });
    console.log(`Addition: 10 + 5 = ${addResult[0].result}`);
    // Test Soustraction
    const subResult = await client.SubtractAsync({ a: 10, b: 3 });
    console.log(`Soustraction: 10 - 3 = ${subResult[0].result}`);
    // Test Multiplication
    const mulResult = await client.MultiplyAsync({ a: 4, b: 7 });
    console.log(`Multiplication: 4 × 7 = ${mulResult[0].result}`);
    // Test Division
    const divResult = await client.DivideAsync({ a: 20, b: 4 });
    console.log(`Division: 20 ÷ 4 = ${divResult[0].result}`);
    // Test Modulo
    const modResult = await client.ModuloAsync({ a: 20, b: 3 });
    console.log(`Modulo: 20 % 3 = ${modResult[0].result}`);
    // Test Power
    const powResult = await client.PowerAsync({ a: 2, b: 3 });
    console.log(`Power: 2 ^ 3 = ${powResult[0].result}`);
    // Test Division par zéro (erreur)
    console.log("\n--- Test erreur: Division par zéro ---");
    try {
      await client.DivideAsync({ a: 10, b: 0 });
    } catch (error) {
      console.log(
        "❌ Erreur capturée:",
        error.root?.Envelope?.Body?.Fault?.Reason?.Text || error.message,
      );
    }
    // Test temperature service
    const CelsToFarhen = await clientTemperature.CelsiusToFahrenheitAsync({
      a: 10,
    });
    console.log(
      `\n\nCelsiusToFahrenheit: 10 * 9/5 + 32 = ${CelsToFarhen[0].result}`,
    );
  } catch (error) {
    console.error("Erreur de connexion:", error.message);
  }
}
main();
