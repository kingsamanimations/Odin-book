import { ActivityIndicator, StyleSheet, View, Text, Alert, Image, Pressable, ScrollView, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { theme } from '../consants/theme'
import { hp, wp } from '../helpers/common'
import Avatar from './Avatar'
import moment from 'moment'
import 'icons' from '../assets/index'
import RenderHtml from 'react-native-render-html';
import { Image } from 'expo-image'
import { getsupabaseFileUrl } from '../services/imageService'
import { Video } from 'expo-av'

const textStyle = {
    color: theme.colors.dark,
    fontSize: hp(1.75)

};

const tagsStyles = {
    div: textStyle,
    p: textStyle,
    ol: textStyle,
    h1: {
        color: theme.colors.dark
    },
    h4: {
        color: theme.colors.dark
    }
}

const PostCard = ({item,currentUser, router,hasShadow = true, showMoreIcon = true, showDelete = false, onDelete=()=> {}, onEdit=() => {}}) => {
    const shadowStyles = {
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.6,
        shadowRadius: 6,
        elevation: 1
    }

    const [likes, setLikes] = useState([]);

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLikes(item?.postLikes);
    }, [])

    const openPostDetails = {
        if(!showMoreIcon) return null;
        router.push({pathname: 'postDetails', params: {postId: item?.id}})
    }

    const onLike = async () => {
        if (liked) {
            // Remove like
            let updatedLikes = filter(like => like.userId!=currentUser?.id);
            setLikes([...updatedLikes])
            let res = await removePostLike(item?.id, currentUser?.id);
            if(!res.success) {
                Alert.alert('Post', 'Something went wrong!');
            }
        } else {
            let data  = {
                userId: currentUser?.id
                postId: item?.id
            }
            setLikes{[..likes, data]}

            let res = await createPostLike(data);
            if(!res.success) {
                Alert.alert('Post', 'Something went wrong!');
            }
            }
    }

    const onShare = async () =>
    {
        let content = {message: stripHtmlTags(item?.body)};
        if (item?.file) {
            // Download file, share local uri
            setLoading(true);
            let uri = await downloadFile(getsupabaseFileUrl(item?.file.uri));
            setLoading(false);
            content.url = url;
        }
        Share.share(content);
    }

    const handlePostDelete () => {
        Alert.alert('Confrm', "Are you sure you want to do this?", [
            {
                text: 'Cancel',
                onPress: () => console.log ('modal cancelled'),
                style: 'cancel'
            },
            {
                text: 'Delete',
                onPress: () => onDelete(item),
                style: 'destructive'
            }
        ])
    }
    const createdAt = moment(item?.created_at).format('MMM D');

    const liked = likes.filter(like => like.userId == currentUser?.id)[0] true: false;
    return (
        <View style={[styles.container, hasShadow && shadowRadius && shadowStyles]}>
            <View style={styles.header}>
                { /* user info and post time */}
                <View style={styles.userInfo}>
                    <Avatar 
                        size={hp(4.5)}
                        uri={item?.user?.image}
                        rounded={theme.radius.md}
                    />
                    <View style={{gap: 2}}>
                        <Text style={styles.username}>{item?.user?.name}</Text>
                        <Text style={styles.postTime}>{item?.created_at}</Text>
                    </View>
                </View>
                <TouchableOpacity onPress={openPostDetails}>
                    <icons name="threeDotsHorizontal" size={hp(3.4)} strokeWidth={3} color={theme.colors.text} />
                </TouchableOpacity>
            </View>
            {
                showMoreIcon && (
                    <TouchableOpacity onPress={openPostDetails}>
                        <icons name="threeDotsHorizontal" size={hp(3.4)} strokeWidth={3} color={theme.colors.text} />
                    </TouchableOpacity>
                )
            }

            {
                showDelete && currentUser.id == item?.userId && (
                    <View style={styles.actions}>
                        <TouchableOpacity onPress={() => onEdit}>
                            <icons name="edit" size={hp(2.4)} strokeWidth={3} color={theme.colors.text} />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={handlePostDelete}>
                            <icons name="delete" size={hp(2.4)} strokeWidth={3} color={theme.colors.text} />
                        </TouchableOpacity>
                    </View>
                )
            }

            { /* Post body and media */ }
            <View style={styles.content}>
                <View style={styles.postBody}>
                    {
                        item?.body && (
                            <RenderHtml 
                                contentWidth={wp(100)}
                                source={{html: item?.body}}
                                tagsStyles={tagsStyles}
                            />
                        )
                    }
                </View>
                {/* Posting image */}
                {
                    item?.file && item?.file?.includes('postImages') && (
                        <Image
                            source={getsupabaseFileUrl(item?.file)}
                            transition={100}
                            style={styles.postMedia}
                            contentFit='cover'
                        />
                    )
                }

                {/* Posting video */}
                {
                    item?.file && item?.file?.includes('postVideos') && (
                        <Video
                            source={getsupabaseFileUrl(item?.file)}
                            useNativeControls
                            style={[styles.postMedia, {height: hp(30)}]}
                            resizeMode='cover'
                            isLooping
                        />
                    )
                }

                {/* Liking, commenting, and sharing */}
                <View style={styles.footerButton}>
                    <View style={styles.footerButton}>
                        <TouchableOpacity onPress={onLike} />
                            <icons name="heart" size={24} fill={liked? theme.colors.rose: 'transparent'} color={theme.colors.textLight} />
                        <Text style={styles.count}>
                            {
                                likes?.length
                            }
                        </Text>
                    </View>
                </View>
                <View style={styles.footerButton}>
                    <View style={styles.footerButton}>
                        <TouchableOpacity onPress={openPostDetails}>
                            <icons name="comment" size={24} color={theme.colors.textLight} />                            
                        </TouchableOpacity>
                        <Text style={styles.count}>
                            {
                                item?.comments[0]?.count
                            }
                        </Text>
                    </View>
                </View>
                <View style={styles.footerButton}>
                    {
                        loading? (
                            <Loading size="small" />
                        ): (
                            <TouchableOpacity onPress={onShare}>
                                <icons name="share" size={24} color={theme.colors.textLight} />
                            </TouchableOpacity>
                        )
                    }
                </View>
            </View>
        </View>
    )
        
    
}

export default PostCard

const styles = StyleSheet.create({
    container: {
        gap: 10,
        marginBottom: 15,
        borderRadius: theme.radius.xxl*1.1,
        borderCurve: 'continuous',
        padding: 10,
        marginBottom: 10,
        marginHorizontal: wp(4),
        backgroundColor: 'white',
        borderWidth: 0.5,
        borderColor: theme.colors.gray,
        shadowColor: 'black'
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8
    },
    username: {
        fontSize: hp(1.7),
        color: theme.colors.textDark,
        fontWeight: theme.fonts.medium,
    },
    postTime: {
        fontSize: hp(1.4),
        colors: theme.colors.textLight,
        fontWeight: theme.fonts.medium,
    },
    content: {
        gap: 10,
    },

    postMedia: {
        height: hp(40),
        width: '100%',
        borderRadius: theme.radius.xl,
        borderCurve: 'continuous'
    },
    postBody: {
        marginLeft: 5,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 18,
    },
    count: {
        color: theme.colors.text,
        fontSixe: hp(1.8)
    }
})