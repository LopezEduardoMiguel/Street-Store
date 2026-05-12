import { Center, ButtonIcon, ButtonGroup, AddIcon, InfoIcon, ButtonSpinner, ArrowUpIcon, Heading, HStack, ThreeDotsIcon, ScrollView } from '@gluestack-ui/themed';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import React, { useState, useEffect } from "react";
import { Box, VStack, FormControl, Input, Button, ButtonText, FormControlLabel, FormControlLabelText, FormControlHelperText, FormControlErrorIcon, FormControlErrorText, InputField, Image, Text, BellIcon, MenuIcon } from "@gluestack-ui/themed";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, TouchableOpacity, Animated } from "react-native";
import Items from "./items";
import Carrusel from './Carrusel';
import { Icon } from "@gluestack-ui/themed"; // Import GlueStack Icon
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from "@react-navigation/native";
import { getAuth } from 'firebase/auth';
import { collection, getDocs } from "firebase/firestore"; // Import Firestore correctly
import { getFirestore } from "firebase/firestore"; // Import Firestore
import { useTheme } from "./ThemeContext"; // Topic context matters

const Drawer = createDrawerNavigator();

const MyDrawer = () => {
    return (
        <Drawer.Navigator>
            <Drawer.Screen name="Home" component={DrawerScreen} />
        </Drawer.Navigator>
    );
};

const Home: React.FC = () => {
    const [userEmail, setUserEmail] = useState('');
    const [welcomeAnimation] = useState(new Animated.Value(0));
    const { theme } = useTheme(); // Gets the current theme


    useEffect(() => {
        const auth = getAuth();
        const user = auth.currentUser;
        if (user) {
            setUserEmail(user.email);
        }
        // Start welcome message animation
        Animated.timing(welcomeAnimation, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
        }).start();
    }, [userEmail]); // Run side effect every time 'userEmail' state changes



    const navigation = useNavigation();

    const handleOpenDrawer = () => {
        // We use the 'DrawerOpen' action to open the Drawer
        navigation.dispatch(DrawerActions.openDrawer());
    };


    return <LinearGradient colors={theme === 'light' ? ["#1D1D1D", "#3D3D3D", "#FFFFFF"] : ["#FFA6A6", "#FFFFFF"]} style={styles.container}>
        <Box style={styles.boxpanel}>
            <Box style={styles.box}>
                <VStack space="lg" padding="lg">
                    <Box style={styles.boxletter} >
                        {/* Show welcome message with the user's email */}
                        {/* Animate welcome message */}
                        <Text style={styles.welcomeText}> ¡Welcome , {userEmail}! </Text>
                    </Box>

                    <Box style={styles.boxcarrucel}>
                        <Carrusel />
                    </Box>
                    <Box style={styles.boxicons}>
                        {/* Wrap the icon and button in an HStack */}
                        <HStack space="md">
                            <Button
                                action={"primary"}
                                variant={"solid"}
                                size={"lg"}
                                isDisabled={false}
                                style={styles.button}
                                onPress={handleOpenDrawer}

                            >
                                <Icon as={MenuIcon} m="$3" w="$8" h="$8" color="white" />
                            </Button>
                        </HStack>
                    </Box>
                </VStack>
                <Items />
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
        position: "relative",
        //borderWidth: 2,
        //borderColor: "orange",
    },
    boxpanel: {
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 16,
        position: "relative",
        //borderWidth: 2,
        //borderColor: "black"
    },
    box: {
        width: "100%",
        height: "100%",
        //borderWidth: 2,
        //borderColor: "red"
    },
    boxicons: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 0,
        //borderWidth: 2,
        //borderColor: "blue",
        width: "56%"
    },
    boxletter: {
        position: "relative",
        top: 0,
        left: 100,
        //borderWidth: 2,
        //borderColor: "green"
    },
    boxcarrucel: {
        width: "100%", // Set the width to 100% of the container
        height: 220, // You can adjust the height according to your needs
        marginBottom: 5,
        borderRadius: 15,
        //borderWidth: 2,
        //borderColor: "pink",
    },
    boxitems: {
        borderWidth: 2,
        //borderColor: "violet",
    },
    title: {
        color: "#A6631B",
        fontSize: 24,
        textShadowColor: "#A6631B",
        textShadowOffset: {
            width: 2,
            height: 1
        },
        textShadowRadius: 10,
        marginBottom: 20
    },
    button: {
        backgroundColor: "rgba(0, 0, 0, 0)", // Color with 50% opacity
        borderRadius: 50,
        borderWidth: 0,
        padding: 0,
        height: 55,
    },
    welcomeText: {
        color: "#67D1F9",
        fontSize: 15,
        textShadowColor: "#00347F",
        textShadowRadius: 10,
        marginBottom: 10,
        fontWeight: "bold",
    },
});
export default Home;
