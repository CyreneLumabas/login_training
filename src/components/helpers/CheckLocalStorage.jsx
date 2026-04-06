export const checkLocalStorage = () => {
  let awhaitoken = null;
  try {
    awhaitoken = JSON.parse(localStorage.getItem("awhaitoken"));
  } catch (error) {
    awhaitoken = null;
  }

  return awhaitoken;
};
