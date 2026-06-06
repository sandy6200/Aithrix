export const getCurrentUser = async (req, res) => {
  console.log("getCurrentUser controller reached");

  res.status(200).json({
    success: true,
    user: req.user,
  });
};