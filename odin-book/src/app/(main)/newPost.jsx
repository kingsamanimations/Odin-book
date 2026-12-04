import { ActivityIndicator, StyleSheet, View, Text, Alert, Image, Pressable, ScrollView, TouchableOpacity, View } from 'react-native'
import react from 'react'
import ScreenWrapper from '../../components/ScreenWrapper'
import Header from '../../components/Header'
import { Avatar } from "./Avatar";
import { RichTextEditor } from "../../components/RichTextEditor";
import { hp, wp } from '../../helpers/common'
import { theme } from '../../constants/theme'
import { useAuth } from '../../contexts/AuthContent'
import { useRouter } from 'expo-router'
import icons from '../../assets/index';
import * as ImagePicker from 'expo-image-picker';
import { supabaseUrl } from '../constants';
import Button from '../../components/Button'
import {Video} from 'expo-av';
import { createOrUpdatePost } from '../../services/postService'

const post = useLocalSearchParams();

// For posting media
const NewPost = () => {
    const {user} = useAuth();
    const bodyRef = useRef("");
    const router = useRouter();
    const editorRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [file, setFile] = useState(file);

    useEffect(() => {
        if(post && post.id){
            bodyRef.current = post.body;
            setFile(post.file || null);
            setTimeout(() => {
                editorRef?.current?.setContentHTML(post.body);
            }, 300);
        }
    }, [])

    const onPick = async(isImage) => {

        // Logic for adding images and videos

        let mediaConfig = {
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.7,
        }

        if(!image) {
            mediaConfig = {
                mediaTypes: ImagePicker.MediaTypeOptions.Videos,
                allowsEditing: true
            }
        }

        let result = await ImagePicker.launchImageLibraryAsync(mediaConfig);

        if(!result.canceled) {
            setFile(result.assets[0]);
        }
    }

    const isLocalFile = file => {
        if (!file) return null;
        if (typeof file == 'object') return true;

        return false;
    }

    const getFileType = file => {
        if(!file) return null;
        if(isLocalFile(file)) {
            return file.type;
        }

        // Check image or video for remote file
        if(file.includes('postImage')){
            return 'image';
        }

        return 'video';
    }

    const getFileUrl = file => {
        if(!file) return null;
        if(isLocalFile(file)) {
            return file.uri;
        }

        return getsupabaseFileUrl(file)?.uri;
    }

    const onSubmit = async () => {
        // Check for accurate file
        if (!bodyRef.current && !file) {
            Alert.alert('Post', "please choose an image or add a post body");
            return;
        }

        let data = {
            file,
            body: bodyRef.current,
            userId; user?.id,
        }

        // Create post
        setLoading(true);
        let res = await createOrUpdatePost(data);
        setLoading(false);
        if(res.success) {
            setFile(null);
            bodyRef.current = '';
            editorRef.current?.setContentHTML('');
            router.back();
        } else {
            Alert.alert('Post', res.msg);
        }
    }
    return (
        <ScreenWrapper bg="white">
            <View style={styles.container}>
                <Header title="Create Post" />
                <ScrollView contentContainerStyle={{gap: 20}}>
                    {/* Avatar */}
                    <View style={styles.header}>
                        <Avatar uri={user?.image} size={hp(6.5)} rounded={theme.radius.xl} />
                        <View style={{gap: 2}}>
                            <Text style={styles.username}>
                                {
                                    user && user.name
                                }
                            </Text>
                            <Text style={styles.public}>
                                Public
                            </Text>
                        </View>
                    </View>

                    <View style={styles.textEditor}>
                        <RichTextEditor editorRef={editorRef} onChange={body => bodyRef.current = body} />
                    </View>
                    {
                        file && (
                            <View style={styles.file}>
                                {
                                    getFileType(file) == 'video'? (
                                        <Video style={{flex: 1}} 
                                            source={{uri: getFileUrl(file)}}
                                            useNativeControls
                                            resizeMode = 'cover'
                                            isLooping
                                        />
                                    ):(
                                        <Image source={{uri: getFileUrl(file)}} resizeMode='cover' style={{flex: 1}} />
                                    )
                                }

                                <Pressable style={styles.closeIcon} onPress={() => setFile(null)}>
                                    <icons name="delete" size={20} color="white" />
                                </Pressable>
                            </View>
                        )
                    }
                    <View style={styles.media}>
                        <Text style={styles.addImageText}>Add to your post</Text>
                        <View style={styles.mediaIcons}>
                            <TouchableOpacity onPress={() => onPick(true)}>
                                <icons name="image" size={30} color={theme.colors.dark} />
                            </TouchableOpacity>
                            
                            <TouchableOpacity onPress={() => onPick(false)}>
                                <icons name="video" size={30} color={theme.colors.dark} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
                <Button 
                    buttonStyle={{height: hp(6.2)}}
                    title={post && post.id? "Update": "Post" }
                    loading={loading}
                    hasShadow={false}
                    onPress={onSubmit}
                />
            </View>
        </ScreenWrapper>
    )
}

export default NewPost

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: wp(4),
        marginBottom: 30,
        gap: 15
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
        marginHorizontal: wp(4)
    },

    cameraIcon: {
        shadowOffset: {width: 0, height},
        shadowOpacity: 0.4,
        shadowRadius: 5,
        elevation: 7
    },

    form: {
        gap: 18,
        marginTop: 20,
    },
    input: {
        flexDirection: 'row',
        borderWidth: 0.4,
        borderColor: theme.colors.text,
        borderRadius: theme.radius.xxl,
        borderCurve: 'continuous',
        padding: 17,
        paddingHorizontal: 20,
        gap: 15
    },

    bio: {
        flexDirection: 'row',
        height: hp(15),
        alignItems: 'flex-start',
        paddingVertical: 15,
    },

    title: {
        color: theme.colors.text,
        fontSize: hp(2.5),
        fontWeight: theme.fonts.bold,
        textAlign: 'center',
    },

    avatarImage: {
        height: hp(4.3),
        width: hp(4.3),
        borderRadius: theme.radius.sm,
        borderCurve: 'continuous',
        borderColor: theme.colors.gray,
        borderWidth: 3
    },

    icons: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10
    },
    listStyle: {
        paddingTop: 20,
        paddingHorizontal: wp(4)
    },
    noPosts: {
        fontSize: hp(2),
        textAlign: 'center',
        color: theme.colors.text
    },

    pill: {
        position: 'absolute',
        right: -10,
        top: -4,
        height: hp(2.2),
        width: hp(2.2),
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        backgroundColor: theme.colors.roseLight
    },
    pillText: {
        color: 'white',
        fontSize: hp(1.2),
        fontWeight: theme.fonts.bold
    },
    media: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1.5,
        padding: 12,
        paddingHorizontal: 18,
        borderRadius: theme.radius.xl,
        borderCurve: 'continuous',
        borderColor: theme.colors.gray
    },
    mediaIcons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15
    },
    addImageText: {
        fontSize: hp(1.9),
        fontWidth: theme.fonts.bold,
    },
    imageIcon: {
        borderRadius: theme.radius.md,
    },
    file: {
        height: hp(30),
        width: '100%',
        borderRadius: theme.radius.xl,
        overflow: 'hidden',
        borderCurve: 'continuous'
    },
    video: {},
    closeIcon: {
        position: 'absolute',
        top: 10,
        right: 10,
        padding: 7,
        borderRadius: 50,
        backgroundColor: 'rgba(255,0,0, 0.6)'
    },
})