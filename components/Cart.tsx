import { SearchIcon, InputIcon, InputSlot } from '@gluestack-ui/themed';
import { Center, ButtonIcon, ButtonGroup, AddIcon, InfoIcon, ButtonSpinner, ArrowUpIcon, Heading, HStack, ThreeDotsIcon, ScrollView } from '@gluestack-ui/themed';
import React, { useState, useEffect } from "react";
import { Box, VStack, FormControl, Input, Button, ButtonText, FormControlLabel, FormControlLabelText, FormControlHelperText, FormControlErrorIcon, FormControlErrorText, InputField, Image, Text, BellIcon, MenuIcon } from "@gluestack-ui/themed";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, TouchableOpacity, Animated } from "react-native";
import ItemsFood from "./itemsTshirt";
import { Icon } from "@gluestack-ui/themed"; // Import GlueStack Icon
import ItemsCart from './itemsCart';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { useTheme } from "./ThemeContext"; // Topic context matters



const Cart: React.FC = () => {
    const { theme } = useTheme(); // Gets the current topic


    const navigation = useNavigation();

    const handleOpenDrawer = () => {
        // We use the 'DrawerOpen' action to open the Drawer
        navigation.dispatch(DrawerActions.openDrawer());
    };
    const [searchText, setSearchText] = useState('');
    const handleSearch = (text: string) => {
        setSearchText(text);
    };

    const [value, setValue] = React.useState('');
    return <LinearGradient colors={theme === 'light' ? ["#1D1D1D", "#3D3D3D", "#FFFFFF"] : ["#FFA6A6", "#FFFFFF"]} style={styles.container}>
        <Box style={styles.boxpanel}>
            <Box style={styles.box}>
                <VStack space="lg" padding="lg">
                    <Box style={styles.boxletter} MenuIcon>
                        <Text style={styles.title}>Cart</Text>
                    </Box>

                    <Box margin={10}>
                        <VStack space="md" w="$full" style={styles.boxSearch}>
                            <Input size={"sm"} variant={"outline"} isInvalid={false} isDisabled={false} size="sm" style={styles.boxSearch}>
                                <InputField onChange={(e: any) => handleSearch(e.nativeEvent.text)} value={searchText} placeholder="Search here" />
                                <InputSlot pr="$4">
                                    <InputIcon as={SearchIcon} />
                                </InputSlot>
                            </Input>
                        </VStack>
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
                <ItemsCart searchText={searchText} />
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

    boxpanel: {
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 16,
        position: "relative"
        //borderWidth: 2,
        //borderColor: "black"
    },

    box: {
        width: "100%",
        height: "100%"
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
    boxSearch: {
        backgroundColor: "white",
        borderRadius: 20,

    },

    boxcarrucel: {
        width: "100%",
        height: 220,
        borderRadius: 15
        //borderWidth: 2,
        //borderColor: "pink",
    },

    boxitems: {
        borderWidth: 2,
        borderColor: "violet"
    },
    title: {
        color: "#67D1F9",
        fontFamily: "Arial",
        fontSize: 18,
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
});

export default Cart;