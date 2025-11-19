import { IAPIResponse } from "../interface/api.interface";
import { IPostPayload, ITags } from "../interface/post.interface";
import { BadRequestException, DatabaseException } from "../exceptions";
import StatusCode from "http-status-codes";
import getLanguageInstances from "../helpers/language.helper";
import getMongoCrud from "../database/mongodb/operations/base";
import userModel from "../database/mongodb/entities/user.model";
import {
  excludeObjectKey,
  getObjectValue,
  strictCompareString,
} from "../uitls/common.utils";
import { BodyPayload, PostImageIndex, PostIndex } from "../constant/post.constant";
import postModel from "../database/mongodb/entities/post.model";
import { mapModelResponse } from "../mapper/model.mapper";
import {
  allPostMapper,
  commentMapper,
  likeAndDislikeMapper,
} from "../mapper/api.mapper";
import {
  generateAllPostKey,
  generateAllPostKeyElastic,
  generateUserPostKey,
  isRedisKeyExists,
} from "../database/redis/keys/client.key";
import getRedisInstance from "../database/redis/client";
import Redis from "ioredis";
import getRedisBase from "../database/redis/operations/baseCommand";
import devLogger from "../libs/logger.libs";
import { UpdateWriteOpResult } from "mongoose";
import { ICommentPayload } from "../interface/comment.interface";
import getSentimentAnalyze from "../helpers/sentiment.helper";
import Sentiment from "sentiment";
import commentModel from "../database/mongodb/entities/comment.model";
import { ILikeDislike } from "../interface/likeAndDisklike.interface";
import { mappedStatus } from "../uitls/likeDislike.utils";
import { DISLIKE, LIKE } from "../constant/likeDislike.constant";
import { returnid, returnId, savetoElastic, searchfromElastic } from "../elasticSearch/elastic.repository";
import { Client } from "@elastic/elasticsearch";
import { elasticClient} from "../elasticSearch/connect";
import { constants } from "buffer";
import path from "path";
import fs from "fs"
import promisehelperinstance from "../uitls/promise.utils";
import createIndex from "../elasticSearch/create_index";
import { STATUS_CODES } from "http";


async function uploadPostService(
  userId: string,
  payload: Partial<IPostPayload | any>
): Promise<IAPIResponse> {
  let postPayload = {} as any;

  const elasticclient = await elasticClient();
  const mongoCrudInstance = getMongoCrud();
  const languageInstances = getLanguageInstances();
  const selectQuery = await mongoCrudInstance.getSelect();
  const createQuery = await mongoCrudInstance.getCreate();
  const updateQuery= await mongoCrudInstance.getUpdate()

  const userDocument = await selectQuery.findQuery("_id", userId, userModel);

  if (!userDocument) {
    throw new DatabaseException(
      StatusCode.BAD_REQUEST,
      `The User Does not Exists on the Database`
    );
  }

  const isTagsExists =
    Array.isArray(payload["tags"]) && payload["tags"].length > 0;

  if (isTagsExists) {
    const tags = payload["tags"];

    const normalizedTags = tags?.map((item: ITags) => {
      return {
        tagsName: item.tagsName?.trim().toLowerCase(),
        userId: userId,
      };
    });

    const isTagInPayload = "tags" in postPayload;

    if (!isTagInPayload) {
      postPayload["tags"] = normalizedTags;
    }
  }

  const { code } = payload;

  const generateIdentifiedLanguage =
    await languageInstances.identifyProgrammingLanguage(
      getObjectValue(code, "sample")
    );

  for (const item of BodyPayload) {
    if (!Object.keys(postPayload).includes(item)) {
      postPayload[item] = payload[item];
    }
  }

  
  Object.assign(postPayload, {
    code: {
      sample: code["sample"],
      language: mapModelResponse(generateIdentifiedLanguage as string),
    },
    postedBy: userId,
  });
  
  const saveResult = await createQuery.createOperation(postPayload, postModel);
  const mongoid= saveResult._id

  const { name, title, body } = payload;
  const payloadtoElastic = Object.freeze({
    name: name,
    title: title,
    body: body,
    mongo_id:mongoid,
    tags: "tags" in payload ? payload["tags"] : [],
    code: code,
  });
  const postindex= PostIndex
  const indexCreate= await createIndex(elasticclient,postindex)

  const sendtoElastic = await savetoElastic(
    payloadtoElastic,
    elasticclient as unknown as Client,
    postindex
  );
  devLogger.info((`${JSON.stringify(sendtoElastic)}`))
  const elasticId= sendtoElastic._id
 
  const payloadwithElasticID={
    elastic_id:elasticId
  }
  const elasticResult= await searchfromElastic(elasticId,elasticclient)
  devLogger.info(`${JSON.stringify(elasticResult)}`)
  const updatemongoTable= await updateQuery.updateOperationusingFindone("_id",mongoid,payloadwithElasticID, postModel)
  devLogger.info(`${JSON.stringify(updatemongoTable)}`)
  return {
    data: excludeObjectKey(postPayload, ["postedBy", "status"]),
    message: "The Post Has Successfully Uploaded the Post",
  };
}

async function getAllPostService(userId: string): Promise<IAPIResponse> {
  const mongoCrudInstances = getMongoCrud();
  const redisCrudInstances = getRedisBase();
  const redisInstance = getRedisInstance();

  const redisClient = await redisInstance.getRedisClient();
  const selectQuery = await mongoCrudInstances.getSelect();
  const getSetCommand = await redisCrudInstances.getSet();

  const client = await elasticClient() 

  
  const redisKey = await generateAllPostKey(userId);
  const elasticrediKey = await generateAllPostKeyElastic(userId);

  const redisKeyStatus = await isRedisKeyExists(
    redisClient as Redis,
    redisKey as string
  );

  const elasticRedisKeystatus= await isRedisKeyExists(
    redisClient as Redis,
    elasticrediKey as string
  )

  if (redisKeyStatus && elasticRedisKeystatus) {
    devLogger.info(`Redis Cache Hit....`);

    const redisResponse = await getSetCommand.getCommand(
      redisClient as Redis,
      redisKey as string
    );
    const elasticredisResponse = await getSetCommand.getCommand(
      redisClient as Redis,
      elasticrediKey as string
    );

    const elasticPayload={
    redisResult:JSON.parse(redisResponse as any),
    elasticredisResult: JSON.parse(elasticredisResponse as any)
  }

    return {
      data: elasticPayload,
      message: "The Response Fetches From the Redis ",
    };
  }
  



  devLogger.info(`Redis Cache Miss`);

  const allDatabaseResult = await selectQuery.findAll(postModel, "postedBy");

  const mappedResult = allPostMapper(allDatabaseResult);

  const elasticresult= await returnId(client);

  const saveResponseElastic = await getSetCommand.setCommand(
    redisClient as Redis,
    elasticrediKey,
    JSON.stringify(elasticresult)
  );


  const saveResponse = await getSetCommand.setCommand(
    redisClient as Redis,
    redisKey,
    JSON.stringify(mappedResult)
  );

  if (saveResponse && saveResponseElastic) {
    devLogger.info(
      `Payload ${JSON.stringify(saveResponse && saveResponseElastic)} Saved on the Redis`
    );
  }

  return {
    data: mappedResult.filter(
      (data) => typeof data === "string" && data.trim().length > 0
    ),
    message: "The Response From the MongoDB MongoDB",
  };
}

async function getUserPostsService(userId: string) {
  const mongoCrudInstances = getMongoCrud();
  const redisCrudInstances = getRedisBase();
  const redisInstance = getRedisInstance();

  const redisClient = await redisInstance.getRedisClient();
  const selectQuery = await mongoCrudInstances.getSelect();
  const getSetCommand = await redisCrudInstances.getSet();

  const redisKey = await generateUserPostKey(userId);

  const redisKeyStatus = await isRedisKeyExists(
    redisClient as Redis,
    redisKey as string
  );

  if (redisKeyStatus) {
    devLogger.info(`Redis Cache Hit....`);

    const redisResponse = await getSetCommand.getCommand(
      redisClient as Redis,
      redisKey as string
    );

    return {
      data: JSON.parse(redisResponse as string),
      message: "The User Post Response Fetches From the Redis",
    };
  }
  devLogger.info(`Redis Cache Miss`);

  const allUserPosts = await selectQuery.findAllById(
    postModel,
    userId,
    "postedBy"
  );

  const normalizedUserPosts = allPostMapper(allUserPosts);

  const saveResponse = await getSetCommand.setCommand(
    redisClient as Redis,
    redisKey,
    JSON.stringify(normalizedUserPosts)
  );

  if (saveResponse) {
    devLogger.info(`The Payload Has been Save in the Redis`);
  }

  return {
    data: normalizedUserPosts,
    message: "The User Post Response Fetches From the MongoDB",
  };
}

async function getPostByIdService(postId: string): Promise<IAPIResponse> {
  const mongoCrudInstances = getMongoCrud();
  const selectQuery = await mongoCrudInstances.getSelect();

  const postPayload = await selectQuery.findQuery("_id", postId, postModel);

  if (!postPayload) {
    throw new DatabaseException(
      StatusCode.BAD_REQUEST,
      `The Post You Have Requested Is Currently Unavailable`
    );
  }

  const normalizedPost = allPostMapper([postPayload]);
  const poppedPayload =
    Array.isArray(normalizedPost) && normalizedPost.length > 0
      ? normalizedPost.pop()
      : {};

  return {
    data: poppedPayload,
    message: "The Post Has been Fetch From the Database",
  };
}

async function updatePostService(
  userId: string,
  postId: string,
  payload: Partial<IPostPayload>
): Promise<IAPIResponse> {
  const mongoCrudInstance = getMongoCrud();
  const selectQuery = await mongoCrudInstance.getSelect();
  const updateQuery = await mongoCrudInstance.getUpdate();

  const andPayload = {
    _id: postId,
    postedBy: userId,
  };

  const isPostExists = await selectQuery.findBasedOnAndOperator(
    andPayload,
    postModel
  );

  if (!isPostExists) {
    throw new DatabaseException(
      StatusCode.BAD_REQUEST,
      `The Post Does not Exists For the User`
    );
  }

  const updatePayload = Object.preventExtensions(
    JSON.parse(JSON.stringify(payload))
  );

  const updateStatus = await updateQuery.updateOperation(
    "_id",
    postId,
    updatePayload,
    postModel
  );

  const isAcknowledgement =
    updateStatus.acknowledged && updateStatus.modifiedCount > 0;

  if (isAcknowledgement) {
    devLogger.info(`The Post Has been Updated Successfully`);
  }

  return {
    data: excludeObjectKey(updateStatus, ["matchedCount", "upsertedId"]),
    message: "The Post Has been Updated",
  };
}

async function softDeleteService(
  userId: string,
  postId: string
): Promise<IAPIResponse> {
  const mongoCrudInstance = getMongoCrud();
  const selectQuery = await mongoCrudInstance.getSelect();
  const deleteQuery = await mongoCrudInstance.getDelete();

  const andPayload = {
    _id: postId,
    postedBy: userId,
  };

  const isPostExists = await selectQuery.findBasedOnAndOperator(
    andPayload,
    postModel
  );

  if (!isPostExists) {
    throw new DatabaseException(
      StatusCode.BAD_REQUEST,
      `Cannot Delete the Post Owned By the Another User`
    );
  }

  const isAlreadyDeleted = Boolean(isPostExists.isDeleted);

  if (isAlreadyDeleted) {
    throw new DatabaseException(
      StatusCode.BAD_REQUEST,
      `The Post Has Already Been Soft Deleted, Cannot Delete the Post Which is Already Deleted`
    );
  }

  const deletePayload = Object.preventExtensions({
    isDeleted: true,
  });

  const updatedResult = await deleteQuery.deleteOperation(
    "_id",
    postId,
    deletePayload,
    postModel
  );

  const isAcknowledgement =
    updatedResult.acknowledged && updatedResult.modifiedCount > 0;

  if (isAcknowledgement) {
    devLogger.info(`The Post Has been Soft Delete Successfully`);
  }

  return {
    data: excludeObjectKey(updatedResult, ["matchedCount", "upsertedId"]),
    message: "The Post Has been Soft Deleted Successfully",
  };
}

async function commentUploadedService(
  postId: string,
  userId: string,
  commentPayload: Required<ICommentPayload>
): Promise<IAPIResponse> {
  const mongoCrudInstance = getMongoCrud();
  const sentimentInstance = getSentimentAnalyze();

  const selectQuery = await mongoCrudInstance.getSelect();
  const createQuery = await mongoCrudInstance.getCreate();
  const updateQuery = await mongoCrudInstance.getUpdate();

  const userDocuments = await selectQuery.findQuery("_id", userId, userModel);

  const postDocument = await selectQuery.findQuery("_id", postId, postModel);

  if (!postDocument || postDocument.isDeleted) {
    throw new DatabaseException(
      StatusCode.BAD_REQUEST,
      `The Post Does not Exists Which you are going to Comment on it`
    );
  }

  const commentDBPayload = JSON.parse(JSON.stringify(commentPayload));

  const sentimentResult: Sentiment.AnalysisResult =
    await sentimentInstance.sentimentAnalyzeComment(
      commentDBPayload["comment"] as string
    );

  const { score, negative, positive } = sentimentResult;

  const isUnappropriateComment =
    Math.ceil(score) > 0 && Array.isArray(negative) && negative.length === 0;

  if (!isUnappropriateComment) {
    throw new BadRequestException(
      StatusCode.BAD_REQUEST,
      `The Comment You Have Entered is Inappropriate`
    );
  }

  devLogger.info(`The Valid Comment : ${positive.join(" ")}`);

  Object.assign(commentDBPayload, {
    commentBy: userId,
    commentScore: score,
    commentPositive: positive,
    commentNegative: negative,
  });

  const saveResult = await createQuery.createOperation(
    commentDBPayload,
    commentModel
  );

  if (saveResult) {
    const updateResult = await updateQuery.updateOperationBasedArray(
      "_id",
      postId,
      "commentBy",
      userId,
      postModel
    );

    const isAcknowledgement =
      updateResult.acknowledged && updateResult.modifiedCount > 0;

    if (isAcknowledgement) {
      devLogger.info(`The Post Have been Commented Successfully`);
    }
  }

  return {
    data: {
      positive: positive,
      negative: negative,
    },
    message: `The User ${userDocuments.username} Has been Comment Successfully`,
  };
}

async function likeAndDislikeService(
  params: Required<ILikeDislike>
): Promise<IAPIResponse> {
  const mongoCrudInstance = getMongoCrud();
  const selectQuery = await mongoCrudInstance.getSelect();
  const updateQuery = await mongoCrudInstance.getUpdate();

  const { status, userId, postId } = params;

  const postDocument = await selectQuery.findQuery("_id", postId, postModel);

  if (!postDocument || postDocument.isDeleted) {
    throw new DatabaseException(
      StatusCode.BAD_REQUEST,
      `The Post Does not Exists Which you are going to Like it`
    );
  }

  const mapStatus = mappedStatus(status) as string;

  switch (true) {
    case strictCompareString(mapStatus, LIKE): {
      const updateResult = await updateQuery.updateOperationBasedArray(
        "_id",
        postId,
        "likedBy",
        userId,
        postModel
      );

      const isAcknowledgement =
        updateResult.acknowledged && updateResult.modifiedCount > 0;

      if (isAcknowledgement) {
        devLogger.info(`The Post Have been Liked Successfully`);
      }
      break;
    }

    case strictCompareString(mapStatus, DISLIKE): {
      const updateResult = await updateQuery.updateOperationBasedArray(
        "_id",
        postId,
        "disLikedBy",
        userId,
        postModel
      );

      const isAcknowledgement =
        updateResult.acknowledged && updateResult.modifiedCount > 0;

      if (isAcknowledgement) {
        devLogger.info(`The Post Have been Liked Successfully`);
      }
      break;
    }
  }

  const updatedDocument = await selectQuery.findQuery("_id", postId, postModel);

  const mappedLikeAndDislike = likeAndDislikeMapper(updatedDocument);

  return {
    data: mappedLikeAndDislike,
    message: "The Post Has been Updated By Like or Dislike",
  };
}

async function getAllPostCommentService(postId: string): Promise<IAPIResponse> {
  const mongoCrudInstance = getMongoCrud();
  const selectQuery = await mongoCrudInstance.getSelect();

  const postDocument = await selectQuery.findQuery("_id", postId, postModel);

  if (!postDocument || postDocument.isDeleted) {
    throw new DatabaseException(
      StatusCode.BAD_REQUEST,
      `The Post Does not Exists or The Post is Deleted`
    );
  }

  const allComments = await selectQuery.findQueryPopulate(
    "_id",
    postId,
    postModel
  );

  const isHasValidComment =
    Array.isArray(allComments.commentBy) && allComments.commentBy.length > 0;

  if (!isHasValidComment) {
    return {
      data: [],
      message: "The Post Does not Have Comment",
    };
  }

  const allUser = await selectQuery.findInQuery(
    "_id",
    allComments.commentBy,
    userModel
  );

  const allUserComment = await selectQuery.findInQuery(
    "commentBy",
    allComments.commentBy,
    commentModel
  );

  const mapComment = commentMapper(allUser, allUserComment);

  return {
    data: mapComment.filter(Boolean),
    message: "All Comment Fetch For the Post",
  };
}
async function uploadPostImage(
  userId:string,
  filepath: any
){
  const mongoCrudInstance= getMongoCrud()
  const selectQuery= await mongoCrudInstance.getSelect()
  const saveQuery = await mongoCrudInstance.getCreate()
  const elasticclient= await elasticClient()
  const userDocument= selectQuery.findQuery('_id',userId,userModel)
  if(!userDocument){
    throw new DatabaseException(
      StatusCode.BAD_REQUEST,
      'User doesnt exist on the database'
    )
  }
  
  const givebase= promisehelperinstance()
  const givestringresult= await givebase.givebase64(filepath)
  if(!givestringresult){
    devLogger.error(`Error while posting the image`)
  }
  devLogger.info(givestringresult)
  
  const imagepayload= Object.freeze({
    
    imageUrl:givestringresult,

  })
  const savetoDatabase = await saveQuery.createOperation(imagepayload,postModel)
  const mongoid= savetoDatabase._id

  const postimageindex= PostImageIndex
  const createindex= await createIndex(elasticclient,postimageindex)

  const savetoelastic= await savetoElastic(imagepayload,elasticclient,postimageindex)
  devLogger.info(`The image you posted is saved  in Database as base64 with mongo id ${mongoid}`)
  return{
    data:imagepayload,
    message:'Image posted'
  }
}
async function getAllImagePost(
  userId:string
)
{
  const mongoCrudInstance= getMongoCrud()
  const selectQuery= await mongoCrudInstance.getSelect()
  const saveQuery = await mongoCrudInstance.getCreate()

  const userDocument= selectQuery.findQuery('_id',userId,userModel)
  if(!userDocument){
    throw new DatabaseException(
      StatusCode.BAD_REQUEST,
      'The user doesnt exist in the database'
    )
  }

  return {
    data:'',
    message:'All post are fetched'
  }
}

export {
  uploadPostService,
  getAllPostService,
  getUserPostsService,
  getPostByIdService,
  updatePostService,
  softDeleteService,
  commentUploadedService,
  likeAndDislikeService,
  getAllPostCommentService,
  uploadPostImage,
  getAllImagePost
};
