import { StyleSheet, View, Text, Image } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import ScreenWrapper from '../components/ScreenWrapper';
import { hp, wp } from '../helpers/common'
import { getUserImageSrc } from "../services/imageService";

const Avatar = ({
    url,
    size=hp(4.5),
    rounded=theme.radius.md,
    style={styles.container}
}) => {
    const router = useRouter();
    return (
        <Image
            style={[styles.avatar, {height: size, width: size, borderRadius: rounded}, style]}
            source={{getUserImageSrc(uri)}}
            placeholder={{ blurhash }}
            contentFit="cover"
            transition={100}
        />
    )
}

export default Avatar

const styles = StyleSheet.create({
    avatar: {
        borderCurve: 'continuous',
        borderColor: theme.colors.darkLight,
        borderWidth: 1
    }
})