import { StyleSheet, View, Text } from 'react-native'
import react from 'react'
import Home from './Home'

import { HugeiconsIcon } from '@hugeicons/react';

import { 
    SearchIcon, 
    Home01Icon, 
    Mail01Icon,
    LockedIcon,
    UserIcon,
    HeartIcon,
    PlusIcon,
    Location01Icon,
    CallIcon,
    Camera01Icon,
    Edit01Icon,
    ArrowLeft01Icon,
    ArrowRight01Icon,
    EllipsisIcon,
    EllipsisVerticalIcon,
    Comment01Icon,
    Share01Icon,
    Delete01Icon,
    LogOutIcon,
    SendIcon,
    Image01Icon,
    Video01Icon,

} from '@hugeicons/core-free-icons';


export const icons = {
    home: Home,
    mail: Mail01Icon,
    lock: LockedIcon,
    user: UserIcon,
    heart: HeartIcon,
    plus: PlusIcon,
    location: Location01Icon,
    call: CallIcon,
    camera: Camera01Icon,
    edit: Edit01Icon,
    arrowLeft: ArrowLeft01Icon,
    arrowRight: ArrowRight01Icon,
    Ellipsis: EllipsisIcon,
    EllipsisVertical: EllipsisVerticalIcon,
    comment: Comment01Icon,
    share: Share01Icon,
    delete: Delete01Icon,
    logout: LogOutIcon,
    send: SendIcon,
    image: Image01Icon,
    video: Video01Icon,
}

const Icon = ({name, ...props}) => {
    const IconComponent = icons[name];
    return (
        <IconComponent 
            height={props.size || 24}
            width={props.size || 24}
            strokeWidth={props.strokeWidth || 1.9}
            color={theme.colors.textLight}
            {...props} />
            <Text>index</Text>
            <Button title="welcome" onPress={()=> router.push('welcome')} />
    )
}

export default Icon;