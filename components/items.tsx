import { Center, Button, ButtonText, ButtonIcon, ButtonGroup, AddIcon, InfoIcon, ButtonSpinner, ArrowUpIcon, Heading, VStack, ThreeDotsIcon, Input, InputField } from '@gluestack-ui/themed';
import React, { useState, useEffect } from "react";
import { ScrollView, Text, Box, HStack, Icon, BellIcon, Image, FavouriteIcon } from "@gluestack-ui/themed";
import { Alert, TouchableOpacity } from "react-native";
import { addDoc, collection, getDocs } from "firebase/firestore"; // Import Firestore correctly
import { getFirestore } from "firebase/firestore"; // Import Firestore
import app from "../firebase-config"; // Import the Firebase instance
import { getAuth } from "firebase/auth"; // Import Firebase Authentication

const Items: React.FC = () => {
    const [products, setProducts] = useState([]);
    const db = getFirestore(app); // Firestore instance
    const auth = getAuth(); // Firebase Authentication instance

    const addToCart = async (productId: string) => {
        const user = auth.currentUser;
        if (!user) {
            Alert.alert("No user authenticated."); // Show a success alert
            return;
        }

        try {
            const userCartRef = collection(db, `Cart/${user.uid}/products`);
            // Create a new document in the "products" subcollection with the field name equal to id_product and its value equal to id_product
            await addDoc(userCartRef, { id_product: productId });
            Alert.alert("Product added to cart successfully.");
        } catch (error: Error | any) {
            Alert.alert("Error adding product to cart:", error);
        }

    };
    const addToFav = async (productId: string) => {
        const user = auth.currentUser;
        if (!user) {
            Alert.alert("No user authenticated."); // Show a success alert
            return;
        }

        try {
            const userCartRef = collection(db, `Favorites/${user.uid}/products`);
            // Create a new document in the "products" subcollection with the field name equal to id_product and its value equal to id_product
            await addDoc(userCartRef, { id_product: productId });
            Alert.alert("Product added to favorite successfully.");
        } catch (error: Error | any) {
            Alert.alert("Error adding product to cart:", error);
        }
    };


    useEffect(() => {
        const fetchProducts = async () => {
            const productsCollectionRef = collection(db, "Products");
            try {
                const snapshot = await getDocs(productsCollectionRef);
                if (snapshot.empty) {
                    Alert.alert('No products found.');
                    return;
                }

                const productsData = snapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                setProducts(productsData);
            } catch (error: Error | any) {
                Alert.alert("Error fetching products from Firestore: ", error);
            }
        };

        fetchProducts();
    }, [db]);

    // Render each carousel item
    return <ScrollView style={styles.container}>
        <ScrollView style={styles.boxPanel} scrollDirection="vertical">

            {products.map(product => <Box key={product.id} style={styles.boxItem}>
                <Box style={styles.boximage}>
                    <Image source={{ uri: product.image }} style={styles.image} />
                </Box>
                <Box style={styles.boxDes}>
                    <Text style={styles.Title}>{product.namePro}</Text>
                    <Text style={styles.Price}>${product.price}</Text>
                    <Text style={styles.Text}>{product.description}</Text>
                    <HStack style={styles.buttonContainer}>
                        <Button style={styles.button2} action={"primary"} variant={"solid"} size={"lg"} isDisabled={false} onPress={() => addToFav(product.id_product)}>
                            <Icon as={FavouriteIcon} m="$2" w="$4" h="$4" />
                        </Button>
                        <Button style={styles.button} action={"primary"} variant={"solid"} size={"lg"} isDisabled={false} onPress={() => addToCart(product.id_product)}>
                            <ButtonText style={styles.buttontTxt}>CART</ButtonText>
                        </Button>
                    </HStack>
                </Box>

            </Box>)}
        </ScrollView>
    </ScrollView>;
};
const styles = {
    container: {
        flex: 1
    },
    boxPanel: {
        width: "100%",
        padding: "$2g" // Assuming $lg represents the desired padding value
    },

    boxItem: {
        width: "100%",
        height: 400,
        // Height of each carousel item
        backgroundColor: "#F4F4F4",
        borderRadius: 5,
        marginTop: 10,
        marginBottom: 20 // Space between each box
    },

    boxTitle: {
        width: "100%",
        position: "static",
        height: 100,
        // Height of each carousel item
        backgroundColor: "#E5E5E5",
        borderRadius: 20,
        borderRadiusBottom: 0,
        padding: 5 // Box filling
    },

    boximage: {
        borderRadius: 5,
        width: "100%",
        position: "relative",
        height: 200,
        // Height of each carousel item
        borderRadiusBottom: 0,
        shadowColor: "#000",
        shadowOffset: {
            width: 1,
            height: 3
        },
        shadowOpacity: 0.50,
        shadowRadius: 3.84
    },
    boxDes: {
        width: "100%",
        position: "static",
        height: 200,
        // Height of each carousel item
        backgroundColor: "#E5E5E5",
        borderRadius: 20,
        borderRadiusBottom: 0,
        padding: 5,
        // Box filling
        zIndex: -1 // Ensures that the logo is above other elements
    },

    image: {
        borderRadius: 5,
        width: "100%",
        height: "100%"
    },
    Title: {
        color: "#000000",
        fontFamily: "Arial",
        fontSize: 26,
        textShadowColor: "#000000",
        margin: 6,
        marginBottom: 5
    },
    Price: {
        color: "#000000",
        fontFamily: "Arial",
        fontSize: 17,
        textShadowColor: "#000000",
        margin: 6,
        marginBottom: 5
    },
    Text: {
        color: "#000000",
        fontFamily: "Arial",
        fontSize: 12,
        textShadowColor: "#000000",
        margin: 3,
        marginBottom: 5
    },
    buttontTxt: {
        color: "#FFFFFF",
        //fontFamily: "Arial",
        fontSize: 12,
        textShadowColor: "#000000",
        margin: 3,
        marginBottom: 5
    },
    button: {
        backgroundColor: "#004282",
        borderRadius: 25,
        width: 80,
        height: 30,
        margin: 5
    },
    button2: {
        backgroundColor: "#FFFFFF",
        borderColor: "black",
        borderRadius: 25,
        width: 80,
        height: 30,
        margin: 5,
        borderWidth: 1, // Add a border to the button
    },
    buttonContainer: {
        position: "absolute",
        bottom: 0,
        right: 0,
        flexDirection: "row",
    },
};
export default Items;