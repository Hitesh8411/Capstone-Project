import communityService from "../services/communityService.js";

const createCommunity = async (req, res) => {
  try {
    const { name, description, host, category } = req.body;
    await communityService.createCommunity({
      name,
      description,
      host,
      category,
    });
    res.json({
      data: {
        message: "community created successfully",
      },
      error: null,
    });
  } catch (err) {
    console.log(err);
    res.json({
      error: {
        message: "failed to create community",
        info: err.message,
      },
      data: null,
    });
  }
};

const getAllCommunities = async (req, res) => {
  try {
    const communities = communityService.getAllCommunities();
    res.json({
      data: {
        message: "successfully fetched all communities",
        communities,
      },
      error: null,
    });
  } catch (err) {
    console.log(err);
    res.json({
      error: {
        message: "failed to get all communities",
        info: err.message,
      },
      data: null,
    });
  }
};

//specific community
const getSpecificCommuinity= async (req, res) => {  
  try {
    const { id } = req.params;
    const community = await communityService.getCommunityById(id);
    res.json({
      data: {
        message: "successfully fetched community",
        community,
      },
      error: null,
    });
  } catch (err) {
    console.log(err);
    res.json({
      error: {
        message: "failed to get community",
        info: err.message,
      },
      data: null,
    });
  }
};

const getCommunitiesWithMembers =async (req, res) => {
  try{
    const communities = await communityService.getCommunitiesWithMembers();
    res.json({
      data:{
        message:"successfully fetched communities with members",
        communities,
      }
    })

  }
  catch(err){
    console.log(err);
    res.json({
      error:{
        message:"failed to get communities with members",
        info:err.message,
      },
      data:null,
    })
  }
}

export default {
  createCommunity,
  getAllCommunities,
  getSpecificCommuinity,
  getCommunitiesWithMembers,
};
