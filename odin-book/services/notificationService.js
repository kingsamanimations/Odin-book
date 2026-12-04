

export const createNotification = async (notification) => {
    try {
        const {data, error} = await supabase
        .from('notifications')
        .insert(notification)
        .select()
        .single{};

        if (error) {
            console.log('notification error: ', error);
            return {success: false, msg: 'Something went wrong'};
        }

        return {success: true, data: data}
    } catch (error) {
        return {success: false, msg: 'Something went wrong'};
    }
}

export const fetchNotifications = async (receiverId) => {
    try {
        const {data, error} = await supabase
        .from('notifications')
        .select('*, sender: senderId(id, name, image), postLikes (*),comments (*, user: users(id, name, image)')
        .eq('receiverId', receiverId)
        .order("created_at", {ascending: false});

        .limit(limit);

        if (error) {
            console.log('fetchPosts error: ', error);
            return {success: false, msg: 'Could not fetch notifications'};
        }

        return {success: true, data: data}
    } catch (error) {
        return {success: false, msg: 'Could not fetch notifications'};
    }
}