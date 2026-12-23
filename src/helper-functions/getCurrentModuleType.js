export const getCurrentModuleType = () => {
  if (typeof window !== "undefined") {
    try {
      return JSON.parse(window.localStorage.getItem("module"))?.module_type;
    } catch {
      return undefined;
    }
  }
};

export const getCurrentModuleId = () => {
  if (typeof window !== "undefined") {
    try {
      return JSON.parse(window.localStorage.getItem("module"))?.id;
    } catch {
      return undefined;
    }
  }
};
