import e, { NextFunction, Request, Response } from "express";
import { UnkownAny } from "../types/types";
import { IPostPayload } from "../interface/post.interface";
import devLogger from "../libs/logger.libs";
import postSchema from "../validation/post.validation";
import {
  commentUploadedService,
  getAllImagePost,
  getAllPostCommentService,
  getAllPostService,
  getPostByIdService,
  getUserPostsService,
  likeAndDislikeService,
  softDeleteService,
  updatePostService,
  uploadPostImage,
  uploadPostService,
} from "../service/post.service";
import { getObjectValue } from "../uitls/common.utils";
import { apiInstance } from "./base.controller";
import { ZodError } from "zod";
import { mapZodMessages } from "../mapper/zod.mapper";
import { commentSchema } from "../validation/comment.validation";
import getAPIHelperInstances from "../helpers/api.helper";

async function uploadPost(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = getObjectValue(req.user, "userId");
    const content = req.body as Partial<IPostPayload>;
    const parseContent = await postSchema.parseAsync(content);
    const apiResponse = await uploadPostService(
      userId as string,
      parseContent as Partial<IPostPayload>
    );
    const { data, message } = apiResponse;
    apiInstance.sendGenericResponse(res, data, message);
  } catch (err: UnkownAny) {
    if (err instanceof ZodError) {
      const mappedError = mapZodMessages(err.issues);
      apiInstance.sendErrorGenericResponse(res, mappedError);
    }
    devLogger.error(
      `Error While Uploading the Post through the Upload Post Controller`
    );
    next(err);
  }
}

async function getAllPost(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = getObjectValue(req.user, "userId");
    const apiPayload = await getAllPostService(userId);
    const { data, message } = apiPayload;
    apiInstance.sendGenericResponse(res, data, message);
  } catch (err: UnkownAny) {
    devLogger.error(
      `Error While Getting All the Post From the Get ALL Post Controller`
    );
    next(err);
  }
}

async function getUserPosts(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = getObjectValue(req.user, "userId");
    const apiResponse = await getUserPostsService(userId);
    const { data, message } = apiResponse;
    apiInstance.sendGenericResponse(res, data, message);
  } catch (err: UnkownAny) {
    devLogger.error(
      `Error While Getting All the Post From the User Post Controller`
    );
    next(err);
  }
}

async function getPostById(req: Request, res: Response, next: NextFunction) {
  try {
    const postId = getObjectValue(req.params, "postId");
    const apiPayload = await getPostByIdService(postId);
    const { data, message } = apiPayload;
    apiInstance.sendGenericResponse(res, data, message);
  } catch (err: UnkownAny) {
    devLogger.error(`
        Error While Getting The Post By Id from the Get Post Controller
      `);
    next(err);
  }
}

async function updateTheUploadedPost(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const updatePayload = req.body as Partial<IPostPayload>;
    const userId = getObjectValue(req.user, "userId");
    const postId = getObjectValue(req.params, "postId");
    const apiPayload = await updatePostService(userId, postId, updatePayload);
    const { data, message } = apiPayload;
    apiInstance.sendGenericResponse(res, data, message);
  } catch (err: UnkownAny) {
    devLogger.error(
      `Error While Updating the Post, Getting Error From Update Controller`
    );
    next(err);
  }
}

async function deleteTheUploadedPost(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const postId = getObjectValue(req.params, "postId");
    const userId = getObjectValue(req.user, "userId");
    const apiPayload = await softDeleteService(userId, postId);
    const { data, message } = apiPayload;
    apiInstance.sendGenericResponse(res, data, message);
  } catch (err: UnkownAny) {
    devLogger.error(
      `Error While Deleting the Post, Getting the Error From the Delete Controller`
    );
    next(err);
  }
}

async function likeAndDislkeUploadedPost(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const status = getObjectValue(req.query, "status");
    const userId = getObjectValue(req.user, "userId");
    const postId = getObjectValue(req.params, "postId");
    const params = {
      status,
      userId,
      postId,
    };
    const apiPayload = await likeAndDislikeService(params);
    const { data, message } = apiPayload;
    apiInstance.sendGenericResponse(res, data, message);
  } catch (err: UnkownAny) {
    devLogger.error(
      `Error While Liking or DisLiking the Post, Getting Error From Like Controller`
    );
    next(err);
  }
}

async function commentTheUploadedPost(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const postId = getObjectValue(req.params, "postId");
    const userId = getObjectValue(req.user, "userId");
    const content = await commentSchema.parseAsync(req.body);
    const apiPayload = await commentUploadedService(postId, userId, content);
    const { data, message } = apiPayload;
    apiInstance.sendGenericResponse(res, data, message);
  } catch (err: UnkownAny) {
    devLogger.error(
      `Error While Commenting the Uploaded Post , Getting Error From Comment Controller`
    );
    next(err);
  }
}

async function getAllPostComment(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const postId = getObjectValue(req.params, "postId");
    const apiPayload = await getAllPostCommentService(postId);
    const { data, message } = apiPayload;
    apiInstance.sendGenericResponse(res, data, message);
  } catch (err: UnkownAny) {
    devLogger.error(`Error while getting all post For the Comment`);
    next(err);
  }
}
async function uploadImageController(
  req:Request,
  res:Response,
  next:NextFunction
){
  try{
    const userId = getObjectValue(req.user, "userId");
    const filePath = req.file?.path; 
    const apiPayload= await uploadPostImage(userId,filePath)
    const {data,message}= apiPayload
    apiInstance.sendGenericResponse(res,data,message);

  }
  catch(err){
    devLogger.error(`Error in UplaodImage Controller with error: ${err}`)

  }
}
async function getImageController(
  req:Request,
  res:Response,
  next:NextFunction
){
  try{

    const userId=getObjectValue(req.user,"userId")
    const apiPayload= await getAllImagePost(userId)
    const {data,message}=apiPayload
    apiInstance.sendGenericResponse(res,data,message)
  }
  catch(err){
    devLogger.error('Error at getImage Controller')
  }
}

export {
  uploadPost,
  getAllPost,
  getUserPosts,
  getPostById,
  updateTheUploadedPost,
  deleteTheUploadedPost,
  likeAndDislkeUploadedPost,
  commentTheUploadedPost,
  getAllPostComment,
  uploadImageController,
  getImageController
};
