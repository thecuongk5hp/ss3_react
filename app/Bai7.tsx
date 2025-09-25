
import React from 'react';
import { View, Text, TextInput, Button, StyleSheet, Image } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, CONTAINER_STYLES } from '../styles/GlobalStyles';

export default function Bai7() {
    return (
        <View style={CONTAINER_STYLES.container}>
            <Text style={styles.title}>Đăng nhập</Text>

            <Image
                source={{
                    uri: 'https://rikkei.edu.vn/wp-content/uploads/2024/12/logo-rikkei2.png',
                }}
                style={styles.logo}
                resizeMode="contain"
            />
            <TextInput
                placeholder="Tên đăng nhập"
                style={styles.input}
            />

            <TextInput
                placeholder="Mật khẩu"
                secureTextEntry
                style={styles.input}
            />

            <Button title="Đăng nhập" onPress={() => { }} color={COLORS.primary} />
        </View>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: FONT_SIZES.title,
        color: COLORS.text,
        textAlign: 'center',
        marginBottom: SPACING.lg,
    },
    logo: {
        width: 120,
        height: 120,
        alignSelf: 'center',
        marginBottom: SPACING.lg,
    },
    input: {
        borderWidth: 1,
        borderColor: COLORS.secondary,
        padding: SPACING.sm,
        marginBottom: SPACING.md,
        fontSize: FONT_SIZES.medium,
        borderRadius: 4,
    },
});