import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native';

export default function Index() {
  // 將狀態改為陣列，用來儲存多張照片的 URI
  const [images, setImages] = useState<string[]>([]);

  // 輔助函式：處理照片加入陣列的邏輯
  const addImage = (uri: string) => {
    setImages((prevImages) => [...prevImages, uri]);
  };

  // --- 1. 從相簿選取照片 ---
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('權限不足', '我們需要讀取相簿的權限。');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7, // 稍微降低畫質以節省記憶體
    });

    if (!result.canceled) {
      addImage(result.assets[0].uri);
    }
  };

  // --- 2. 使用相機拍照 ---
  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('權限不足', '我們需要相機權限。');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      addImage(result.assets[0].uri);
    }
  };

  // --- 3. 移除特定照片 ---
  const removeImage = (index: number) => {
    setImages((prevImages) => prevImages.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>已上傳照片 ({images.length})</Text>

      {/* 照片預覽區域：使用 ScrollView 讓多張照片可以捲動 */}
      <View style={styles.previewSection}>
        {images.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
            {images.map((uri, index) => (
              <View key={index} style={styles.imageWrapper}>
                <Image source={{ uri }} style={styles.image} />
                <TouchableOpacity 
                  style={styles.deleteBadge} 
                  onPress={() => removeImage(index)}
                >
                  <Text style={styles.deleteBadgeText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>尚未上傳任何照片</Text>
          </View>
        )}
      </View>

      {/* 操作按鈕 */}
      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.button} onPress={pickImage}>
          <Text style={styles.buttonText}>＋ 從相簿加入</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.cameraButton]} onPress={takePhoto}>
          <Text style={styles.buttonText}>📸 開啟相機拍照</Text>
        </TouchableOpacity>

        {images.length > 0 && (
          <TouchableOpacity onPress={() => setImages([])}>
            <Text style={styles.clearAllText}>清空全部</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  previewSection: {
    height: 180,
    width: '100%',
    backgroundColor: '#f9f9f9',
    justifyContent: 'center',
    marginBottom: 40,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  imageWrapper: {
    width: 120,
    height: 120,
    marginRight: 15,
    borderRadius: 10,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  deleteBadge: {
    position: 'absolute',
    top: -10,
    right: -10,
    backgroundColor: 'rgba(255, 59, 48, 0.9)',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#ccc',
    fontSize: 16,
  },
  buttonGroup: {
    width: '100%',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 15,
    width: '85%',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  cameraButton: {
    backgroundColor: '#5856D6',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  clearAllText: {
    color: '#FF3B30',
    marginTop: 10,
    fontSize: 16,
  },
});