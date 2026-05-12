import { Center, Button, ButtonText, ButtonIcon, ButtonGroup, AddIcon, InfoIcon, ButtonSpinner, ArrowUpIcon, Heading, VStack, ThreeDotsIcon, Input, InputField } from '@gluestack-ui/themed';
import React, { useEffect, useState } from "react";
import { ScrollView, Text, Box, HStack, Icon, BellIcon, Image, FavouriteIcon } from "@gluestack-ui/themed";
import { TouchableOpacity } from "react-native";
import { collection, getDocs, doc, updateDoc, setDoc, addDoc } from "firebase/firestore"; // Import Firestore correctly
import { getFirestore } from "firebase/firestore"; // Import Firestore
import app from "../firebase-config"; // Import the Firebase instance
import { getAuth } from "firebase/auth"; // Import Firebase Authentication


const ItemsTshirt: React.FC<{ searchText: string }> = ({ searchText }) => {
    const [products, setProducts] = useState([]);
    const db = getFirestore(app); // Firestore instance
    const auth = getAuth(); // Firebase Authentication instance

    const addToCart = async (productId: string) => {
        const user = auth.currentUser;
        if (!user) {
            console.error("No user authenticated.");
            return;
        }

        try {
            const userCartRef = collection(db, `Cart/${user.uid}/products`);
            // Create a new document in the "products" subcollection with the field name equal to id_product and its value equal to id_product
            await addDoc(userCartRef, { id_product: productId });
            console.log("Product added to cart successfully.");
        } catch (error) {
            console.error("Error adding product to cart:", error);
        }
    };
    const addToFav = async (productId: string) => {
        const user = auth.currentUser;
        if (!user) {
            console.error("No user authenticated.");
            return;
        }

        try {
            const userCartRef = collection(db, `Favorites/${user.uid}/products`);
            // Create a new document in the "products" subcollection with the field name equal to id_product and its value equal to id_product
            await addDoc(userCartRef, { id_product: productId });
            console.log("Product added to Favorites successfully.");
        } catch (error) {
            console.error("Error adding product to Favorites:", error);
        }
    };

    useEffect(() => {
        const fetchProducts = async () => {
            const productsCollectionRef = collection(db, "Products");
            try {
                const snapshot = await getDocs(productsCollectionRef);
                if (snapshot.empty) {
                    console.log('No products found.');
                    return;
                }

                const productsData = snapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));

                const filteredProducts = productsData.filter(product =>
                    (product.category === "Tshirt" && product.namePro?.toLowerCase().includes(searchText.toLowerCase())) // Adds optional chaining operator '?'
                );

                setProducts(filteredProducts);
            } catch (error) {
                console.error("Error fetching products from Firestore: ", error);
            }
        };

        fetchProducts();
    }, [db, searchText]);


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
        height: 100, // Height of each carousel item
        backgroundColor: "#E5E5E5",
        borderRadius: 20,
        borderRadiusBottom: 0,
        padding: 5 // Box filling
    },

    boximage: {
        borderRadius: 5,
        width: "100%",
        position: "relative",
        height: 200, // Height of each carousel item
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
        height: 200, // Height of each carousel item
        backgroundColor: "#E5E5E5",
        borderRadius: 20,
        borderRadiusBottom: 0,
        padding: 5, // Box filling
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
        marginbottom: 5
    },
    Text: {
        color: "#000000",
        fontFamily: "Arial",
        fontSize: 12,
        textShadowColor: "#000000",
        margin: 3,
        marginbottom: 5
    },
    buttontTxt: {
        color: "#FFFFFF",
        fontFamily: "Arial",
        fontSize: 12,
        textShadowColor: "#000000",
        margin: 3,
        marginbottom: 5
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
export default ItemsTshirt;