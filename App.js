
import React, { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [savedText, setSavedText] = useState('');

  const handleSave = () => {
    if (inputText.trim() !== '') {
      setSavedText(inputText.trim());
    }
  };

  const handleClear = () => {
    setInputText('');
    setSavedText('');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '' }}>
      <Text style={{ fontSize: 26, fontWeight: 'bold', textAlign: 'center', color: '#D99A00', marginBottom: 24 }}>
        Ghi nhớ nhanh
      </Text>

      <TextInput
        value={inputText}
        onChangeText={setInputText}
        placeholder="Nhập nội dung cần ghi nhớ..."
        multiline
        style={{ borderWidth: 1, borderColor: '', borderRadius: 10, padding: 12, minHeight: 100, backgroundColor: 'white', marginBottom: 16, textAlignVertical: 'top' }}
      />

      <Pressable onPress={handleSave} style={{ backgroundColor: '#EAB308', padding: 14, borderRadius: 10, alignItems: 'center', marginBottom: 10 }}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Lưu</Text>
      </Pressable>

      <Pressable onPress={handleClear} style={{ backgroundColor: '#FDE68A', padding: 14, borderRadius: 10, alignItems: 'center', marginBottom: 20 }}>
        <Text style={{ color: '#854D0E', fontWeight: 'bold' }}>Xóa</Text>
      </Pressable>

      <View style={{ backgroundColor: 'white', borderWidth: 1, borderColor: '', borderRadius: 10, padding: 16 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', color: '' }}>Kết quả:</Text>
        <Text style={{ marginTop: 10, color: '' }}>
          {savedText ? `Nội dung đã lưu: ${savedText}` : 'Chưa lưu nội dung'}
        </Text>
      </View>
    </View>
  );
}
