import { ICommentPayload } from "../interface/comment.interface";
import { IUserSchema } from "../interface/database.interface";
import { IPostPayload, ITags } from "../interface/post.interface";

const allPostMapper = (payload: Array<IPostPayload | any>) => {
  return payload.map((item) => {
    return !item.isDeleted
      ? {
          name: item.name,
          title: item.title,
          body: item.body,
          tags: item.tags?.map((tag: ITags) =>
            tag.tagsName?.trim().toLowerCase()
          ),
          comment: item.commentby,
          likes: item.likedBy,
          dislikes: item.disLikedBy,
          code: {
            sampleCode: item.code.sample,
            language: item.code.language,
          },
          postedBy: {
            username: item.postedBy.username,
          },
        }
      : "";
  });
};

const likeAndDislikeMapper = (payload: any) => {
  const totalLike = payload["likedBy"];
  const totalDislike = payload["disLikedBy"];

  return {
    totalLike: Array.isArray(totalLike) ? totalLike.length : 0,
    totalDislike: Array.isArray(totalDislike) ? totalDislike.length : 0,
  };
};

const commentMapper = (payload: Array<any>, dbPayload: Array<any>) => {
  const allComments = [];
  for (const user of payload) {
    const userDBPayload = dbPayload.find((item) => item.commentBy.toString() === user._id.toString());
    if (!userDBPayload) {
      continue;
    }
    const newPayload = {
      comment: userDBPayload.comment,
      commentAt: userDBPayload.commentAt,
      username: user.username,
    };
    allComments.push(newPayload);
  }
  return allComments;
};

export { allPostMapper, likeAndDislikeMapper, commentMapper };
