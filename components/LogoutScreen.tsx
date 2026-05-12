import React, { useContext } from "react";
import { View, Text, StyleSheet, Button } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "./NavigationContext";
import { useTheme } from "./ThemeContext"; // Imports the theme context
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';
import app from '../firebase-config'; // Imports Firebase instance correctly


const LogoutScreen = () => {
  const { theme } = useTheme(); // Gets the current theme
  const { navigate } = useNavigation();

  const handleLogout = async () => {
    const auth = getAuth();
    try {
      // Signs out the user
      await signOut(auth);

      // Removes user data from AsyncStorage if necessary
      await AsyncStorage.removeItem("user");

      // Navigates back to the login screen
      navigate("Login");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };


  return <LinearGradient colors={theme === 'light' ? ["#1D1D1D", "#3D3D3D", "#FFFFFF"] : ["#FFA6A6", "#FFFFFF"]} style={styles.container}>
    <View style={styles.container}>
      <Text style={styles.textbig}>Are you sure you want to log out? {"\n"} </Text>
      <Button title="Log out" onPress={handleLogout} />
    </View>
  </LinearGradient>

};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  textbig: {
    fontSize: 20,
    textAlign: "center",
  },
});

export default LogoutScreen;
