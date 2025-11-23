const {
  createHackService,
  getHacksByTypeService,
  getHackBySlugService,
  likeHackService,
  dislikeHackService,
  updateHackService,
  deleteHackService,
} = require("../services/hackService");

exports.createHackController = async (req, res) => {
  try {
    const result = await createHackService(req.user, req.body);
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(400).json(err);
  }
};

exports.getHacksByTypeController = async (req, res) => {
  try {
    const result = await getHacksByTypeService(req.params.type, req.query);
    res.status(200).json(result);
  } catch {
    res.status(500).send();
  }
};

exports.getHackBySlugController = async (req, res) => {
  try {
    const result = await getHackBySlugService(req.params.slug);
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.likeHackController = async (req, res) => {
  try {
    const result = await likeHackService(req.user._id, req.params.slug);
    res.json(result);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.dislikeHackController = async (req, res) => {
  try {
    const result = await dislikeHackService(req.user._id, req.params.slug);
    res.json(result);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.updateHackController = async (req, res) => {
  try {
    const result = await updateHackService(req.user, req.params.slug, req.body);
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(400).json(err);
  }
};

exports.deleteHackController = async (req, res) => {
  try {
    const result = await deleteHackService(req.user, req.params.slug);
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json(err);
  }
};
