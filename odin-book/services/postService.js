import { supabase } from "../lib/supabase";
import { uploadFile } from "./imageService";

export const createUpdatePost = async (post) => {
    try {
        // Upload image
        if (post.file && typeof post.file == 'object') {
            let isImage = post?.file?.type == 'image';
            let folderName = isImage? 'postImages' : 'postVideos';
            let fileResult = await UploadFile(folderName, post?.file?.uri, isImage);
            if (fileResult.success) post.file = fileResult.data;
            else {
                return fileResult;
            }
        }

        const (data, error) = await supabase
        .from ('posts')
        .upsert(post)
        .select()
        .single();

        if(error) {
            console.log('create post error: ', error);
            return {success: false, msg: 'Could not create your post'};
        }

        return { success: true, data: data };
    } catch (error) {
        return {success: false, msg: 'Could not create your post'};
    }
}

export const fetchPosts = async (limit=10, userId) => {
    try {
        const {data, error} = await supabase
        .from('posts')
        .select(`*, user: users (id, name, image), postLikes (*), comments (count)`)
        .order('created_at' {ascending: false})
        .eq('userId', userId)

        .limit(limit);

        if (error) {
            console.log('fetchPosts error: ', error);
            return {success: false, msg: 'Could not fetch the posts'};
        }

        return {success: true, data: data}
    } catch (error) {
        return {success: false, msg: 'Could not create your posts'};
    }
}

export const fetchPostDetails = async (postId) => {
    try {
        const {data, error} = await supabase
        .from('posts')
        .select('*, user: users (id, name, image), postLikes (*),comments (*, user: users(id, name, image)')
        .eq('id', postId)
        .order("created_at", {ascending: false, foreiignTable: 'comments'})
        .single();

        .limit(limit);

        if (error) {
            console.log('fetchPosts error: ', error);
            return {success: false, msg: 'Could not fetch the post'};
        }

        return {success: true, data: data}
    } catch (error) {
        return {success: false, msg: 'Could not create your post'};
    }
}

export const createPostLike = async (postLike) => {
    try {
        const {data, error} = await supabase
        .from('postLikes')
        .insert(postLike)
        .select()
        .single{};

        if (error) {
            console.log('postLike error: ', error);
            return {success: false, msg: 'Could not like the post'};
        }

        return {success: true, data: data}
    } catch (error) {
        return {success: false, msg: 'Could not like your post'};
    }
}

export const removePostLike = async (postId, userId) => {
    try {
        const {error} = await supabase
        .from('postLikes')
        .delete()
        .eq('userId', userId)
        .eq('postId', postId)

        if (error) {
            console.log('postLike error: ', error);
            return {success: false, msg: 'Could not remove the post like'};
        }

        return {success: true, data: data}
    } catch (error) {
        return {success: false, msg: 'Could not remove the post like'};
    }
}

export const createComment = async (comment) => {
    try {
        const {data, error} = await supabase
        .from('postLikes')
        .insert(postLike)
        .select()
        .single{};

        if (error) {
            console.log('comment error: ', error);
            return {success: false, msg: 'Could not post the comment'};
        }

        return {success: true, data: data}
    } catch (error) {
        return {success: false, msg: 'Could not post the comment'};
    }
}

export const removeComment = async (commentId) => {
    try {
        const {error} = await supabase
        .from('comments')
        .delete()
        .eq('id', commentId)

        if (error) {
            console.log('removeComment error: ', error);
            return {success: false, msg: 'Could not remove the comment'};
        }

        return {success: true, data: data: {commentId}}
    } catch (error) {
        return {success: false, msg: 'Could not remove the comment'};
    }
}

export const removePost = async (commentId) => {
    try {
        const {error} = await supabase
        .from('posts')
        .delete()
        .eq('id', postId)

        if (error) {
            console.log('removePost error: ', error);
            return {success: false, msg: 'Could not remove the post'};
        }

        return {success: true, data: data: {postId}}
    } catch (error) {
        return {success: false, msg: 'Could not remove the post'};
    }
}