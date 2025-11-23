const Hack = require("../models/hack");
const User = require("../models/user");

exports.createHackService = async (user, body) => {
  const hack = new Hack({
    ...body,
    userId: user.id,
    username: user.username,
    email: user.email,
  });

  await hack.save();
  await User.findByIdAndUpdate(user.id, { $inc: { ecoPoints: 10 } });

  return {
    status: 201,
    data: { message: "Hack posted", hack },
  };
};

exports.getHacksByTypeService = async (type, query) => {
  const isTrending = type === "trending";
  // const page = parseInt(query.pageno) || 1;
  // const limit = parseInt(query.limit) || 4;
  // const all = query.all === "true";
  // const skip = (page - 1) * limit;

  // let hacks;
  // let total;

  // if (all) {
  //   hacks = await Hack.find({ trending: isTrending });
  //   total = hacks.length;
  // } else {
  //   total = await Hack.countDocuments({ trending: isTrending });
  // }
  const hacks = await Hack.find({ trending: isTrending });
  // .skip(skip)
  // .limit(limit);

  return {
    hacks,
    // total,
    // page: all ? 1 : page,
    // totalPage: all ? 1 : Math.ceil(total / limit),
  };
};

exports.getHackBySlugService = async (slug) => {
  const hack = await Hack.findOne({ slug });
  if (!hack) return { status: 404, data: { message: "Hack not found" } };

  return { status: 200, data: hack };
};

exports.likeHackService = async (userId, slug) => {
  const hack = await Hack.findOne({ slug });
  if (!hack) throw { message: "Hack not found" };

  const alreadyLiked = hack.likedBy.includes(userId);

  if (alreadyLiked) {
    hack.likes--;
    hack.likedBy.pull(userId);
  } else {
    hack.likes++;
    hack.likedBy.push(userId);

    if (hack.dislikedBy.includes(userId)) {
      hack.dislikes--;
      hack.dislikedBy.pull(userId);
    }
  }

  await hack.save();

  return {
    likes: hack.likes,
    dislikes: hack.dislikes,
    likedBy: hack.likedBy,
    dislikedBy: hack.dislikedBy,
  };
};

exports.dislikeHackService = async (userId, slug) => {
  const hack = await Hack.findOne({ slug });
  if (!hack) throw { message: "Hack not found" };

  const alreadyDisliked = hack.dislikedBy.includes(userId);

  if (alreadyDisliked) {
    hack.dislikes--;
    hack.dislikedBy.pull(userId);
  } else {
    hack.dislikes++;
    hack.dislikedBy.push(userId);

    if (hack.likedBy.includes(userId)) {
      hack.likes--;
      hack.likedBy.pull(userId);
    }
  }

  await hack.save();

  return {
    likes: hack.likes,
    dislikes: hack.dislikes,
    likedBy: hack.likedBy,
    dislikedBy: hack.dislikedBy,
  };
};

exports.updateHackService = async (user, slug, body) => {
  const hack = await Hack.findOne({ slug });
  if (!hack) return { status: 404, data: { message: "Hack not found" } };

  if (hack.userId.toString() !== user._id.toString()) {
    return { status: 403, data: { message: "Not authorized" } };
  }

  const allowed = ["title", "image", "description", "steps", "tutorialLink"];
  const fields = Object.keys(body);

  if (!fields.every((f) => allowed.includes(f))) {
    return { status: 400, data: { message: "Invalid fields" } };
  }

  fields.forEach((f) => (hack[f] = body[f]));

  await hack.save();

  return { status: 200, data: { message: "Hack updated", hack } };
};

exports.deleteHackService = async (user, slug) => {
  const hack = await Hack.findOneAndDelete({ slug, userId: user.id });

  if (!hack) {
    return { status: 404, data: { message: "Hack not found" } };
  }

  return { status: 200, data: { message: "Hack deleted" } };
};
