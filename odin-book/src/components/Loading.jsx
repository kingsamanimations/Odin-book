import { StyleSheet, View, Text } from 'react-native'
import react from 'react'

const Loading = ({size="large", color=theme.colors.primary}) => {
    const router = useRouter();
    return (
        <View style={{ justifyConent: 'center', alignItems: 'center'}}>
            
            <ActivityIndicator size={size} color={color} />
        </View>
    )
}

export default Loading

const styles = StyleSheet.create({})