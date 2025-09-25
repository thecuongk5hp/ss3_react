import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Heart, MessageCircle, Send } from 'lucide-react-native';

export default function Bai3() {
    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Image
                    source={{ uri: 'https://scontent.fhan17-1.fna.fbcdn.net/v/t39.30808-6/511274193_1060903996239769_5945873770399517288_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeG71hVQ7qK0T9YqXdEoeCldqDFqNBNlUX-oMWo0E2VRf68Ufj2aWPFBLa_OLLNrT2XJAkommqjt_FrIWbOQaU1H&_nc_ohc=3i53HZAxk4kQ7kNvwG5S4fD&_nc_oc=Admsm6hB6j4Dl27P1oJjrAAMjHS2jBGNtnaSr8Xb2fB5o2vD3bwxdObHJzZxHhF5hZs&_nc_zt=23&_nc_ht=scontent.fhan17-1.fna&_nc_gid=kfaRVnT2bHsEvPyFa-c_oA&oh=00_AfawypTWV4DLSIN8PZ4h7xSj4y5UsJgNiLMHS1rMGdFsEQ&oe=68D81534' }}
                    style={styles.avatar}
                />
                <Text style={styles.username}>The Cuong</Text>
            </View>

            {/* Content */}
            <Image
                source={{ uri: 'https://picsum.photos/400/300?random=1' }}
                style={styles.postImage}
            />

            {/* Action Bar */}
            <View style={styles.actionBar}>
                <Heart size={24} color="black" />
                <MessageCircle size={24} color="black" />
                <Send size={24} color="black" />
            </View>

            {/* Description */}
            <Text style={styles.description}>
                Đây là cảnh thiên nhiên đẹp mình chụp 
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 8,
    },
    username: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    postImage: {
        width: '100%',
        height: 200,
        borderRadius: 8,
        marginBottom: 12,
    },
    actionBar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 12,
    },
    description: {
        fontSize: 14,
        color: '#333',
    },
});