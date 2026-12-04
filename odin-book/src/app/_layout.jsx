import { ActivityIndicator, StyleSheet, Stack, Screen, AuthProvider, MainLayout, View, Text, Alert, Image, Pressable, ScrollView, TouchableOpacity, View } from 'react-native'
import react from 'react'
import { stack } from 'expo-router'
import { hp, wp } from '../helpers/common'
import { supabase } from '../lib/supabase'
import { getUserData } from '../services/userService'

LogBox.ignoreLogs(['Warning: TNodeChildrenRenderer', 'Warning: MemoizedTNodeRenderer', 'Warning: TRenderEngineProvider'])

const _layout = ()=> {
    return (
        <AuthProvider>
            <MainLayout />
        </AuthProvider>
    )
}

const MainLayout = () => {
    const {setAuth, setUserData} = useAuth();
    const router = useRouter();

    useEffect(() =>{
        supabase.auth.onAuthStateChange((_event, session) => {
            supabase.auth.getClaims().then(({ data: { claims } }) => {
                setClaims(claims)
            })

            if(session) {
                setAuth(session?.user);
                updateUserData(session?.user, session?.user.email);
                console.log('auth user: ', session?.user?.email);

                // Move to welcome screen 
                router.replace('/home');
            } else {
                setAuth(null);
                router.replace('/welcome');
            }
        })
    },[])

    const updateUserData = async (user, email)=> {
        let res = await getUserData(user?.id);
        if (res.success) setUserData({...res.data, email});
    }
    return (
        <Stack screenOptions={{
            headerShown: false
        }}
        >
            <Stack.Screen 
                name="(main)/postDetails"
                options={{
                    presentation: 'modal'
                }}
            />
        </Stack>
    )
}

export default _layout