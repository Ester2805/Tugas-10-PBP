import React, { useState } from "react";
import { SafeAreaView, View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, Button } from "react-native";

const kandidatList = [
  {
    id: "01",
    nama: "Raka Pratama",
    visi: "Mewujudkan himpunan yang inklusif dan inovatif.",
    misi: ["Meningkatkan kolaborasi antar divisi", "Membuka ruang aspirasi mahasiswa", "Mengadakan program pengembangan diri"],
  },
  {
    id: "02",
    nama: "Sinta Lestari",
    visi: "Himpunan progresif yang berdampak nyata.",
    misi: ["Menghadirkan seminar karier", "Mengoptimalkan media informasi", "Memperkuat jejaring alumni"],
  },
  {
    id: "03",
    nama: "Dimas Ramadhan",
    visi: "Himpunan berdaya, mahasiswa berjaya.",
    misi: ["Digitalisasi administrasi", "Program mentorship", "Membangun inkubator kewirausahaan"],
  },
];

const PemilihanScreen = ({ onContinue, onLogout }) => {
  const [pilihan, setPilihan] = useState(null);

  const handlePilih = (kandidat) => {
    setPilihan(kandidat.id);
    Alert.alert("Terima kasih!", `Kamu memilih ${kandidat.nama} sebagai Ketua Himpunan.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Pemilihan Ketua Himpunan</Text>
        <Button title="Logout" onPress={onLogout} />
      </View>

      <FlatList
        data={kandidatList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const terpilih = pilihan === item.id;
          return (
            <View style={[styles.card, terpilih && styles.cardSelected]}>
              <Text style={styles.nama}>{item.nama}</Text>
              <Text style={styles.label}>Visi:</Text>
              <Text style={styles.text}>{item.visi}</Text>
              <Text style={styles.label}>Misi:</Text>
              {item.misi.map((misiItem, index) => (
                <Text style={styles.text} key={index}>
                  • {misiItem}
                </Text>
              ))}
              <TouchableOpacity style={styles.button} onPress={() => handlePilih(item)}>
                <Text style={styles.buttonText}>{terpilih ? "Terpilih" : "Pilih Kandidat"}</Text>
              </TouchableOpacity>
            </View>
          );
        }}
        contentContainerStyle={{ paddingBottom: 32 }}
      />

      <TouchableOpacity
        style={[styles.nextButton, !pilihan && styles.buttonDisabled]}
        disabled={!pilihan}
        onPress={onContinue}
      >
        <Text style={styles.nextText}>Lihat Data Mahasiswa</Text>
      </TouchableOpacity>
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
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  cardSelected: {
    borderColor: "#3b82f6",
    backgroundColor: "#e0edff",
  },
  nama: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  label: {
    fontWeight: "600",
    marginTop: 4,
  },
  text: {
    marginLeft: 4,
  },
  button: {
    marginTop: 10,
    backgroundColor: "#3b82f6",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  nextButton: {
    backgroundColor: "#10b981",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  nextText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonDisabled: {
    backgroundColor: "#94a3b8",
  },
});

export default PemilihanScreen;
