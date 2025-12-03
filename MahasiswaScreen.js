// MahasiswaScreen.js
import React, { useEffect, useState } from "react";
import { SafeAreaView, View, Text, FlatList, ActivityIndicator, Button, StyleSheet } from "react-native";
import { collection, getDocs } from "firebase/firestore/lite";
import { db } from "./firebaseConfig";
import { clearUser } from "./storage";

const MahasiswaScreen = ({ onLogout }) => {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMahasiswa = async () => {
    try {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, "mahasiswa"));
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setMahasiswa(data);
    } catch (error) {
      console.log("Error fetch mahasiswa:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMahasiswa();
  }, []);

  const handleLogout = async () => {
    await clearUser();       // hapus dari storage
    onLogout();        // kasih tahu App untuk balik ke login
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.nama}>{item.nama}</Text>
      <Text>NIM: {item.nim}</Text>
      <Text>Prodi: {item.prodi}</Text>
      {item.angkatan && <Text>Angkatan: {item.angkatan}</Text>}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Data Mahasiswa</Text>
        <Button title="Logout" onPress={handleLogout} />
      </View>

      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={mahasiswa}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginBottom: 10,
  },
  nama: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
});

export default MahasiswaScreen;
