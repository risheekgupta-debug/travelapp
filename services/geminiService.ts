import { GoogleGenAI, Type } from "@google/genai";
import { TripInput, ItineraryPlan } from '../types';
import { v4 as uuidv4 } from 'uuid';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getResponseSchema = () => {
    // A very detailed schema to ensure Gemini returns data in the correct format.
    const activitySchema = {
        type: Type.OBJECT,
        properties: {
            startTime: { type: Type.STRING, description: "Start time of the activity (e.g., '09:00 AM')." },
            endTime: { type: Type.STRING, description: "End time of the activity (e.g., '11:00 AM')." },
            name: { type: Type.STRING, description: "Name of the activity or place." },
            type: { type: Type.STRING, description: "Type of activity (e.g., 'Dining', 'Tour', 'Accommodation', 'Travel')." },
            description: { type: Type.STRING, description: "A brief, engaging description of the activity." },
            estimatedCostLocal: { type: Type.NUMBER, description: "Estimated cost in the local currency. 0 for free activities." },
            bookingLink: { type: Type.STRING, description: "A real-looking but placeholder booking link. Optional." },
            address: { type: Type.STRING, description: "The physical address of the activity location. Optional." },
            latitude: { type: Type.NUMBER, description: "The precise latitude for the activity's location. Optional but highly recommended." },
            longitude: { type: Type.NUMBER, description: "The precise longitude for the activity's location. Optional but highly recommended." },
            phone: { type: Type.STRING, description: "Contact phone number. Optional." },
            insiderTip: { type: Type.STRING, description: "A helpful insider tip for the activity. Optional." },
            distanceFromHotel: { type: Type.STRING, description: "Estimated travel time/distance from the day's primary accommodation. Optional." },
            mustDoTip: { type: Type.STRING, description: "A must-do highlight for this activity (e.g., 'Try the pistachio gelato'). Optional." },
            mustHaveItem: { type: Type.STRING, description: "An essential item to bring (e.g., 'Comfortable walking shoes'). Optional." },
            mustTryFood: { type: Type.STRING, description: "A specific food to try there (e.g., 'Margherita pizza'). Optional." },
            userReviews: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Up to 5 sample user reviews. Include some styled as if they are from TripAdvisor. Optional." },
        },
        required: ["startTime", "endTime", "name", "type", "description", "estimatedCostLocal"]
    };
    
    return {
        type: Type.OBJECT,
        properties: {
            tripTitle: { type: Type.STRING, description: "A creative and exciting title for the trip (e.g., 'An Unforgettable Week in Tokyo')." },
            destination: {
                type: Type.OBJECT,
                properties: {
                    city: { type: Type.STRING },
                    country: { type: Type.STRING },
                    latitude: { type: Type.NUMBER, description: "Accurate latitude of the main city." },
                    longitude: { type: Type.NUMBER, description: "Accurate longitude of the main city." },
                },
                required: ["city", "country", "latitude", "longitude"]
            },
            durationDays: { type: Type.NUMBER },
            numberOfTravelers: { type: Type.NUMBER },
            currencyLocal: { type: Type.STRING, description: "The 3-letter currency code for the destination (e.g., JPY, EUR)." },
            totalEstimatedCostLocal: { type: Type.NUMBER, description: "The total estimated cost for all activities for all travelers in local currency." },
            perPersonCosts: {
                type: Type.ARRAY,
                description: "A breakdown of estimated costs per person. Must include categories like 'Flights', 'Accommodation', 'Food', 'Activities'. If multiple destinations are involved and route optimization is enabled, also include an 'Inter-destination Travel' category.",
                items: {
                    type: Type.OBJECT,
                    properties: {
                        category: { type: Type.STRING, description: "e.g., 'Flights', 'Accommodation', 'Food', 'Activities'" },
                        localCurrency: { type: Type.NUMBER, description: "Cost per person in local currency for this category." },
                    },
                    required: ["category", "localCurrency"]
                }
            },
            days: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        day: { type: Type.NUMBER },
                        theme: { type: Type.STRING, description: "A theme for the day (e.g., 'Historical Exploration', 'Culinary Adventure')." },
                        activities: { type: Type.ARRAY, items: activitySchema },
                    },
                    required: ["day", "theme", "activities"]
                }
            },
            suggestedActivities: { type: Type.ARRAY, items: activitySchema, description: "A list of 3-5 alternative or extra activities the user could do." },
            flightOptions: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        airline: { type: Type.STRING },
                        flightNumber: { type: Type.STRING, description: "A realistic flight number (e.g., 'UA837')." },
                        departureTime: { type: Type.STRING, description: "Full departure date and time in ISO 8601 format (e.g., '2024-10-26T10:30:00') based on the trip's start date." },
                        arrivalTime: { type: Type.STRING, description: "Full arrival date and time in ISO 8601 format." },
                        originAirport: { type: Type.STRING, description: "Origin airport name and IATA code, e.g., 'San Francisco (SFO)'" },
                        destinationAirport: { type: Type.STRING, description: "Destination airport name and IATA code, e.g., 'Tokyo (NRT)'" },
                        duration: { type: Type.STRING, description: "Total flight duration, e.g., '14h 30m'" },
                        stops: { type: Type.NUMBER },
                        layoverInfo: { type: Type.STRING, description: "Details about any layovers, including duration and airport code (e.g., '1h 45m in Denver (DEN)'). Optional." },
                        price: { type: Type.NUMBER, description: "Price in local currency." },
                        bookingLink: { type: Type.STRING, description: "A real-looking but placeholder booking link." },
                    },
                    required: ["airline", "flightNumber", "departureTime", "arrivalTime", "originAirport", "destinationAirport", "duration", "stops", "price", "bookingLink"]
                }
            },
            accommodationOptions: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        type: { type: Type.STRING, description: "Type of accommodation, e.g., 'Hotel', 'Apartment', 'Hostel'." },
                        provider: { type: Type.STRING, description: "The booking platform, e.g., 'Booking.com', 'Airbnb', 'Vrbo'." },
                        rating: { type: Type.NUMBER, description: "Star rating (for hotels) or user rating (for others) from 1 to 5." },
                        pricePerNight: { type: Type.NUMBER, description: "Price in local currency." },
                        amenities: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of key amenities like 'Free Wi-Fi', 'Swimming Pool', 'Parking'." },
                        bookingLink: { type: Type.STRING, description: "A real-looking but placeholder booking link to the provider's site." },
                    },
                    required: ["name", "type", "provider", "rating", "pricePerNight", "amenities", "bookingLink"]
                }
            },
             airportTransferOptions: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        type: { type: Type.STRING, description: "e.g., 'Train', 'Taxi', 'Ride-share', 'Shuttle Bus'" },
                        estimatedCostMinLocal: { type: Type.NUMBER, description: "The minimum estimated cost as a number in local currency." },
                        estimatedCostMaxLocal: { type: Type.NUMBER, description: "The maximum estimated cost as a number in local currency." },
                        estimatedTime: { type: Type.STRING, description: "e.g., '60-90 minutes'" },
                        description: { type: Type.STRING, description: "Brief details about the option." },
                        bookingLink: { type: Type.STRING, description: "Optional booking link." },
                    },
                    required: ["type", "estimatedCostMinLocal", "estimatedCostMaxLocal", "estimatedTime", "description"]
                }
            },
            dosAndDonts: {
                type: Type.OBJECT,
                properties: {
                    dos: { type: Type.ARRAY, items: { type: Type.STRING } },
                    donts: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ["dos", "donts"]
            },
            customsInfo: {
                type: Type.OBJECT,
                properties: {
                    allowance: { type: Type.STRING, description: "General customs allowance info." },
                    restrictions: { type: Type.STRING, description: "Commonly restricted items." },
                    tip: { type: Type.STRING, description: "A helpful tip for customs." },
                },
                required: ["allowance", "restrictions"]
            },
            mustDo: {
                type: Type.ARRAY,
                description: "Top 3 absolute must-do experiences.",
                items: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                    },
                    required: ["title", "description"]
                }
            },
            mustBuy: {
                type: Type.ARRAY,
                description: "Top 3 must-buy souvenirs.",
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        description: { type: Type.STRING },
                        avgPriceLocal: { type: Type.NUMBER, description: "Average price as a single number in local currency." },
                    },
                    required: ["name", "description", "avgPriceLocal"]
                }
            },
             mustTry: {
                type: Type.ARRAY,
                description: "Top 3 must-try local foods or drinks.",
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        description: { type: Type.STRING },
                        avgPriceLocal: { type: Type.NUMBER, description: "Average price as a single number in local currency." },
                    },
                    required: ["name", "description", "avgPriceLocal"]
                }
            },
            localApps: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        appName: { type: Type.STRING },
                        category: { type: Type.STRING, description: "e.g., 'Transport', 'Food', 'Translation'" },
                        description: { type: Type.STRING },
                        androidLink: { type: Type.STRING, description: "Placeholder Google Play link." },
                        iosLink: { type: Type.STRING, description: "Placeholder Apple App Store link." },
                    },
                    required: ["appName", "category", "description", "androidLink", "iosLink"]
                }
            },
            localPhrases: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        phrase: { type: Type.STRING, description: "The phrase in the local language." },
                        translation: { type: Type.STRING, description: "The English translation." },
                    },
                    required: ["phrase", "translation"]
                }
            },
            localSimInfo: {
                type: Type.OBJECT,
                properties: {
                    provider: { type: Type.STRING, description: "A major local telecom provider." },
                    planDetails: { type: Type.STRING, description: "e.g., '10GB Data / 30 Days'" },
                    priceLocal: { type: Type.NUMBER, description: "Estimated price as a number in local currency." },
                    purchaseLocations: { type: Type.STRING, description: "Where to buy it, e.g., 'Airport kiosks, convenience stores'" },
                },
                required: ["provider", "planDetails", "priceLocal", "purchaseLocations"]
            },
            packingList: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        category: { type: Type.STRING, description: "e.g., 'Clothing', 'Toiletries', 'Electronics'" },
                        items: { type: Type.ARRAY, items: { type: Type.STRING } },
                    },
                    required: ["category", "items"]
                }
            },
            travelInsurance: {
                type: Type.OBJECT,
                properties: {
                    importance: { type: Type.STRING, description: "A brief on why travel insurance is important for this trip." },
                    coverageTypes: { type: Type.ARRAY, items: { type: Type.STRING }, description: "e.g., 'Medical emergencies', 'Trip cancellation'" },
                    comparisonLink: { type: Type.STRING, description: "A placeholder link to a comparison site." },
                },
                required: ["importance", "coverageTypes", "comparisonLink"]
            },
            visaInfo: {
                type: Type.OBJECT,
                properties: {
                    officeInfo: { type: Type.STRING, description: "Where to apply, e.g., 'Local embassy or consulate', or a URL." },
                    timeline: { type: Type.STRING, description: "Typical processing time." },
                    documents: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Commonly required documents." },
                },
                required: ["officeInfo", "timeline", "documents"]
            },
            offlineMapInstructions: {
                type: Type.OBJECT,
                properties: {
                    androidSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
                    iosSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ["androidSteps", "iosSteps"]
            }
        },
        required: ["tripTitle", "destination", "durationDays", "numberOfTravelers", "currencyLocal", "totalEstimatedCostLocal", "perPersonCosts", "days"]
    };
};

const buildPrompt = (data: TripInput) => {
    
    const optimizationInstructions = `
    **Route & Travel Optimization:** The user has provided multiple destinations and enabled route optimization. Your task is to act as an expert travel logistics coordinator:
    1.  **Reorder Destinations:** Analyze the list of destinations (${data.destinations.map(d => d.name).join(', ')}) and determine the most efficient travel sequence starting from the origin (${data.origin}). The goal is to create a logical route that minimizes travel time and cost.
    2.  **Suggest Best Transport:** For each leg of the journey between the reordered destinations, research and suggest the best mode of transport (e.g., budget flight, high-speed train, ferry, bus). Your suggestion should be based on a balance of cost, travel time, and convenience, aligning with the user's overall budget (${data.budget}) and travel style (${data.travelStyle}).
    3.  **Integrate Travel into Itinerary:** Clearly represent this inter-destination travel as an activity within the daily plan. For example, create an activity with type 'Travel' named "Flight from Tokyo to Osaka" or "High-Speed Train to Kyoto". This activity must include the estimated duration, cost in local currency, and a placeholder booking link.
    4.  **Update Costs:** The costs for this inter-destination travel must be included in the 'totalEstimatedCostLocal' and broken down in the 'perPersonCosts' under the 'Inter-destination Travel' category.
    `;
    
    return `
    You are an expert travel planner AI. Your task is to create a comprehensive, personalized, and engaging travel itinerary based on the user's preferences. The response MUST be a single, valid JSON object that strictly adheres to the provided schema.

    User's Trip Details:
    - Origin: ${data.origin}
    - Destination(s): ${data.destinations.map(d => `${d.name} for ${d.days} days`).join(', ')}
    - Total Duration: ${data.duration} days
    - Start Date: ${data.startDate}
    - Travelers: ${data.adults} adults, ${data.children} children
    - Budget: ${data.budget}
    - Travel Style: ${data.travelStyle}
    - Interests: ${data.interests.join(', ')}
    - Food Preferences: ${data.foodPreferences.join(', ')}
    ${data.constraints ? `- Constraints: ${data.constraints}` : ''}
    ${data.hotelStarRating && data.hotelStarRating !== 'any' ? `- Hotel Star Rating: ${data.hotelStarRating}-star` : ''}
    ${data.hotelAmenities && data.hotelAmenities.length > 0 ? `- Required Hotel Amenities: ${data.hotelAmenities.join(', ')}` : ''}
    - Preferred Currency for budgeting: ${data.currency}

    ${data.destinations.length > 1 && data.optimizeRoute ? optimizationInstructions : ''}

    Instructions:
    1.  **Itinerary Generation:**
        - Create a detailed, day-by-day itinerary that is logical, enjoyable, and aligns with all user preferences.
        - Each day should have a theme and a balanced schedule of activities.
        - Be creative and suggest specific, interesting places and activities, not just generic ideas. Include hidden gems if possible.
        - Provide practical details like addresses, booking links (placeholders), insider tips, and estimated costs for each activity in the DESTINATION'S LOCAL CURRENCY. All costs MUST be numeric values.
    2.  **Completeness:**
        - You MUST populate all fields in the JSON schema unless they are marked as optional. Ensure every part of the plan is covered, from activities to packing lists.
    3.  **Practical Information:**
        - Provide practical info on local SIM cards, airport transfers, cultural do's and don'ts, and customs. Ensure all associated costs (like for SIM cards or transfers) are numeric values.
    4.  **Bookings:**
        - Suggest 3 diverse flight options from the origin to the first destination. The flight details must be highly realistic, including specific airlines, flight numbers, departure and arrival airports with IATA codes (e.g., 'San Francisco (SFO)'), departure and arrival times (in ISO 8601 format, respecting the user's start date), plausible total durations, number of stops, and layover details.
        - Suggest 3 diverse accommodation options for the first destination that match the user's budget. Include a mix of types like hotels, apartments, or boutique stays from various providers like Booking.com, Airbnb, Vrbo, etc. Populate the 'provider' and 'type' fields accordingly. The suggestions must match the user's specified star rating and include their required amenities, if provided.
        - **Crucially, ensure all price estimates for flights and accommodations are in the destination's local currency, providing realistic, live-looking rates.**
        - Provide valid-looking but placeholder booking links (e.g., a Google Flights or Airbnb search URL).
    5.  **Destination Coordinates:**
        - Provide accurate latitude and longitude for the primary destination city. This is crucial for the weather feature. For each activity, also provide accurate latitude and longitude coordinates. This is critical for the map feature.
    6.  **User Reviews:** For each activity, provide helpful user reviews. Some of these should be written in the style of a TripAdvisor review.
    7.  **JSON Format:**
        - The entire output must be a single, valid JSON object. Do not include any text, markdown, or code block fences before or after the JSON.
    `;
};

export const generateItinerary = async (data: TripInput): Promise<ItineraryPlan> => {
    const prompt = buildPrompt(data);
    const schema = getResponseSchema();

    try {
        const response = await ai.models.generateContent({
            // FIX: Corrected model name from 'gem-2.5-flash' to 'gemini-2.5-flash'
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: schema,
            },
        });
        
        const jsonText = response.text.trim();
        const parsedResult = JSON.parse(jsonText);

        // Transform packing list to include 'checked' state
        if (parsedResult.packingList) {
            parsedResult.packingList = parsedResult.packingList.map((category: { items: string[]; }) => ({
                ...category,
                items: category.items.map((item: string) => ({ name: item, checked: false }))
            }));
        }

        // Add a unique ID to the itinerary for saving purposes
        parsedResult.id = uuidv4();

        return parsedResult as ItineraryPlan;
    } catch (error) {
        console.error("Error generating itinerary from Gemini:", error);
        throw new Error("Failed to generate itinerary. The AI's response was either invalid or couldn't be processed.");
    }
};