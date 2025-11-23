const {
  registerService,
  oauthService,
  profileService,
  updateUserService,
  logoutService,
  deleteUserService,
} = require("../services/userServices");

exports.registerController = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const result = await registerService(username, email, password);
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(400).json(err);
  }
};

exports.oauthController = async (req, res) => {
  try {
    const result = await oauthService(req.body);
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(400).json(err);
  }
};

exports.profileController = async (req, res) => {
  const result = await profileService(req.user);
  res.status(200).json(result);
};

exports.updateUserController = async (req, res) => {
  try {
    const result = await updateUserService(req.user, req.body);
    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.logoutController = async (req, res) => {
  try {
    await logoutService(req.user, req.token);
    res.status(200).send();
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};

exports.deleteUserController = async (req, res) => {
  try {
    await deleteUserService(req.user);
    res.status(200).send();
  } catch (err) {
    res.status(400).send();
  }
};
