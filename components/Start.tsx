import React, { useEffect, useContext } from "react";
import { NavigationContext } from "./NavigationContext"; // Change the path to the file where you define NavigationContext
import { StyleSheet, View, StatusBar } from "react-native";
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Home from "./home";
import LogoutScreen from "./LogoutScreen";
import Tshirt from "./Tshirt";
import Jeans from "./Jeans";
import Perfil from "./Perfil";
import { BellIcon, MenuIcon, Icon, Image, Button } from "@gluestack-ui/themed";
import { LinearGradient } from "expo-linear-gradient";
import Cart from "./Cart";
import QR from "./QR";
import Favorites from "./Favorites";
import itemTshirt from "../images/itemTshirt.png";
import home from "../images/home.png";
import itemCart from "../images/itemCart.png";
import itemJean from "../images/itemJeans.png";


const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

const MainScreen = () => {
    return (
        <Tab.Navigator
            tabBarOptions={{
                style: {
                    backgroundColor: "transparent",
                    borderTopWidth: 0,
                },
                labelStyle: {
                    fontSize: 16,
                    fontFamily: "Arial",
                    color: "#67D1F9",
                    textShadowColor: "#A6631B",
                    textShadowOffset: { width: 2, height: 1 },
                    textShadowRadius: 10,
                },
                activeTintColor: "#67D1F9",
                inactiveTintColor: "gray",
            }}
        >
            <Tab.Screen
                name="Home"
                component={Home}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Image
                            source={home}
                            style={{ width: size, height: size, tintColor: color }} // Configure image style properties
                        />
                    ),
                    headerShown: false
                }}
            />
            <Tab.Screen
                name="Tshirt"
                component={Tshirt}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Image
                            source={itemTshirt}
                            style={{ width: size, height: size, tintColor: color }} // Configure image style properties
                        />
                    ),
                    headerShown: false
                }}
            />
            <Tab.Screen
                name="Jeans"
                component={Jeans}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Image
                            source={itemJean}
                            style={{ width: size, height: size, tintColor: color }} // Configure image style properties
                        />
                    ),
                    headerShown: false
                }}
            />
            <Tab.Screen
                name="Cart"
                component={Cart}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <Image
                            source={itemCart}
                            style={{ width: size, height: size, tintColor: color }} // Configure image style properties
                        />
                    ),
                    headerShown: false
                }}
            />
        </Tab.Navigator>
    );
};




const handleLogout = async () => {
    const { navigate } = useContext(NavigationContext);
    try {
        // Remove user data from AsyncStorage
        await AsyncStorage.removeItem("user");

        // Navigate to the login screen
        navigate("Login");
    } catch (error) {
        console.error("Error al cerrar sesión:", error);
    }
};


const Start = () => {
    const { currentScreen } = useContext(NavigationContext);



    useEffect(() => {
        StatusBar.setHidden(true);
        return () => StatusBar.setHidden(false);
    }, []);
    if (currentScreen === 'Start') {
        return (
            <LinearGradient colors={["#1D1D1D", "#FFFFFF"]} style={styles.container}>
                <NavigationContainer>
                    <Drawer.Navigator initialRouteName="Main">
                        {/* Main screen with the Tab.Navigator */}
                        <Drawer.Screen name="Main" component={MainScreen} options={{ headerShown: false }} />
                        {/* Other screens of Drawer.Navigator if necessary */}
                        <Drawer.Screen name="Profile" component={Perfil} />
                        {/*<Drawer.Screen name="Settings" component={Settings} />*/}
                        <Drawer.Screen name="Favorites" component={Favorites} />
                        <Drawer.Screen name="QR" component={QR} />
                        <Drawer.Screen name="Log out" component={LogoutScreen}
                        />
                    </Drawer.Navigator>
                </NavigationContainer>
            </LinearGradient>
        );
    } else {
        return null;
    }
};



const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default Start;
