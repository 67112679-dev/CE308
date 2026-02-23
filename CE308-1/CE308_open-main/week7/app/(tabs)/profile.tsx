import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function ProfileScreen() {
    return (
        <View style={styles.container}>
            {/* Header ด้านบน */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Profile</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* วงกลม Avatar สีเทา */}
                <View style={styles.avatarCircle} />

                {/* ชื่อและอีเมล */}
                <View style={styles.infoContainer}>
                    <Text style={styles.name}>HRM Agent-AI</Text>
                    <Text style={styles.email}>HRM_agent-ai@example.com</Text>
                </View>
            </ScrollView>

            {/* แถบสีส้มด้านล่างสุด (ตามที่ปรากฏในขอบรูป) */}
            <View style={styles.bottomOrangeBar} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF', // พื้นหลังหลักเป็นสีขาวตามรูป
    },
    header: {
        paddingTop: 50,
        paddingHorizontal: 20,
        paddingBottom: 15,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: -50, // ดึงขึ้นเพื่อให้กึ่งกลางหน้าจอพอดี
    },
    avatarCircle: {
        width: 130,
        height: 130,
        borderRadius: 65,
        backgroundColor: '#E0E0E0', // สีเทาอ่อนเหมือนในรูป
        marginBottom: 20,
    },
    infoContainer: {
        alignItems: 'center',
    },
    name: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 5,
    },
    email: {
        fontSize: 16,
        color: '#999',
    },
    // ส่วนที่เพิ่มเข้ามา: แถบสีส้มด้านล่างสุด
    bottomOrangeBar: {
        height: 10,
        backgroundColor: '#D97706', // สีส้มเข้มตามขอบล่างในรูป
        width: '100%',
    },
});