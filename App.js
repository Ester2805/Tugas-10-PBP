// App.js
import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import LoginScreen from "./LoginScreen";
import MahasiswaScreen from "./MahasiswaScreen";
import PemilihanScreen from "./PemilihanScreen";
import { clearUser } from "./storage";

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [screen, setScreen] = useState("login");

  useEffect(() => {
    setLoadingInitial(false);
  }, []);

  const handleLoginSuccess = (userData) => {
    setCurrentUser(userData);
    setScreen("pemilihan");
  };

  const handleLogout = async () => {
    await clearUser();
    setCurrentUser(null);
    setScreen("login");
  };

  if (loadingInitial) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!currentUser) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  if (screen === "pemilihan") {
    return <PemilihanScreen onContinue={() => setScreen("mahasiswa")} onLogout={handleLogout} />;
  }

  return <MahasiswaScreen onLogout={handleLogout} />;
};

export default App;
