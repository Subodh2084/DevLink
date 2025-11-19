import { Router } from "express";
import { basePostConfig } from "../config/base.config";
import { postRouteConfig } from "../config/route.config";
import {
  commentTheUploadedPost,
  deleteTheUploadedPost,
  getAllPost,
  getAllPostComment,
  getImageController,
  getPostById,
  getUserPosts,
  likeAndDislkeUploadedPost,
  updateTheUploadedPost,
  uploadImageController,
  uploadPost,
} from "../controller/post.controller";
import {
  verifyAuthToken,
  verifyUserCredentials,
} from "../middleware/auth.middleware";
import upload from "../config/multer.config";

const postRouter = Router();

postRouter.post(
  basePostConfig["baseApi"].concat(postRouteConfig["upload"]),
  verifyAuthToken as any,
  uploadPost
);

postRouter.post(
  basePostConfig["baseApi"].concat(postRouteConfig["uploadImage"]),
  verifyAuthToken as any,
  upload.single('photo'),
  uploadImageController

);
postRouter.get(
  basePostConfig["baseApi"].concat(postRouteConfig["getImage"]),
  verifyAuthToken as any,
  getImageController
  
)
postRouter.get(
  postRouteConfig["getAllPost"],
  verifyAuthToken as any,
  verifyUserCredentials as any,
  getAllPost
);

postRouter.get(
  postRouteConfig["getUserPost"],
  verifyAuthToken as any,
  verifyUserCredentials as any,
  getUserPosts
);

postRouter.get(
  postRouteConfig["getPostById"],
  verifyAuthToken as any,
  verifyUserCredentials as any,
  getPostById
);

postRouter.patch(
  postRouteConfig["updatePost"],
  verifyAuthToken as any,
  verifyUserCredentials as any,
  updateTheUploadedPost
);

postRouter.delete(
  postRouteConfig["deletePost"],
  verifyAuthToken as any,
  verifyUserCredentials as any,
  deleteTheUploadedPost
);

postRouter.post(
  basePostConfig["baseApi"].concat(postRouteConfig["comment"]),
  verifyAuthToken as any,
  verifyUserCredentials as any,
  commentTheUploadedPost
);

postRouter.patch(
  basePostConfig["baseApi"].concat(postRouteConfig["likeDislike"]),
  verifyAuthToken as any,
  verifyUserCredentials as any,
  likeAndDislkeUploadedPost
);

postRouter.get(
  basePostConfig["baseApi"].concat(postRouteConfig["getAllComment"]),
  verifyAuthToken as any,
  verifyUserCredentials as any,
  getAllPostComment
);

export default postRouter;
