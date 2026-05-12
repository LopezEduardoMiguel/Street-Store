import { Textarea, TextareaInput, FormControlHelper, FormControlError } from '@gluestack-ui/themed';
import { SearchIcon, InputIcon, InputSlot } from '@gluestack-ui/themed';
import { Center, ButtonIcon, ButtonGroup, AddIcon, InfoIcon, ButtonSpinner, ArrowUpIcon, Heading, HStack, ThreeDotsIcon, ScrollView } from '@gluestack-ui/themed';
import React, { useState, useEffect } from "react";
import { Box, VStack, FormControl, Input, Button, ButtonText, FormControlLabel, FormControlLabelText, FormControlHelperText, FormControlErrorIcon, FormControlErrorText, InputField, Image, Text, BellIcon, MenuIcon } from "@gluestack-ui/themed";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, TouchableOpacity, Animated, TextInput, Alert } from "react-native";
import { Icon } from "@gluestack-ui/themed"; // Import GlueStack Icon
import { collection, doc, getDoc, getDocs, setDoc, updateDoc } from "firebase/firestore";
import { getFirestore } from "firebase/firestore";
import app from "../firebase-config";
import { getAuth } from 'firebase/auth';
import { useAuthState } from 'react-firebase-hooks/auth';
import { useTheme } from './ThemeContext';


const Perfil: React.FC = () => {
    const { toggleTheme, theme } = useTheme(); // Make sure to destructure 'theme' from the hook if it's provided
    const db = getFirestore(app);
    const auth = getAuth(app);
    const [user] = useAuthState(auth);
    const [Fullname, setFullName] = useState(''); // State to store full name
    const [Email, setEmail] = useState(''); // State to store email
    const [phone, setPhone] = useState(''); // State to store phone number
    const [address, setAddress] = useState(''); // State to store address
    const [isEditing, setIsEditing] = useState(false); // State to control field editing
    const [isLigh, setLigh] = useState(false);



    const fetchUserData = async () => {
        if (!user) return;

        try {
            const db = getFirestore(app);
            const userDocRef = doc(collection(db, "Perfil"), user.uid);
            const userDocSnapshot = await getDoc(userDocRef);

            if (userDocSnapshot.exists()) {
                const userData = userDocSnapshot.data();
                setFullName(userData.Fullname);
                setEmail(userData.Email);
                setPhone(userData.phone);
                setAddress(userData.address);
                // Convert Timestamp to Date object

            } else {
                const userData = {
                    Fullname: "",
                    Email: user.email,
                    phone: 0,
                    address: "",
                };
                await setDoc(userDocRef, userData);
                setFullName(userData.Fullname);
                setEmail(userData.Email);
                setPhone(userData.phone);
                setAddress(userData.address);
            }
        } catch (error) {
            console.error("Error fetching user data from Firestore: ", error);
        }
    };
    const updateUserData = async () => {
        if (!user) return;

        try {
            const userDocRef = doc(collection(db, "Perfil"), user.uid);
            await updateDoc(userDocRef, {
                Fullname,
                Email,
                phone,
                address
            });
            Alert.alert('Success', 'Profile updated successfully!');
            setIsEditing(false); // Change editing state to false after updating
        } catch (error) {
            console.error("Error updating user data in Firestore: ", error);
            Alert.alert('Error', 'Failed to update profile. Please try again.');
        }
    };

    useEffect(() => {
        // Call function to fetch user data when component mounts
        fetchUserData();
    }, [user]);

    return <LinearGradient colors={theme === 'light' ? ["#1D1D1D", "#3D3D3D", "#FFFFFF"] : ["#FFA6A6", "#FFFFFF"]} style={styles.container}>
        <Box style={styles.boxpanel} >
            <Box style={styles.box}>
                <VStack space="lg" padding="lg">
                    <Box style={styles.boxicons}>
                        {/* Wrap icon and button in an HStack */}
                        <HStack space="md">

                        </HStack>

                    </Box>
                </VStack>
                <Box style={styles.imageContainer}>
                </Box>
                <Box style={styles.boxpanel2} backgroundColor={theme === 'light' ? "#FFFFFF" : "#FFE6E6"}>
                    <Text>Full name:</Text>
                    <Box style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            value={Fullname}
                            onChangeText={setFullName}
                            editable={isEditing}
                        />
                    </Box>
                    <Text>Email:</Text>
                    <Box style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            value={Email}
                            onChangeText={setEmail}
                            editable={false}
                        />
                    </Box>
                    <Text>Phone:</Text>
                    <Box style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            value={phone}
                            onChangeText={setPhone}
                            editable={isEditing}
                        />
                    </Box>
                    <Text>Address:</Text>
                    <Box style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            value={address}
                            onChangeText={setAddress}
                            editable={isEditing}
                        />
                    </Box>

                    <TouchableOpacity style={styles.button} onPress={() => {
                        if (isEditing) {
                            updateUserData(); // Save data if we're in editing mode
                        }
                        setIsEditing(!isEditing); // Change editing state
                    }}>
                        <Text style={styles.buttonText}>{isEditing ? 'Save' : 'Edit'}</Text>
                    </TouchableOpacity>

                    <Box style={styles.colorchange}>

                        <Text>Change theme  </Text>
                        <TouchableOpacity style={styles.button} onPress={() => {
                            toggleTheme();
                            setLigh(!isLigh); // Change isLigh state to the opposite of the current state
                        }}>
                            <Text style={styles.buttonText}>{isLigh ? 'Dark' : 'Light'}</Text>
                        </TouchableOpacity>

                    </Box>


                </Box>
            </Box>
        </Box>
    </LinearGradient>;
};

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        position: "relative"
        //borderWidth: 2,
        //borderColor: "orange",
    },
    inputContainer: {
        marginBottom: 20,
        borderColor: "#A6631B",
        borderBottomWidth: 1,
        flexDirection: "row",
        alignItems: "center"
    },
    inputIcon: {
        marginRight: 10,
        color: "#A6631B"
    },
    input: {
        flex: 1, // TextInput occupies all available space
        color: "#000000",
        fontFamily: "Arial",
        fontSize: 15,
    },

    boxpanel: {
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 16,
        position: "relative",
        //borderWidth: 2,
        //borderColor: "black",
        marginBottom: 16
    },
    boxpanel2: {
        width: "100%",
        height: "100%",
        paddingTop: 50,
        padding: 16,
        position: "relative",
        borderRadius: 10,

    },
    box: {
        width: "100%",
        height: "100%"
        //borderWidth: 2,
        //borderColor: "red"
    },


    boxletter: {
        position: "relative",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 0,
        //borderWidth: 2,
        //borderColor: "blue",
        width: "56%"
    },
    boxicons: {
        position: "absolute",
        // Change from static to absolute
        top: 0,
        // Adjust position from top
        right: 0
        // Adjust position from right
        //borderWidth: 2,
        //borderColor: "green"
    },

    boxSearch: {
        backgroundColor: "white",
        borderRadius: 20
    },
    boxcarrucel: {
        width: "100%",
        // Adjust width to 100% of container
        height: 220,
        // You can adjust height according to your needs
        marginBottom: 5,
        borderRadius: 15
        //borderWidth: 2,
        //borderColor: "pink",
    },

    // Style for new image
    imageContainer: {
        marginTop: 20,
        // Space between image and previous block
        alignItems: "center" // Center image
    },

    additionalImage: {
        width: "80%",
        // Adjust width as needed
        height: 150,
        // Adjust height as needed
        borderRadius: 15 // Add rounded corners if needed
    },

    boxitems: {
        borderWidth: 2,
        borderColor: "violet"
    },
    title: {
        color: "#A6631B",
        fontFamily: "Arial",
        fontSize: 24,
        textShadowColor: "#A6631B",
        textShadowOffset: {
            width: 2,
            height: 1
        },
        textShadowRadius: 10,
        marginBottom: 20
    },
    text: {
        color: "#000000",
        fontFamily: "Arial",
        fontSize: 20,
        textShadowColor: "#A6631B",
        textShadowOffset: {
            width: 2,
            height: 1
        },
        textShadowRadius: 10,
        marginTop: 20,
        marginBottom: 20
    },
    logoContainer: {
        alignItems: "center",
        position: "absolute",
        // Change to position: "absolute"
        bottom: -60,
        // Adjust vertical position as needed
        left: 0,
        // Align left
        right: 0,
        // Align right
        zIndex: 0 // Ensure logo is behind other elements
    },

    logo: {
        width: "100%",
        // Redefine logo size as needed
        height: "100%" // Redefine logo size as needed
        //borderWidth: 2, // Add border to logo
        //borderColor: "blue", // Set border color
    },

    button: {
        backgroundColor: "#004282",
        borderRadius: 10,
        padding: 10,
        alignItems: "center",
        marginTop: 20
    },
    buttonText: {
        color: "#FFF",
        fontSize: 16
    },
    colorchange: {
        position: "absolute",
        bottom: 0,
        width: 100
    },
});

export default Perfil;
