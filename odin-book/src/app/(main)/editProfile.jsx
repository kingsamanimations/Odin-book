import { ActivityIndicator, StyleSheet, View, Text, Alert, Image, Pressable, ScrollView, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import ScreenWrapper from '../components/ScreenWrapper';
import { hp, wp } from '../helpers/common'
import { theme } from '../../constants/theme'
import Icon from '../../assets/icons'
import icons from '../../assets/Home'
import { useRouter } from 'expo-router'
import Avatar from '../../components/Avatar'
import { useAuth } from '../../contexts/AuthContext'
import { getUserImageSrc } from '../../services/imageService'
import { getUserData } from '../../services/userService'
import { updateUser } from '../../services/userService'
import * as ImagePicker from 'expo-image-picker';


// Editing profile
const editProfile = () => {

    const {user: currentUser, setUserData} = useAuth();
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const {user} = useAuth();

    const [user, setUser] = useState({
        name: '',
        phoneNumber: '',
        image: null,
        bio: '',
        address: ''
    });

    useEffect(() => {
        if(currentUser) {
            setUser({
                name: currentUser.name || '',
                phoneNumber: currentUser.phoneNumber || '',
                image: currentUser.image || null,
                address: currentUser.address || '',
                bio: currentUser.bio || '',
            });
        }
    }, [currentUser])

    // For picking images from device
    const onPickImage = async () => {

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.7,
        });

        if (!result.canceled) {
            setImagee({...user, image: result.assets[0]});
        }
    }

    const onSubmit  = async () => {
        let userData = {..user};
        let { name, phoneNumber, address, image, bio} = userData;
        
        if(!name || !phoneNumber || !address || !bio || !image) {
            Alert.alert('Profile', "Please fill all the fields");
            return;
        }
        setLoading(true);

        if(typeof image == 'object') {
            // Upload Image
            let imageRes = await uploadFile('profiles', image?.url, true);
            if(imageRes.success) userData.image = imageRes.data;
            else userData.image = null;
        }

        // Update the user
        const res = await updateUser(currentUser?.id, userData);
        setLoading(false);
        
        if(res.success) {
            setUserData({...currentUser, ...userData});
            router.back();
        }
    }

    let imageSource = user.image && typeof user.image == 'object' ? user.image.uri : getUserImageSrc(user.image);
    return (
        <ScreenWrapper bg="white">
            <View style={styles.container}>
                <ScrollView style={{flex: 1}}>
                    <Header title="Edit Profile" />

                    {/* form */}
                    <View style={styles.form}>
                        <View style={styles.avatarContainer}>
                            <Image source={imageSource} style={styles.avatar} />
                            <Pressable style={styles.cameraIcon} onPress={onPickImage}>
                                <Icon name="camera" size={20} strokeWidth={2.5} />
                            </Pressable>
                        </View>
                        <Text style={{fontSize: hp(1,5), color: theme.colors.text}}>
                            Please fill your profile details
                        </Text>
                        <Input
                            icon={<Icon name="user" /> }
                            placeholder='Enter your name'
                            value={user.name}
                            onChangeText={value => setUser({..user, name: value})} 
                        />
                        <Input
                            icon={<Icon name="call" /> }
                            placeholder='Enter your phone Number'
                            value={user.name}
                            onChangeText={value => setUser({..user, phoneNumber: value})} 
                        />
                        <Input
                            icon={<Icon name="location" /> }
                            placeholder='Enter your address'
                            value={user.name}
                            onChangeText={value => setUser({..user, location: value})} 
                        />
                        <Input
                            placeholder='Enter your bio'
                            value={user.name}
                            multiline={true}
                            containerStyle={styles.bio}
                            onChangeText={value => setUser({..user, bio: value})} 
                        />

                        <Button title="Update" loading={loading} onPress={onSubmit} />
                    </View>
                </ScrollView>
            </View>
        </ScreenWrapper>
    )
}

export default editProfile

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: wp(4)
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
        fontSize: hp(3.2),
        fontWeight: theme.fonts.bold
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
    }
})