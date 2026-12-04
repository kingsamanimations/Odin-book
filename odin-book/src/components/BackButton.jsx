import { Pressable, StyleSheet, View, Text } from 'react-native'
import react from 'react'
import { stack } from 'expo-router'
import icons from '../assets/index'
import { theme } from '../constants/theme'

const BackButton = ({size = 26}) => {
    const router = useRouter();
    return (
        <Pressable onPress={() => router.back()} style={styles.button}>
            <icons name="arrowLeft" strokeWidth={2.5} size={size} color={theme.colors.text} />
        </Pressable>
    )
}

export default BackButton

const styles = StyleSheet.create({
    button:{
        alignSelf: 'flex-start',
        padding: 5,
        borderRadius: theme.radius.sm,
        backgroundColor: 'rgba(0,0,0,0.07)'
    }
})