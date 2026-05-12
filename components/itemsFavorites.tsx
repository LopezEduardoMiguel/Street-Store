import { Center, Button, ButtonText, ButtonIcon, ButtonGroup, AddIcon, InfoIcon, ButtonSpinner, ArrowUpIcon, Heading, VStack, ThreeDotsIcon, Input, InputField, TrashIcon } from '@gluestack-ui/themed';
import React, { useEffect, useState } from "react";
import { ScrollView, Text, Box, HStack, Icon, BellIcon, Image, FavouriteIcon } from "@gluestack-ui/themed";
import { Alert, TouchableOpacity } from "react-native";
import { collection, getDocs, where, query, doc, onSnapshot, getDoc, setDoc, addDoc, deleteDoc } from "firebase/firestore";
import { getFirestore } from "firebase/firestore";
import app from "../firebase-config";
import { getAuth } from "firebase/auth"; // Import getAuth to get the authentication instance
import { useAuthState } from "react-firebase-hooks/auth"; // Import useAuthState to get the authenticated user

const ItemsFavorites: React.FC<{ searchText: string }> = ({ searchText }) => {

    const [cartItems, setCartItems] = useState([]);
    const [matchedProducts, setMatchedProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]); //filteredProducts declaration

    const db = getFirestore(app);
    const auth = getAuth(app);
    const [user] = useAuthState(auth);


    const fetchCartItems = async () => {
        if (!user) return;

        try {
            const db = getFirestore(app);
            const cartDocRef = doc(collection(db, "Favorites"), user.uid);

            // Check if the cart document exists
            const cartDocSnapshot = await getDoc(cartDocRef);
            if (!cartDocSnapshot.exists()) {
                // If it doesn't exist, create a new cart document for the current user
                await setDoc(cartDocRef, { products: [] });
            }

            const cartItemsQuery = query(collection(cartDocRef, "products"));

            const unsubscribe = onSnapshot(cartItemsQuery, async (snapshot) => {
                const cartData = snapshot.docs
                    .map(doc => ({
                        id: doc.id,
                        ...doc.data(),
                    }));

                const idProducts = cartData.map(item => item.id_product);

                const productCount = {};
                idProducts.forEach(id => {
                    productCount[id] = (productCount[id] || 0) + 1;
                });

                const productsCollectionRef = collection(db, "Products");
                const querySnapshot = await getDocs(productsCollectionRef);
                const matchingProducts = querySnapshot.docs
                    .filter(doc => idProducts.includes(doc.data().id_product))
                    .map(doc => ({
                        id: doc.id,
                        ...doc.data(),
                        quantity: productCount[doc.data().id_product]
                    }));

                setMatchedProducts(matchingProducts); // Update matching products
                const filteredProducts = matchingProducts.filter((product) =>
                    product.namePro.toLowerCase().includes(searchText.toLowerCase())
                );

                // Set the state of filteredProducts with the filtering result
                setFilteredProducts(filteredProducts);


            });

            return () => unsubscribe();
        } catch (error) {
            Alert.alert("Error fetching cart items from Firestore: ", error);
        }
    };

    const addToCart = async (productId: string) => {
        if (!user) {
            Alert.alert("No user authenticated.");
            return;
        }

        try {
            const userCartRef = collection(db, `Cart/${user.uid}/products`);
            await addDoc(userCartRef, { id_product: productId });
            console.log("Product added to cart successfully.");
        } catch (error) {
            console.error("Error adding product to cart:", error);
        }
    };
    const handleDeleteProduct = async (productId) => {
        try {
            const cartDocRef = doc(collection(db, "Favorites"), user.uid);
            const cartItemsQuery = query(collection(cartDocRef, "products"));
            const querySnapshot = await getDocs(cartItemsQuery);

            // We look for the first document that matches the productId and delete it
            const productDoc = querySnapshot.docs.find(doc => doc.data().id_product === productId);
            if (productDoc) {
                await deleteDoc(productDoc.ref);
                Alert.alert("Success", "Product deleted successfully"); // Show a success alert
                // After deleting the product, we search the cart items again to update the list
                await fetchCartItems();
            } else {
                Alert.alert("No matching product found with id:", productId);
            }
        } catch (error) {
            Alert.alert("Error deleting product: ", error);
        }
    };

    useEffect(() => {
        fetchCartItems();
    }, [user, searchText]);



    // Render each carousel item
    return (
        <ScrollView style={styles.container}>
            <ScrollView style={styles.boxPanel} scrollDirection="vertical">
                {filteredProducts.map(product => (
                    <Box key={product.id} style={styles.boxItem}>
                        <Box style={styles.boxTitle}>
                            <Box style={styles.boxText}>
                                <Text style={styles.Title}>{product.namePro}</Text>
                                <Text style={styles.Price}>${product.price}
                                    <HStack style={styles.buttonContainer}>
                                        <Button style={styles.button2} action={"primary"} variant={"solid"} size={"lg"} isDisabled={false} onPress={() => addToCart(product.id_product)}>
                                            <ButtonText >CART</ButtonText>
                                        </Button>
                                        <Button style={styles.button2} action={"primary"} variant={"solid"} size={"lg"} isDisabled={false} onPress={() => handleDeleteProduct(product.id_product)}>
                                            <Icon as={TrashIcon} m="$2" w="$4" h="$4" color="white" />
                                        </Button>
                                    </HStack>
                                </Text>
                            </Box>
                            <Box style={styles.boximage}>
                                <Image source={{ uri: product.image }} style={styles.image} />
                            </Box>
                        </Box>
                    </Box>
                ))}


            </ScrollView>
        </ScrollView>
    );
};

const styles = {
    container: {
        flex: 1,
    },
    boxPanel: {
        width: "100%",
        padding: "$lg",
    },
    boxItem: {
        width: "100%",
        height: 100, // Reduce the height of the item box
        backgroundColor: "#F4F4F4",
        borderRadius: 20,
        marginTop: 10,
        marginBottom: 20,
        padding: 10, // Additional padding to improve design
    },
    boxTitle: {
        width: "100%",
        height: 80, // Reduce title box height
        backgroundColor: "#E5E5E5",
        borderRadius: 20,
        flexDirection: "row",
        justifyContent: "space-between", // Align elements to the ends
        padding: 10,
    },
    boxText: {
        flex: 1,
        justifyContent: "center", // Align texts vertically
    },
    boximage: {
        width: 100, // Adjust image width
        height: "100%",
        marginLeft: "auto",
        alignItems: "flex-end",
    },
    boxDes: {
        width: "100%",
        height: 100, // Reduce the height of the description box
        backgroundColor: "#E5E5E5",
        borderRadius: 20,
        padding: 10, // Additional padding to improve design
    },
    image: {
        width: "100%",
        height: "100%",
        resizeMode: "cover", // Ensure the image fits correctly
    },
    Title: {
        color: "#000",
        fontFamily: "Arial",
        fontSize: 20, // Adjust title font size
        marginBottom: 5,
    },
    Price: {
        color: "#000",
        fontFamily: "Arial",
        fontSize: 16, // Adjust price font size
        marginBottom: 5,
    },
    Text: {
        color: "#000",
        fontFamily: "Arial",
        fontSize: 14, // Adjust description font size
        marginBottom: 5,
    },
    button2: {
        backgroundColor: "#004282",
        borderRadius: 35,
        width: 70,
        height: 30,
        padding: 7,
        marging: 3,
    },
    buttonContainer: {
        position: "absolute",
        bottom: 0,
        right: 0,
        flexDirection: "row",
    },
};
export default ItemsFavorites;