// Calculate the carbon footprint points using our calculator module.
// @param {number} householdMembers - Number of people in the household.
const calculateHouseholdPoints = function (householdMembers) {
    console.log(householdMembers);
    // if(householdMembers === 1) {
    //    return 14;
    // } else if(householdMembers === 2) {
    //     return 12;
    // }
    // omits block delimiters for single statements
    if (householdMembers === 1) return 14;
    else if (householdMembers === 2) return 12;
    else if (householdMembers === 3) return 10;
    else if (householdMembers === 4) return 8;
    else if (householdMembers === 5) return 6;
    else if (householdMembers >= 6) return 4; // 6+ people total
    return 0; // Default or invalid input
};

// --- Part 3: Code Food Packaging and Total Points ---

// Calculates points for Home Size based on WikiHow Method 1
// @param {number} homeSquareFootage - Square footage of the home.
// @param {boolean} isApartment - True if dwelling is an apartment.
// @returns {number} Points for home size.

const calculateFoodPackagingPoints = function (foodPackaging) {
    switch (foodPackaging) {
        case 'prepackaged': return 12;
        case 'balanced': return 6;
        case 'fresh': return 2;
        default: return 0;
    }
};

// Helper function for Water Consumption
// Calculates points for Water Consumption based on WikiHow Method 1.
// @param {number} dishwasherWashingMachineRuns - Total runs per week.
// @param {boolean} hasDishwasher - True if user has a dishwasher.
// @param {boolean} hasWashingMachine - True if user has a washing machine.
// @returns {number} Points for water consumption.

const calculateWaterConsumptionPoints = function (dishwasherWashingMachineRuns, hasDishwasher, hasWashingMachine) {
    let runPoints = 0;
    if(dishwasherWashingMachineRuns > 9) {
        runPoints = 3;
    } else if (dishwasherWashingMachineRuns >= 4) {
        runPoints = 2;
    } else if (dishwasherWashingMachineRuns >= 1) {
        runPoints = 1;
    }
    // "If you have a dishwasher and a washing machine, then perform the calculation twice."
    // If neither, and runs > 0, still calculate once for general water use
    if (hasDishwasher && hasWashingMachine) {
        return runPoints * 2;
    } else if (hasDishwasher || hasWashingMachine) {
        return runPoints;
    } else {
        return runPoints;
    }
    
};
    

const calculateHomeSizePoints = function (homeSquareFootage, isApartment) {
    if (isApartment) return 2;
    else if (homeSquareFootage > 2000) return 10;
    else if (homeSquareFootage >= 1000) return 7;
    else if (homeSquareFootage > 0) return 4;
    return 0; // Default or invalid input
};

// @param {string} dietType - Type of diet ('meatHeavy', 'average', 'vegetarian', 'vegan')
// @returns {number} Points for diet type.
const calculateDietPoints = function (dietType) {
    switch (dietType) {
        case 'meatHeavy': return 10;
        case 'average': return 8;
        case 'vegetarian': return 4;
        case 'vegan': return 2;
        default: return 0; // Default or invalid input
    }
};

// Helper function for Household Purchases
// Calculates points for Household Purchases based on WikiHow Method 1.
// @param {number} annualNewItemsPurchased - Number of new items purchased annually.
// @param {boolean} onlySecondhand - True if user purchases almost nothing or only secondhand.
// @returns {number} Points for household purchases.

const calculateHouseholdPurchases = function (annualNewItemsPurchased, onlySecondhand) {
    if (onlySecondhand) { // Almost nothing or only secondhand items
        return 2;
    } else {
        if (annualNewItemsPurchased > 7) {
            return 10;
        } else if (annualNewItemsPurchased > 5) {
            return 8;
        } else if (annualNewItemsPurchased > 3) {
            return 6;
        } else if (annualNewItemsPurchased > 0) {
            return 4;
        } else if (annualNewItemsPurchased === 0) {
            return 2;
        }
    }
};

// Helper function for Waste Production
// Calculates points for Waste Production based on WikiHow Method 1.
// @param {number} weeklyGarbageCans - Number of garbage cans filled per week
// @param {boolean} onlySecondhand - True if user purchases almost nothing or only secondhand.
// @returns {number} Points for waste production.
const calculateWasteProductionPoints = function (weeklyGarbageCans, onlySecondhand) {
    if(weeklyGarbageCans >= 4) return 50;
    else if(weeklyGarbageCans >= 3) return 40;
    else if(weeklyGarbageCans >= 2) return 30;
    else if(weeklyGarbageCans >= 1) return 20;
    else if(weeklyGarbageCans > 0) return 5;
    return 5;
};

// Helper function for Recycling
// Calculates points for Recycling Habits based on WikiHow Method 1.
// @param {boolean} doNotRecycle - True if user does not recycle at all.
// @param {boolean} recyclesGlass - True if user recycles glass.
// @param {boolean} recyclesPlastic - True if user recycles plastic.
// @param {boolean} recyclesPaper - True if user recycles paper.
// @param {boolean} recyclesAluminum - True if user recycles aluminum.
// @param {boolean} recyclesSteel - True if user recycles steel.
// @param {boolean} recyclesCompost - True if user composts food waste.
// @returns {number} Points for recycling habits.
const calculateRecyclingPoints = function (doNotRecycle, recyclesGlass, recyclesPlastic, recyclesPaper, recyclesAluminum, recyclesSteel, recyclesCompost) {
    if(doNotRecycle) return 24;
    else {
        let points = 24;
        if(recyclesGlass) points -= 4;
        if(recyclesPlastic) points -= 4;
        if(recyclesPaper) points -= 4;
        if(recyclesAluminum) points -= 4;
        if(recyclesSteel) points -= 4;
        if(recyclesCompost) points -= 4;
        return points;
    }
};

// Calculates points for Personal Vehicle Usage based on WikiHow Method 1.
// @param {number} annualVehicleMiles - Annual miles driven in personal vehicle.
// @returns {number} Points for personal vehicle usage.
const calculateVehiclePoints = function (annualVehicleMiles, annualPublicTransitMiles, flightTravel) {
    if(annualVehicleMiles > 15000) return 12;
    else if(annualVehicleMiles >= 10000) return 10;
    else if(annualVehicleMiles >= 1000) return 6;
    else if(annualVehicleMiles > 0) return 4;
    return 0;
};

// Calculates points for Public Transportation Usage based on WikiHow Method 1.
// @param {number} annualPublicTransitMiles - Annual miles traveled via public transit.
// @returns {number} Points for public transportation usage.
const calculatePublicTransitPoints = function (annualPublicTransitMiles) {
    if(annualPublicTransitMiles > 20000) return 12;
    else if(annualPublicTransitMiles >= 15000) return 10;
    else if(annualPublicTransitMiles >= 10000) return 10;
    else if(annualPublicTransitMiles > 0) return 2;
    return 0;
};

// Calculates points for Flight Travel based on WikiHow Method 1.
// @param {string} flightTravel - Flight travel type ('short', 'further', 'continent').
// @returns {number} Points for flight travel.
const calculateFlightTravelPoints = function(flightTravel) {
    switch (flightTravel) {
        case 'short': return 2;
        case 'further': return 6;
        case 'continent': return 20;
        default: return 0;
    }
};

// This module contains the core logic for calculating carbon footprint points.
// Calculate points for each category using our dedicated helper functions
// This function orchestrates calls to the smaller, specialized calculation functions.
// It exports 'calculateFootprint' so other modules (like app.js) can use it.
// Return the breakdown of points for each category, and the total (for now we will just setup a key and return it's value)
// @param {Object} data - An object containing input values for the categories:
// householdMembers (number)
// homeSquareFootage (number)
// isApartment (boolean)
// dietType (string)
// foodPackaging (string)

// Fix calculateFootprint
export const calculateFootprint = function (data) {
    console.log('inside calculateFootprint function in the calculator.js');
    const householdPoints = calculateHouseholdPoints(data.householdMembers);
    const homeSizePoints = calculateHomeSizePoints(data.homeSquareFootage, data.isApartment);
    const dietTypePoints = calculateDietPoints(data.dietType);
    const foodPackagingPoints = calculateFoodPackagingPoints(data.foodPackaging);
    // Sum up all category points for the total footprint
    const waterConsumptionPoints = calculateWaterConsumptionPoints(data.dishwasherWashingMachineRuns, data.hasDishwasher, data.hasWashingMachine);
    const householdPurchasesPoints = calculateHouseholdPurchases(data.annualNewItemsPurchased, data.onlySecondhand);
    const wasteProductionPoints = calculateWasteProductionPoints(data.weeklyGarbageCans, data.onlySecondhand);
    const recyclingPoints = calculateRecyclingPoints(data.doNotRecycle, data.recyclesGlass, data.recyclesPlastic, data.recyclesPaper, data.recyclesAluminum, data.recyclesSteel, data.recyclesCompost);
    const totalFootprint = 
    householdPoints + 
    homeSizePoints + 
    dietTypePoints + 
    foodPackagingPoints + 
    waterConsumptionPoints + 
    householdPurchasesPoints + 
    wasteProductionPoints +
    recyclingPoints;
    const vehiclePoints = calculateVehiclePoints(data.annualVehicleMiles, data.annualPublicTransitMiles, data.flightTravel);
    const publicTransitPoints = calculatePublicTransitPoints(data.annualPublicTransitMiles);
    const flightPoints = calculateFlightTravelPoints(data.flightTravel);

    // Refactor householdPoint for key in the object literal

    return {
        totalFootprint: totalFootprint,
        householdFootprint: householdPoints,
        homeSizeFootprint: homeSizePoints,
        dietTypeFootprint: dietTypePoints,
        waterConsumptionFootprint: waterConsumptionPoints,
        householdPurchasesFootprint: householdPurchasesPoints,
        foodPackagingFootprint: foodPackagingPoints,
        wasteProductionFootprint: wasteProductionPoints,
        recyclingFootprint: recyclingPoints,
        vehiclePoints: vehiclePoints,
        publicTransitFootprint: publicTransitPoints,
        flightTravelFootprint: flightPoints
    };
};