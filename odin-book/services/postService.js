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