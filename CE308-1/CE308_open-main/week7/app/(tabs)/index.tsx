import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; // เพิ่มไอคอนลูกศร

const products = [
  { id: '1', name: 'iPhone 15', price: '32,900' },
  { id: '2', name: 'iPad Air', price: '23,900' },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Header ส่วนหัวข้อ Market */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Market</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {products.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => {
              router.push({
                pathname: '/details',
                params: { 
                  id: item.id, 
                  name: item.name, 
                  price: item.price 
                }
              });
            }}
            style={styles.productCard}
          >
            <View style={styles.cardInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.price}>฿{item.price}</Text>
            </View>
            
            {/* ไอคอนลูกศรด้านขวา */}
            <Ionicons name="chevron-forward" size={20} color="#D1D5DB" />
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6', // พื้นหลังสีเทาอ่อนตามรูป
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#374151',
  },
  scrollContent: {
    padding: 16,
    gap: 12,
  },
  productCard: {
    flexDirection: 'row', // จัดเรียงแนวนอน (ข้อความ กับ ลูกศร)
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16, // ขอบมนมากขึ้นตามรูป
    // การตั้งค่าเงา (Shadow)
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  cardInfo: {
    flex: 1, // ให้ข้อมูลกินพื้นที่ทางซ้ายทั้งหมด
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  price: {
    fontSize: 16,
    color: '#F97316', // สีส้มตามรูปตัวอย่าง
    fontWeight: '600',
  },
});