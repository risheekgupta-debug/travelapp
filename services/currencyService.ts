interface ExchangeRates {
    [key: string]: number;
}

// Using Frankfurter.app as it's a free, open-source API with no key required.
const API_BASE_URL = 'https://api.frankfurter.app';

export const fetchRates = async (baseCurrency: string): Promise<ExchangeRates | null> => {
    if (!baseCurrency) {
        return null;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/latest?from=${baseCurrency}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch exchange rates: ${response.statusText}`);
        }
        const data = await response.json();
        return data.rates;
    } catch (error) {
        console.error("Currency service error:", error);
        // In case of an error, we can't perform conversions.
        return null; 
    }
};
