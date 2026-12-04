import { View, Text, Loading } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import ScreenWrapper from '../components/ScreenWrapper';
import { hp, wp } from '../helpers/common'

const index = () => {
    const router = useRouter();
    return (
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
            <Loading />
        </View>
    )
}

export default index