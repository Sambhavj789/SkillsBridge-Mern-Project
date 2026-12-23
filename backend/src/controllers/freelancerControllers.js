import freelancerModel from "../models/Freelancer.js";
import userModel from "../models/User.js";
import proposalModel from "../models/Proposals.js";
import refreshToken from "../utils/refreshToken.js";

async function activeFreelancer(req, res) {
  const { bio, skills, hourlyRate, experience, projects, location, expertise } =
    req.body;
  const { userId } = req.user;
  const profilePicFile = req.files?.profilePic?.[0];
  const resumeFile = req.files?.resume?.[0];

  let parsedSkills = [];
  let parsedProjects = [];
  try {
    parsedSkills = skills ? JSON.parse(skills) : [];
  } catch {
    parsedSkills = [];
  }
  try {
    parsedProjects = projects ? JSON.parse(projects) : [];
  } catch {
    parsedProjects = [];
  }

  const newFreelancer = new freelancerModel({
    user: userId,
    bio,
    skills: parsedSkills,
    hourlyRate,
    experience,
    projects: parsedProjects,
    profilePic: profilePicFile?.filename,
    resume: resumeFile?.filename,
    location,
    expertise,
  });

  const newFreelancerData = await newFreelancer.save();

  const newUserData = await userModel.findByIdAndUpdate(
    userId,
    { role: "freelancer" },
    { returnDocument: "after" },
  );

  const jwtPayload = {
    name: newUserData.name,
    email: newUserData.email,
    userId: newUserData._id,
    role: newUserData.role,
  };
  refreshToken(jwtPayload, res);

  return res.send({
    success: true,
    message: "Freelancer Account Created Successfully",
    data: newFreelancerData,
  });
}

async function getFreelancerProfile(req, res) {
  const freelancerId = req.params.id;
  const freelancerData = await freelancerModel
    .findById(freelancerId)
    .populate("user");
  return res.send({ success: true, message: "Success", data: freelancerData });
}

async function getAllFreelancers(req, res) {
  const allFreelancers = await freelancerModel.find().populate("user");
  return res.send({ success: true, message: "Success", data: allFreelancers });
}

async function getMyApplication(req, res) {
  const freelancerId = req.user.freelancer._id;
  const allApplications = await proposalModel
    .find({ freelancer: freelancerId })
    .populate({
      path: "project",
      populate: { path: "client" },
    });

  return res.send({ success: true, message: "Success", data: allApplications });
}

export {
  activeFreelancer,
  getFreelancerProfile,
  getAllFreelancers,
  getMyApplication,
};
