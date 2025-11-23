const User = require("../models/user");
const parseMongooseError = require("../utils/parseMongooseError");
const { OAuth2Client } = require("google-auth-library");
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

exports.registerService = async (username, email, password) => {
  if (!username || !email || !password) {
    return {
      status: 400,
      data: {
        type: "validation",
        messages: ["Username, email, and password are required"],
      },
    };
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return {
      status: 409,
      data: {
        type: "duplicate",
        messages: [{ field: "email", message: "Email already in use" }],
      },
    };
  }

  const user = new User({ username, email, password });
  const token = await user.generateAuth();
  await user.save();

  return {
    status: 201,
    data: { user, token },
  };
};

exports.oauthService = async ({ email, password, googleId }) => {
  let user;

  if (googleId) {
    const ticket = await client.verifyIdToken({
      idToken: googleId,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const emailFromGoogle = payload.email;
    const usernameFromGoogle = payload.name;

    user = await User.userLogin(emailFromGoogle, googleId, usernameFromGoogle);
  } else {
    user = await User.userLogin(email, null, null, password);
  }

  const token = await user.generateAuth();

  return {
    status: 201,
    data: { user, token },
  };
};

exports.profileService = async (user) => {
  await user.populate("postedHacks");
  return { user, postedHacks: user.postedHacks };
};

exports.updateUserService = async (user, body) => {
  const inputFields = ["username", "email", "password"];
  const updateFields = Object.keys(body);
  const validFields = updateFields.every((field) =>
    inputFields.includes(field)
  );

  if (!validFields) {
    throw new Error("invalid fields");
  }

  updateFields.forEach((field) => {
    user[field] = body[field];
  });

  await user.save();
  return user;
};

exports.logoutService = async (user, token) => {
  let tokens = [...user.tokens];
  let index = tokens.findIndex((t) => t.token === token);

  tokens.splice(index, 1);
  user.tokens = tokens;
  await user.save();
};

exports.deleteUserService = async (user) => {
  await user.deleteOne();
};
