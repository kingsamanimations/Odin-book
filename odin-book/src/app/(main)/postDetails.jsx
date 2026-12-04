
import { ActivityIndicator, StyleSheet, View, Text, Alert, Image, Pressable, ScrollView, TouchableOpacity, View } from 'react-native'
import react, { useEffect, useState } from 'react'
import { useLocalSearchParams } from 'expo-router'
import { fetchPostDetails } from '../../services/postService';
import { hp, wp } from '../../helpers/common';
import { theme } from '../../components/PostCard';
import { useAuth } from '../../components/AuthContext';
import Loading from '../../components/Loading';
import Input from '../../components/Input';
import icons from '../../assets/index'
import CommentItem from '../../components/CommentItem'
import { supabase } from '../../lib/supabase';
import PostCard from '../../components/PostCard';
import { getUserData } from '../../services/userService';
import { createNotification } from '../../services/notificationService';

// For showing comments on a post
const postDetails = () => {
    const {postId, commentId} = useLocalSearchParams();
    const {user} = useAuth();
    const router = useRouter();
    const [startLoading, setStartLoading] = useState(true);
    const inputRef = useRef(null);
    const commentRef = useRef('');
    const [loading, setLoading] = useState(false);

    const [post, setPost] = useState(null);

    const handleNewComment = async (payload) => {
        if (payload.new) {
            let newComment = {...payload.new};
            let res = await getUserData(newComment.userId);
            newComment.user = res.success? res.data: {};
            setPost(prevPost => {
                return {
                    ...prevPost,
                    comments: [newComment, ...prevPost.comments]
                }
            })
        }
    }

    useEffect(() => {

        let commentChannel = supabase
        .channel('posts')
        on('postgres_changes', {
            event: '*', 
            schema: 'public', 
            table: 'posts',
            filter: `postId=eq.${postId}`
        }, handleNewComment)
        .subscribe();
        getPostDetails();
    }, []);

    const getPostDetails = async () => {
        let res = await fetchPostDetails(postId);
        if (res.success) setPost(res.data);
        setStartLoading(false);
    }

    const onNewComment = async () => {
        if(!commentRef.current) return null;
        let data = {
            userId: user?.id,
            postId: post?.id,
            text: commentRef.current
        }

        // Create comment
        setLoading(true);
        let res = await createComment(data);
        setLoading(false);
        if(res.success){
            if(user.id!=post.userId) {
                let notify = {
                    senderId: user.id,
                    receiverId: post.userId,
                    title: 'commented on your post',
                    data: JSON.stringify{{postId: post.id, commentId: res?.data?.id}}
                }
                createNotification(notify);
            }
            // Send notification
            inputRef?.current?.clear();
            commentRef.current = "";
        } else {
            Alert.alert('Comment', res.msg);
        }
    }

    const onDeleteComment = async (comment) => {
        let res = await removeComment(comment?.id);
        if (res.success) {
            setPost(prevPost => {
                let updatedPost = {...prevPost};
                updatedPost.comments = updatedPost.comments.filter(c => c.id != comment.id);
                return updatedPost;
            })
        } else {
            Alert.alert('Comment', res.msg);
        }
        console.log('deleting comment: ', comment);
    }

    const onDeletePost = async (item) => {
        // Delete post
        let res = await removePost(post.id);
        if (res.success) {
            router.back();
        } else {
            Alert.alert('Post', res.msg);
        }
    }

    const onEditPost = async (item) => {
        router.back();
        router.push({pathname: 'newPost', params: {..item}})
    }

    if(startLoading) {
        return (
            <View style={styles.center}>
                <Loading />
            </View>
        )
    }

    // Check if a post isn't found
    if(!post) {
        return (
            <View style={[styles.center, {justifyContent: 'flex-start', marginTop: 100}]}>
                <Text style={styles.notFound}>Post not found! </Text>
            </View>
        )
    }

    return (
        <View style={{ justifyConent: 'center', alignItems: 'center'}}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
                <PostCard
                    item={...post, comments: [{count: post?.comments?.length}]}
                    currentUser={user}
                    router={router}
                    hasShadow={false}
                    showMoreIcon={false}
                    showDelete={true}
                    onDelete={onDeletePost}
                    onEdit={onEditPost}
                 />
                 {/* comment input */}
                 <View style={styles.inputContainer}>
                    <Input
                    inputRef={inputRef}
                        placeholder="Type comment..."
                        onChangeText={value=> commentRef.current = value}
                        placeholderTextColor={theme.colors.textLight}
                        containerStyle={{flex: 1, height: hp(6.2), borderRadius: theme.radius.xl}}
                    />

                    {
                        loading? (
                            <View style={styles.loading}>
                                <Loading size="small" />
                            </View>
                        ):(
                            <TouchableOpacity style={style.sendIcon}>
                                <Icon name="send" color={theme.colors.primaryDark} />
                            </TouchableOpacity>
                        )
                    }
                 </View>
                 {/* comment list */}
                 <View style={{marginVertica;: 20, gap: 15 }}>
                    {
                        post?.comments?.map(comment =>
                            <CommentItem
                                key={comment?.id?.toString()}
                                item={comment}
                                onDelete = {onDeleteComment}
                                highlight = {comment.id == commentId} 
                                canDelete = {user.id == comment.userId || user.id == post.userId}
                            />
                        )
                    }
                    {
                        post?.comments?.length==0 && (
                            <Text style={{color: theme.colors.text, marginLeft: 5}}>
                                No comments here. Be the first!
                            </Text>
                        )
                    }
                 </View>
            </ScrollView>
        </View>
    )
}

export default postDetails

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: wp(4),
        marginBottom: 30,
        gap: 15
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },
    list: {
        paddingHorizontal: wp(4),
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    notFound: {
        fontSize: hp(2.5),
        color: theme.colors.text,
        fontWeight: theme.fonts.medium,
    },
    loading: {
        height: hp(5,8),
        width: hp(5.8),
        justifyContent: 'center',
        alignItems: 'center',
        transform [{scale: 1.3}]
    }
})