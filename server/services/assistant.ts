
export const getRecommendation = async (input: any) => {
  if (input.crowdLevel > 80) {
    return { message: "Use Gate B, less crowded." };
  }
  return { message: "Proceed via Gate A." };
};
