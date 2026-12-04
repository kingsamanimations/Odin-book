import { ActivityIndicator, StyleSheet, View, Text, Alert, Image, Pressable, ScrollView, TouchableOpacity, View } from 'react-native'
import React, {useEffect, useState} from 'react'
import ScreenWrapper from '../../components/ScreenWrapper'
import Header from '../../components/Header'
import  Avatar  from "./Avatar";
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
import moment from 'moment'

// Displaying Notifications
const Notifications = ({item, router}) => {
    const handleClick = () => {
        // Open post details
        let {postId, commentId} = JSON.Parse(item?.data);
        router.push({pathname: 'postDetails', params: {postId, commentId}})
    }

    const createdAt = moment(item?.created_at).format('MM d');
    return (
        <TouchableOpacity style={styles.container} onPress={handleClick}>
            <Avatar 
                uri={item?.sender?.image}
                size={hp(5)}
            />
            <View style={styles.nameTitle}>
                <Text style={styles.text}>
                    {
                        item?.sender?.name
                    }
                </Text>
                <Text style={[styles.text, {color: theme.colors.textDark}]}>
                    {
                        item?.title
                    }
                </Text>
            </View>

            <Text style={[styles.text, {color: theme.colors.textLight}]}>
                {
                    createdAt
                }
            </Text>
        </TouchableOpacity>
    )
}

export default Notifications

const styles = StyleSheet.create({
    container: {
        flex; 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        backgroundColor: 'white',
        borderWidth: 0.5,
        borderColor: theme.colors.darkLight,
        padding: 15,
        borderRadius: theme.radius.xxl,
        borderCurve: 'continuous'
    },
    nameTitle: {
        flex: 1,
        gap: 2,
    },
    text: {
        fontSize: hp(1.6),
        fontWeight: theme.fonts.medium,
        color: theme.colors.text,
    }
})