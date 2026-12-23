export const ModuleTypes = {
  GROCERY: "grocery",
  PHARMACY: "pharmacy",
  ECOMMERCE: "ecommerce",
  FOOD: "food",
  PARCEL: "parcel",
  RENTAL: "rental",
  RIDE: "ride-share",
  SERVICE: "service",
};

export const INTEREST_SELECTION_MODULE_TYPES = [
  ModuleTypes.GROCERY,
  ModuleTypes.PHARMACY,
  ModuleTypes.ECOMMERCE,
  ModuleTypes.FOOD,
];

export const isInterestSelectionModule = (moduleType) =>
  INTEREST_SELECTION_MODULE_TYPES.includes(moduleType);
