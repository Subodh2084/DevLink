export const healthRouteConfig = Object.preventExtensions({
  getHealth: "/health",
});

export const authRouteConfig = Object.preventExtensions({
  signup: "/signup",
  login: "/login",
  logout: "/logout",
});

export const userRouteConfig = Object.preventExtensions({
  getUser: "/user",
});

export const postRouteConfig = Object.preventExtensions({
  uploadImage: "/upload/image",
  getImage: "/get/image",
  upload: "/upload",
  getAllPost: "/posts",
  getPostById: "/post/:postId",
  deletePost: "/post/delete/:postId",
  getUserPost: "/post",
  updatePost: "/post/update/:postId",
  comment: "/comment/:postId",
  likeDislike: "/vote/:postId",
  getAllComment: "/comments/:postId",
});
