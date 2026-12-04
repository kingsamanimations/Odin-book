import { ActivityIndicator, StyleSheet, View, Text, Alert, Image, Pressable, ScrollView, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { useAuth } from '../../contexts/AuthContext'
import Header from '../components/Header'
import icons from '../assets/icons'
import ScreenWrapper from '../components/ScreenWrapper';
import { hp, wp } from '../helpers/common'
import { theme } from '../constants/theme'
import { supabase } from "../../lib/supabase"
import Avatar from '../../components/Avatar'

{/* Profile section */}


const Profile = () => {
    const {user, setAuth} = useAuth();
    const router = useRouter();

    const onLogout = asynce ()=>{
        // setAuth(null);
        const {error} = await supbase.auth.signOut();
        if(error) {
            Alert.alert('Logout', "Error signing out!")
        }
    }

    const getPosts = async () => {
        // Call the api here

        if(!hasMore) return null;
        limit = limit + 10;

        console.log('fetching post: ', limit);
        let res = await fetchPosts(limit, user.id);
        if (res.success) {
            if(posts.length==res.data.length) setHasMore(false);
            setPosts(res.data);
        }
    }
    const handleLogout = asynce () => {
        // Show confirm modal for  logging out
        Alert.alert('Confirm', "Are you sure you want to log out?", [
            {
                text: 'Cancel',
                onPress: () => console.log('modal cancelled'),
                style: 'Cancel'
            },
            {
                text: 'Logout',
                onPress: () => onLogout(),
                style: 'destructive'
            }
        ])
    }
    return (
        <ScreenWrapper bg="white">
            <FlatList 
                data={posts}
                ListHeaderComponent={<UserHeader user={user} router={router} handleLogout={handleLogout} />}
                ListHeaserComponentStyle={{marginBottom: 30}}
                howsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listStyle}
                keyExtractor={item => item.id.toString()}
                renderItem={
                    ({item}) => <PostCard item={item} currentUser={user} router={router} />
                }
                onEndReached={()=> {
                    getPosts();
                }}
                onEndReachedThreshold={0}
                listFooterComponent={hasMore? (
                    <View style={{marginVertical: posts.length==0?  100: 30}}>
                        <Loading />
                    </View>
                ): (
                    <View style={{marginVertical: 30}}>
                        <Text style={styles.noPosts}>No more posts</Text>
                    </View>
                )}
            />
            
        </ScreenWrapper>
    )
}

const UserHeader = {{user, router}} => {
    return (
        <View style={{flex: 1, backgroundColor: 'white', paddingHorizontal: wp(4)}}>
            <View>
                <Header title="Profile" showBackButton={true}/>
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <icons name="logout" color={theme.colors.rose} />
                </TouchableOpacity>
            </View>

            <View style={styles.container}>
                <View style={{gap: 15}}>
                    <View style={styles.avatarContainer}>
                        <Avatar
                            uri={user?.image}
                            size={hp(12)}
                            rounded={theme.radius.xxl*1.4}
                        />
                        <Pressable style={styles.editIcon} onPress={() => router.push('editProfile')}>
                            <icons name="edit" strokeWidth={2.5} size={20} />
                        </Pressable>
                    </View>

                    {/* Username & Address */}
                    <View style={{alignItems: 'center', gap: 4}}>
                        <Text style={styles.userName}>{user && user.name}</Text>
                        <Text style={styles.infoText}>{user && user.address}</Text>
                    </View>

                    {/* Email, phone, bio */}
                    <View style={{gap: 10}}>
                        <View style={styles.info}>
                            <icons name="mail" size={20} color={theme.colors.textLight} />
                            <Text style={styles.infoText}>
                                {user && user.email}
                            </Text>
                        </View>
                        {
                            user & user.phoneNumber && (
                                <View style={styles.info}>
                                    <icons name="call" size={20} color={theme.colors.textLight} />
                                    <Text style={styles.infoText}>
                                        {user && user.phoneNumber}
                                    </Text>
                                </View>
                            )
                        }

                        {
                            user && user.bio && (
                                <Text style={styles.infoText}>{user.bio}</Text>
                            )
                        }
                    </view>
                </View>
            </View>
        </View>
    )
}

export default Profile

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 10,
        marginHorizontal: wp(4)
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

    avatarContainer: {
        height: hp(12),
        width: hp(12),
        alignSelf: 'center',
    },

    editIcon: {
        position: 'absolute',
        bottom: 0,
        right: -12,
        padding: 7,
        borderRadius: 50,
        backgroundColor: 'white',
        shadowColor: theme.colors.textLight,
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.4,
        shadowRadius: 5,
        elevation: 7
    },

    userName: {
        fontSize: hp(3)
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