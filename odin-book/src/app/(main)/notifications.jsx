import { StyleSheet, View, Text } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import ScreenWrapper from '../components/ScreenWrapper';
import ( hp, wp ) from '../helpers/common'

const Notifications = () => {
    const router = useRouter();
    return (
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <Loading />
        </View>
    )
}

export default Notifications

const styles = StyleSheet.create({})