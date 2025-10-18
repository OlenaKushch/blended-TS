interface ConvertCurrencyParams {
    amount: number;
    currency: "USD" | "EUR" | "UAH"; //uniont type - 
    // Типізуйте параметри функції дозволивши властивості currency лише одне із значень "USD", "EUR", "UAH".
}

function convertCurrency({ amount, currency }: ConvertCurrencyParams) : void { //функція нічого не повертає, тому void
  console.log(`Converting ${amount} to ${currency}`);
}
convertCurrency({ amount: 5, currency: "EUR" });