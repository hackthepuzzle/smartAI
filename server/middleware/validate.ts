
export const validateInput = (req: any, res: any, next: any) => {
  const { location, crowdLevel } = req.body;
  if (!location || typeof crowdLevel !== "number") {
    return res.status(400).json({ error: "Invalid input" });
  }
  next();
};
