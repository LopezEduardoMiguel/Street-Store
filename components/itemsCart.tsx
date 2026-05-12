import { Center, Button, ButtonText, ButtonIcon, ButtonGroup, AddIcon, InfoIcon, ButtonSpinner, ArrowUpIcon, Heading, VStack, ThreeDotsIcon, Input, InputField, TrashIcon } from '@gluestack-ui/themed';
import React, { useEffect, useState } from "react";
import { ScrollView, Text, Box, HStack, Icon, BellIcon, Image, FavouriteIcon } from "@gluestack-ui/themed";
import { TouchableOpacity, Alert } from "react-native"; // Import Alert from React Native
import { collection, getDocs, where, query, doc, onSnapshot, deleteDoc, getDoc, setDoc } from "firebase/firestore";
import { getFirestore } from "firebase/firestore";
import app from "../firebase-config";
import { getAuth } from "firebase/auth"; // Import getAuth to get the authentication instance
import { useAuthState } from "react-firebase-hooks/auth"; // Import useAuthState to get the authenticated user
import QRCode from 'react-native-qrcode-svg';
import { useNavigation } from '@react-navigation/native';

const ItemsCart: React.FC<{ searchText: string; setCartDataForQR: React.Dispatch<React.SetStateAction<string>> }> = ({ searchText, setCartDataForQR }) => {
    const [cartItems, setCartItems] = useState([]);
    const [matchedProducts, setMatchedProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]); // filteredProducts declaration
    const [totalPrice, setTotalPrice] = useState(0); // State to store the total price
    const db = getFirestore(app);
    const auth = getAuth(app);
    const [user] = useAuthState(auth);
    const navigation = useNavigation();

    const fetchCartItems = async () => {
        if (!user) return;

        try {
            const cartDocRef = doc(collection(db, "Cart"), user.uid);
            const cartDocSnapshot = await getDoc(cartDocRef);

            if (!cartDocSnapshot.exists()) {
                await setDoc(cartDocRef, { products: [], total: 0 });
            } else {
                const cartData = cartDocSnapshot.data();
                if (!cartData.total) {
                    await setDoc(cartDocRef, { total: 0 }, { merge: true });
                }
            }

            const cartItemsQuery = query(collection(cartDocRef, "products"));

            const unsubscribe = onSnapshot(cartItemsQuery, async (snapshot) => {
                const cartData = snapshot.docs.map(doc => ({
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

                setMatchedProducts(matchingProducts);

                const total = matchingProducts.reduce((acc, product) => {
                    return acc + (product.price * product.quantity);
                }, 0);
                setTotalPrice(total);
                await setDoc(cartDocRef, { total }, { merge: true });

                const filteredProducts = matchingProducts.filter((product) =>
                    product.namePro.toLowerCase().includes(searchText.toLowerCase())
                );
                setFilteredProducts(filteredProducts);

                // Create an object with the user information, products and total
                const cartDataObject = {
                    user: user ? user.email : 'Not logged in',
                    todayDate: new Date().toLocaleDateString(),
                    products: matchingProducts.map(product => ({
                        uid: user.uid,
                        name: product.namePro,
                        price: product.price,
                        lotQuantity: product.quantity // Add the quantity of products in batch
                    })),
                    totalPrice: total
                };

                const cartDataString = `
    ================================
                TICKET
    ================================
    User ID: ${user.uid}
    User: ${user ? user.email : 'Not logged in'}
    Date: ${new Date().toLocaleDateString()}
    
    Products:
    ${matchingProducts.map(product => `- ${product.namePro}    $${product.price}   Lot: ${product.quantity}`).join('\n')}
    
    Total: $${total}
    ================================
`;
                setCartDataForQR(cartDataString);

            });

            return () => unsubscribe();
        } catch (error) {
            console.error("Error fetching cart items from Firestore: ", error);
        }
    };

    useEffect(() => {
        fetchCartItems();
    }, [user, searchText]);

    const handleDeleteProduct = async (productId) => {
        try {
            const cartDocRef = doc(collection(db, "Cart"), user.uid);
            const cartItemsQuery = query(collection(cartDocRef, "products"));
            const querySnapshot = await getDocs(cartItemsQuery);

            // We look for the first document that matches the productId and delete it
            const productDoc = querySnapshot.docs.find(doc => doc.data().id_product === productId);
            if (productDoc) {
                await deleteDoc(productDoc.ref);
                Alert.alert("Success", "Product deleted successfully"); // Show a success alert
                // After removing the product, we search for the cart items again to update the list
                await fetchCartItems();
            } else {
                Alert.alert("No matching product found with id:", productId);
            }
        } catch (error) {
            Alert.alert("Error deleting product: ", error);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <ScrollView style={styles.boxPanel} scrollDirection="vertical">
                {filteredProducts.map(product => (
                    <Box key={product.id} style={styles.boxItem}>
                        <Box style={styles.boxTitle}>
                            <Box style={styles.boxText}>
                                <Text style={styles.Title}>{product.namePro}</Text>
                                <Text style={styles.Price}>${product.price}
                                    <Text style={styles.Price}> Lot: {product.quantity}</Text>
                                    <HStack style={styles.buttonContainer}>
                                        <Button
                                            style={styles.button2}
                                            action={"primary"}
                                            variant={"solid"}
                                            size={"lg"}
                                            isDisabled={false}
                                            onPress={() => handleDeleteProduct(product.id_product)} // Add the event handler
                                        >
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

                <Box style={styles.boxItem}>
                    <Box style={styles.boxTitle}>
                        <Box style={styles.boxText}>
                            <Text style={styles.Title}>Total</Text>
                            <Text style={styles.Price}>${totalPrice}
                                <HStack style={styles.buttonContainer}>
                                    <Button style={styles.button2} action={"primary"} variant={"solid"} size={"lg"} isDisabled={false} onPress={() => navigation.navigate('QR')}>
                                        <ButtonText>Pay</ButtonText>
                                    </Button>
                                </HStack>
                            </Text>
                        </Box>
                    </Box>
                </Box>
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
        marginLeft: "auto", // Push image right
        alignItems: "flex-end", // Align image to the right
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
        width: 80,
        height: 30,
        margin: 5
    },
    buttonContainer: {
        position: "absolute",
        bottom: 0,
        right: 0,
        flexDirection: "row",
    },
};

export default ItemsCart;
