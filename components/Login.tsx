import React, { useState, useEffect } from "react";
import { Box, VStack, FormControl, Input, Button, ButtonText, FormControlErrorIcon, FormControlErrorText, InputField, Text } from "@gluestack-ui/themed";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, TouchableOpacity, Animated, Alert } from "react-native";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
import { useNavigation } from "./NavigationContext";
import app from '../firebase-config'; // Import Firebase instance successfully
import { useTheme } from "./ThemeContext"; // Topic context matters

// Initializing Firebase Auth with AsyncStorage as persistence
const Login: React.FC = () => {
  const { navigate } = useNavigation();
  const { theme } = useTheme(); // Gets the current theme

  const [authError, setAuthError] = useState(null);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const regex_email = /[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)@[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)[.][a-zA-Z]{2,5}/;

  const isStrongPassword = (password: string) =>
    /[0-9]/.test(password) &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[^0-9A-Za-z]/.test(password) &&
    password.length >= 8 &&
    password.length <= 32;

  const [logoAnimation] = useState(new Animated.Value(0));
  const [textAnimation] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(logoAnimation, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(textAnimation, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
    const checkAuthStatus = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        if (storedUser) {
          // If there is a user stored in AsyncStorage, convert it from JSON string to object
          const parsedUser = JSON.parse(storedUser);
          // Then check if the user retrieved from AsyncStorage matches the authenticated user
          const auth = getAuth();
          const unsubscribe = onAuthStateChanged(auth, (user) => {
            console.log("User authentication status:", user);
            if (user && user.uid === parsedUser.uid) {
              // If the user is authenticated and matches the recovered user, navigate to the home screen
              navigate("Start");
            }
          });
          // Makes sure to clean the listener when removing the component
          return unsubscribe;
        }
      } catch (error) {
        console.error("Error checking authentication status:", error);
      }
    };

    checkAuthStatus();
  }, []);





  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    // Check email
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (regex_email.test(formData.email)) {
      newErrors.email = "The email is not valid";
    }

    // Verify the password
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (isStrongPassword(formData.password)) {
      newErrors.password = "Password is invalid";
    }

    setErrors(newErrors);
    console.log("Errores en validate():", newErrors); // Log errors for debugging
    return Object.keys(newErrors).length === 0;
  };


  const handleLogin = async () => {
    if (validate()) {
      const auth = getAuth();
      try {
        const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
        const user = userCredential.user;

        console.log("Successful login:", user);

        // Save user information to AsyncStorage
        await AsyncStorage.setItem("user", JSON.stringify(user));

        // Reset the form
        setFormData({ email: "", password: "" });

        // Clean authentication errors
        setAuthError(null);
        navigate("Start");

      } catch (error) {
        console.error("Login failed:", error);

        // Show the error using Alert
        Alert.alert("Login failed", error.message);

        // Update authError status
        setAuthError(error.message);
      }
    } else {
      console.log("Invalid form:", errors);
    }
  };

  const handleRegister = async () => {
    if (validate()) {
      const auth = getAuth();
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password); // Create the user
        const user = userCredential.user;
        await AsyncStorage.setItem("user", JSON.stringify(user));
        setFormData({ email: "", password: "" });
        setAuthError(null);
        navigate("Start");
      } catch (error) {
        console.error("Registration error:", error);
        Alert.alert("Registration error", error.message);
        setAuthError(error.message);
      }
    }
  };


  return (
    <LinearGradient colors={theme === 'light' ? ["#1D1D1D", "#3D3D3D", "#FFFFFF"] : ["#FFA6A6", "#FFFFFF"]} style={styles.container}>
      <Box style={styles.box}>
        <Box style={styles.logoContainer}>
          <Animated.Image
            source={require("../images/Logo.png")}
            style={[
              styles.logo,
              { opacity: logoAnimation, },
            ]}
          />
        </Box>
        <VStack space="lg" padding="lg">
          <Box style={styles.boxgen}>
            <Animated.Text
              style={[
                styles.text,
                { opacity: textAnimation, },
              ]}
            >
              CLOTHES{"\n"}SHOP
            </Animated.Text>

            <FormControl isInvalid={!!errors.email}>
              <Input style={[styles.input, { borderColor: "#E3E3E3" }]} backgroundColor={theme === 'light' ? 'transparent' : '#8A8A8A'}>
                <InputField
                  type="text"
                  placeholder="Email"
                  placeholderTextColor="#FFFFFF"
                  onChangeText={(value) =>
                    setFormData({ ...formData, email: value })
                  }
                />
              </Input>
              {!!errors.email && (
                <>
                  <FormControlErrorIcon name="alert-circle" />
                  <FormControlErrorText>{errors.email}</FormControlErrorText>
                </>
              )}
            </FormControl>

            <FormControl isInvalid={!!errors.password}>
              <Input style={[styles.input, { borderColor: "#E3E3E3" }]} backgroundColor={theme === 'light' ? 'transparent' : '#8A8A8A'}>
                <InputField
                  type="password"
                  placeholder="Password"
                  placeholderTextColor="#FFFFFF"
                  backgroundColor="transparent"
                  onChangeText={(value) =>
                    setFormData({ ...formData, password: value })
                  }
                />
              </Input>

              {!!errors.password && (
                <>
                  <FormControlErrorIcon name="alert-circle" />
                  <FormControlErrorText>{errors.password}</FormControlErrorText>
                </>
              )}
            </FormControl>

            <Button onPress={handleLogin} style={styles.button}>
              <ButtonText color="#FFFFFF">Login</ButtonText>
            </Button>

            <TouchableOpacity onPress={handleRegister}>
              <Text style={styles.register}>Register</Text>
            </TouchableOpacity>
            <Text style={styles.regiunder}>If you do not have a profile, click here after filling out the fields</Text>
          </Box>
        </VStack>
      </Box>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    padding: 16,
    position: "relative", // Adds relative positioning to the main container
  },
  box: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%", // Ensures width takes up all available space
    // borderWidth: 2, // Adds a border to the container
    // borderColor: "red", // Sets border color
  },
  boxgen: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%", // Ensures width takes up all available space
    paddingTop: 300,
    bottom: 0, // Positions the box at the bottom of its container
    // borderWidth: 2, // Adds a border to the container
    // borderColor: "pink", // Sets border color
  },
  logoContainer: {
    alignItems: "center",
    position: "absolute", // Adds absolute positioning to the logo container
    top: 30, // Places the logo at the top
    //left: -25, // Places the logo at the left
    zIndex: -1, // Ensures the logo is above other elements
  },
  logo: {
    width: 250, // Redefines logo size as needed
    height: 170, // Redefines logo size as needed
    // borderWidth: 2, // Adds a border to the logo
    // borderColor: "blue", // Sets border color
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 1,
    marginBottom: 10,
    width: 268, // Adjusts input fields width to 100%
    height: 30,
    maxWidth: 300, // Sets a maximum width to maintain design
    //borderColor: "green", // Sets border color
  },
  button: {
    backgroundColor: "#004282",
    borderColor: "#004282",
    borderWidth: 3,
    borderRadius: 0,
    padding: 10,
    height: 30,
    width: 106, // Adjusts button width to 100%
    maxWidth: 268, // Sets a maximum width to maintain design
    alignItems: "center",
    //borderWidth: 2, // Adds a border to the button
    //borderColor: "purple", // Sets border color
  },
  text: {
    color: "white",
    fontFamily: "Imprint MT Shadow",
    fontSize: 32, // Redefines text size as needed
    textAlign: "center",
    textShadowColor: "black",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
    marginBottom: 20,
  },
  register: {
    color: "#0057CC",
    textAlign: "center",
    textDecorationLine: "underline",
    marginTop: 10,
  },
  regiunder: {
    color: "#FF7F7F",
    textAlign: "center",
    marginTop: 10,
    fontSize: 14
  },
});

export default Login;
