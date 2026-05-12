import React, { useState, useEffect } from "react";
import { ScrollView, Text, Box, HStack, Icon, Image, FavouriteIcon } from "@gluestack-ui/themed";
import { Dimensions } from "react-native";
import { collection, getDocs } from "firebase/firestore"; // Import Firestore correctly
import { getFirestore } from "firebase/firestore"; // Import Firestore

import app from "../firebase-config"; // Import Firebase instance

const Carrusel: React.FC = () => {
    const [products, setProducts] = useState([]);
    const db = getFirestore(app); // Firestore instance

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
                setProducts(productsData);
            } catch (error) {
                console.error("Error fetching products from Firestore: ", error);
            }
        };

        fetchProducts();
    }, [db]);

    // Get screen width
    const screenWidth = Dimensions.get("window").width;

    // State to control image width
    const [imageWidth, setImageWidth] = useState(screenWidth / 2);

    // Scroll event handler
    const handleScroll = (event: any) => {
        // Update image width based on scroll position
        setImageWidth(screenWidth / 2 - event.nativeEvent.contentOffset.x);
    };

    // Render each carousel item
    return (
        <ScrollView
            style={styles.container}
            horizontal={true}
            onScroll={handleScroll}
            scrollEventThrottle={1}
        >
            {products.slice(0, 3).map((product) => (
                <Box key={product.id} style={[styles.boxItem, { width: imageWidth }]}>
                    <Box style={styles.boxImage}>
                        <Image source={{ uri: product.image }} style={styles.image} />
                    </Box>
                </Box>
            ))}
        </ScrollView>
    );
};

const styles = {
    container: {
        flex: 1,
        margin: 5,
    },
    boxItem: {
        height: "100%", // Adjust height as needed
        backgroundColor: "#F4F4F4",
        borderRadius: 20,
        marginTop: 10,
        marginRight: 20 // Spacing between each box
    },
    boxImage: {
        width: "100%",
        position: "relative",
        height: "100%",
        borderRadius: 20,
        shadowColor: "#000",
        shadowOffset: {
            width: 1,
            height: 3
        },
        shadowOpacity: 0.50,
        shadowRadius: 3.84,
    },
    image: {
        borderRadius: 20,
        width: "100%",
        height: "100%"
    },
    title: {
        color: "#000000",
        fontFamily: "DejaVu Sans Mono, cursive",
        fontSize: 26,
        textShadowColor: "#000000",
        margin: 6,
        marginBottom: 5
    },
};

export default Carrusel;
