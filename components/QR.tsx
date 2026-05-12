import { Textarea, TextareaInput, FormControlHelper, FormControlError } from '@gluestack-ui/themed';
import { SearchIcon, InputIcon, InputSlot } from '@gluestack-ui/themed';
import { Center, ButtonIcon, ButtonGroup, AddIcon, InfoIcon, ButtonSpinner, ArrowUpIcon, Heading, HStack, ThreeDotsIcon, ScrollView } from '@gluestack-ui/themed';
import React, { useState, useEffect } from "react";
import { Box, VStack, FormControl, Input, Button, ButtonText, FormControlLabel, FormControlLabelText, FormControlHelperText, FormControlErrorIcon, FormControlErrorText, InputField, Image, Text, BellIcon, MenuIcon } from "@gluestack-ui/themed";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, TouchableOpacity, Animated, View } from "react-native";
import QRCode from 'react-native-qrcode-svg';
import ItemsCart from "./itemsCart"; // Import ItemsCart component
import { useTheme } from "./ThemeContext"; // Import theme context


const QR: React.FC = () => {
    const { theme } = useTheme(); // Get current theme
    const [cartData, setCartData] = useState({}); // State to store cart data
    const [cartDataForQR, setCartDataForQR] = useState("");

    return <LinearGradient colors={theme === 'light' ? ["#1D1D1D", "#3D3D3D", "#FFFFFF"] : ["#FFA6A6", "#FFFFFF"]} style={styles.container}>
        <Box style={styles.boxpanel}>
            <Box style={styles.box}>
                <Box style={styles.boxpanel2} backgroundColor={theme === 'light' ? "#FFFFFF" : "#FFE6E6"}>
                    <View style={styles.qrContainer}>
                        {cartDataForQR && (
                            <QRCode
                                value={cartDataForQR}
                                size={300}
                                color="black"
                                backgroundColor="white"
                            />
                        )}
                    </View>


                </Box>
            </Box>
        </Box>
        <ItemsCart searchText={""} setCartDataForQR={setCartDataForQR} />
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

    boxItem: {
        width: "100%",
        height: 100, // Reduce item box height
        backgroundColor: "#F4F4F4",
        borderRadius: 20,
        marginTop: 10,
        marginBottom: 20,
        padding: 10, // Additional padding to improve design
    },
    boximage: {
        width: 100, // Adjust image width
        height: "100%",
        marginLeft: "auto", // Push image to right
        alignItems: "flex-end", // Align image to right
    },
    boxTitle: {
        width: "100%",
        height: 80, // Reduce title box height
        backgroundColor: "#E5E5E5",
        borderRadius: 20,
        flexDirection: "row",
        justifyContent: "space-between", // Align elements to ends
        padding: 10,
    },
    boxText: {
        flex: 1,
        justifyContent: "center", // Align texts vertically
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
        zIndex: -1,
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
    qrContainer: {
        marginTop: 130, // Space between ticket and QR code
    },
});

export default QR
