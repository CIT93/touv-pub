//--- Part 3: Implement the form-handler.js module ---

// form-handler.js
// This module handles getting input values from the form and clearing it.
// Simplified: Only focuses on Household Size input for now.

// References the main carbon footprint form.
const carbonFootprintForm = document.getElementById('carbonFootprintForm');

// Get reference to the hidden entryId input and the submit button (for text change)
const entryIdInput = carbonFootprintForm.querySelector('#entryId');
const submitButton = carbonFootprintForm.querySelector('#submitButton');

// References the household members input inside the form.
const householdMembersInput = carbonFootprintForm.querySelector('#householdMembers');

const annualNewItemsPurchasedInput = carbonFootprintForm.querySelector('#annualNewItemsPurchased');
const onlySecondhandInput = carbonFootprintForm.querySelector('#onlySecondhand');

// Home Size reference
const homeSquareFootageInput = carbonFootprintForm.querySelector('#homeSquareFootage');

// Apartment Checkbox reference
const isApartmentInput = carbonFootprintForm.querySelector('#isApartment');

// Food Choices (radio buttons - we need to query for all with the same 'name')
// this returns a node list, which is array "like"
// An Array is a list of items array[index]
const dietTypeRadios = carbonFootprintForm.querySelectorAll('input[name="dietType"]');
const foodPackagingRadios = carbonFootprintForm.querySelectorAll('input[name="foodPackaging"]');

// Adding Water Consumption
// dishwasherWashingMachineRuns hasDishwasher hasWashingMachine
const dishwasherWashingMachineRunsInput = carbonFootprintForm.querySelector('#dishwasherWashingMachineRuns');
const hasDishwasherInput = carbonFootprintForm.querySelector('#hasDishwasher');
const hasWashingMachineInput = carbonFootprintForm.querySelector('#hasWashingMachine');

// Waste Production Inputs Reference
const weeklyGarbageCansInput = carbonFootprintForm.querySelector('#weeklyGarbageCans');

// Recycling Inputs References
const doNotRecycleInput = carbonFootprintForm.querySelector('#doNotRecycle');
const recyclesGlassInput = carbonFootprintForm.querySelector('#recyclesGlass');
const recyclesPlasticInput = carbonFootprintForm.querySelector('#recyclesPlastic');
const recyclesPaperInput = carbonFootprintForm.querySelector('#recyclesPaper');
const recyclesAluminumInput = carbonFootprintForm.querySelector('#recyclesAluminum');
const recyclesSteelInput = carbonFootprintForm.querySelector('#recyclesSteel');
const recyclesCompostInput = carbonFootprintForm.querySelector('#recyclesCompost');

// Transportation Inputs References
const annualVehicleMilesInput = carbonFootprintForm.querySelector('#annualVehicleMiles');
const annualPublicTransitMilesInput = carbonFootprintForm.querySelector('#annualPublicTransitMiles');
const flightTravelRadios = carbonFootprintForm.querySelectorAll('input[name="flightTravel"]');

// @param {NodeList} radioButtons - A NodeList (like an array) of radio button elements.
// @returns {string} The 'value' attribute of the selected radio button.
const getSelectedRadioValue = function (radioButtons) {
    // Loop over the node list to find the radio button checked (clicked)
    // for...of to loop over node list (array like)
    // let selectDietType = null;
    for (const radio of radioButtons) {
        // Code to be executed for each value
        if (radio.checked === true) {
            // console.log(`${radio.value} has the attribute of ${radio.value} `);
            return radio.value;
        }
    }
};

// Helper function to set the selected radio button within a group based on a given value.
// @param {NodeList} radioButtons - A NodeList of radio button elements (e.g., dietTypeRadios).
// @param {string} valueToSet - The value of the radio button that should be checked.
const setSelectedRadio = function(radioButtons, valueToSet) {
    for (const radio of radioButtons) {
        if (radio.value === valueToSet) {
            radio.checked = true;
            break;
        }
    }
};

// Populates the form fields with data from a given entry for editing.
// This function is used when a user clicks 'Edit' on a table row.
// @param {Object} entry - The carbon footprint entry object to load into the form.
// fix issues and UI
// Fix populateFormForEdit
export const populateFormForEdit = function(entry) {
    // Store the unique ID in the hidden input
    entryIdInput.value = entry.id;
    householdMembersInput.value = entry.householdMembers;
    homeSquareFootageInput.value = entry.homeSquareFootage;
    isApartmentInput.checked = entry.isApartment;
    setSelectedRadio(dietTypeRadios, entry.dietType);
    setSelectedRadio(foodPackagingRadios, entry.foodPackaging);
    dishwasherWashingMachineRunsInput.value = entry.dishwasherWashingMachineRuns;
    hasDishwasherInput.checked = entry.hasDishwasher;
    hasWashingMachineInput.checked = entry.hasWashingMachine;
    annualNewItemsPurchasedInput.value = entry.annualNewItemsPurchased;
    onlySecondhandInput.checked = entry.onlySecondhand;
    weeklyGarbageCansInput.value = entry.weeklyGarbageCans;
    doNotRecycleInput.checked = entry.doNotRecycle;
    recyclesGlassInput.checked = entry.recyclesGlass;
    recyclesPlasticInput.checked = entry.recyclesPlastic;
    recyclesPaperInput.checked = entry.recyclesPaper;
    recyclesAluminumInput.checked = entry.recyclesAluminum;
    recyclesSteelInput.checked = entry.recyclesSteel;
    recyclesCompostInput.checked = entry.recyclesCompost;
    annualVehicleMilesInput.value = entry.annualVehicleMiles;
    annualPublicTransitMilesInput.value = entry.annualPublicTransitMiles;
    setSelectedRadio(flightTravelRadios, entry.flightTravel);
    // Change the submit button text to indicate we are in 'Update' mode.
    submitButton.textContent = 'Update Entry';
    console.log(`Form populated for editing entry id: ${entry.id}`);
};

//--- Part 1: Code clearForm and getFormInput

// Update getForm Inputs
// Collects all relevant input values from the form for Household Size, Home Size, and Food Choices.
// In this phase, we only focus on this one input.
// @returns {Object} An object containing all the collected input values.
// Update the clearForm
// Fix getFormInputs
export const getFormInputs = function () {
    // console.log('Get Form Inputs');
    return{
        id:entryIdInput.value || null,
        householdMembers: parseInt(householdMembersInput.value) || 1,
        homeSquareFootage: parseInt(homeSquareFootageInput.value) || 0,
        isApartment: isApartmentInput.checked,
        dietType: getSelectedRadioValue(dietTypeRadios),
        foodPackaging: getSelectedRadioValue(foodPackagingRadios),
        dishwasherWashingMachineRuns: parseInt(dishwasherWashingMachineRunsInput.value) || 0,
        hasDishwasher: hasDishwasherInput.checked,
        hasWashingMachine: hasWashingMachineInput.checked,
        annualNewItemsPurchased: parseInt(annualNewItemsPurchasedInput.value) || 0,
        onlySecondhand: onlySecondhandInput.checked,
        weeklyGarbageCans: parseFloat(weeklyGarbageCansInput.value) || 0,
        doNotRecycle: doNotRecycleInput.checked,
        recyclesGlass: recyclesGlassInput.checked,
        recyclesPlastic: recyclesPlasticInput.checked,
        recyclesPaper: recyclesPaperInput.checked,
        recyclesAluminum: recyclesAluminumInput.checked,
        recyclesSteel: recyclesSteelInput.checked,
        recyclesCompost: recyclesCompostInput.checked,
        annualVehicleMiles: parseInt(annualVehicleMilesInput.value) || 0,
        annualPublicTransitMiles: parseInt(annualPublicTransitMilesInput.value) || 0,
        flightTravel: getSelectedRadioValue(flightTravelRadios)
    };
    
};

// Clears all input fields in the form and resets default selections.
// In this phase, we only focus on this one input.
// Fix clearForm
export const clearFormInputs = function () {
    carbonFootprintForm.reset();
    householdMembersInput.value = 1;
    homeSquareFootageInput.value = 0;
    setSelectedRadio(dietTypeRadios, dietTypeRadios[0].value);
    setSelectedRadio(foodPackagingRadios, foodPackagingRadios[0].value);
    dishwasherWashingMachineRunsInput.value = 0;
    hasDishwasherInput.checked = false;
    hasWashingMachineInput.checked = false;
    annualNewItemsPurchasedInput.value = 0;
    onlySecondhandInput.checked = false;
    weeklyGarbageCansInput.value = 0;
    annualVehicleMilesInput.value = 0;
    annualPublicTransitMilesInput.value = 0;
    setSelectedRadio(flightTravelRadios, 'short');
    submitButton.textContent = 'Calculate Footprint';
    entryIdInput.value = '';
    console.log('Clear Form');
};