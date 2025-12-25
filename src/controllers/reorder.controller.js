import { getReorderRecommendations } from "../services/reorderEngine.js";

export const getReorders = async (req, res) => {
  try {
    const data = await getReorderRecommendations(req.userId);
    res.json(data);
  } catch {
    res.status(500).json({ message: "Failed to compute recommendations" });
  }
};
