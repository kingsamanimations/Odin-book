import { ActivityIndicator, StyleSheet, View, Text, Alert, Image, Pressable, ScrollView, TouchableOpacity, View } from 'react-native'
import React, {useEffect, useState} from 'react'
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
import  {fetchNotifications} from '../../contexts/AuthContext';

const Notifications = () => {
    const router = useRouter();
    const [notifications, setNotifications] = useState([]);
    const {user} = useAuth();

    useEffect(() => {
        getNotifications();
    }, []);

    const getNotifications = async () => {
        let res = await fetchNotifications(user.id);
        if(res.success) setNotifications(res.data);
    }
    return (
        <ScreenWrapper style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <View style={styles.container}>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listStyle}>
                    {
                        notifications.map(item=> {
                            return (
                                <NotificationItem
                                    item={item}
                                    key={item?.id}
                                    router={router}
                                />
                            )
                        })
                    }
                </ScrollView>
            </View>
        </ScreenWrapper>
    )
}

export default Notifications

const styles = StyleSheet.create({
    container:{
        flex: 1,
        paddingHorizontal: wp(4),
    },
    listStyle: {
        paddingVertical: 20,
        gap: 10
    },
    noData: {
        fontSize: hp(1.8),
        fontWeight: theme.fonts.medium,
        color: theme.colors.text,
        textAlign: 'center',
    }
})