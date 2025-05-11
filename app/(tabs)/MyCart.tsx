import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { useState, useEffect } from 'react';

const MyCart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  const loadCartItems = async () => {
    try {
      const storedCartItems = await AsyncStorage.getItem('cartItems');
      if (storedCartItems) {
        const items = JSON.parse(storedCartItems);
        setCartItems(items);
        calculateTotal(items);
      }
    } catch (error) {
      console.error("Error loading cart items:", error);
    }
  };

  const calculateTotal = (items) => {
    let totalPrice = 0;
    items.forEach(item => {
      totalPrice += item.price * item.quantity;
    });
    setTotal(totalPrice);
  };

  const handleRemoveFromCart = async (id) => {
    try {
      const updatedItems = cartItems.filter(item => item.id !== id);
      setCartItems(updatedItems);
      await AsyncStorage.setItem('cartItems', JSON.stringify(updatedItems));
      calculateTotal(updatedItems);
    } catch (error) {
      console.error("Error removing item from cart:", error);
    }
  };

  const handleChangeQuantity = async (id, type) => {
    try {
      const updatedItems = cartItems.map(item => {
        if (item.id === id) {
          if (type === 'increase') {
            item.quantity += 1;
          } else if (type === 'decrease' && item.quantity > 1) {
            item.quantity -= 1;
          }
        }
        return item;
      });

      setCartItems(updatedItems);
      await AsyncStorage.setItem('cartItems', JSON.stringify(updatedItems));
      calculateTotal(updatedItems);
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  useEffect(() => {
    loadCartItems();
  }, []);

  return (
    <View className="flex-1 bg-white">
      <ScrollView>
        {cartItems.length > 0 ? (
          cartItems.map((item) => (
            <View key={item.id} className="border-b border-gray-200 p-4">
              <Text className="text-lg font-semibold">{item.title}</Text>
              <Text>Price: ETB {item.price}</Text>
              <View className="flex-row items-center">
                <TouchableOpacity onPress={() => handleChangeQuantity(item.id, 'decrease')}>
                  <Text>-</Text>
                </TouchableOpacity>
                <Text className="mx-2">{item.quantity}</Text>
                <TouchableOpacity onPress={() => handleChangeQuantity(item.id, 'increase')}>
                  <Text>+</Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity
                onPress={() => handleRemoveFromCart(item.id)}
                className="bg-red-500 px-3 py-1 rounded mt-2"
              >
                <Text className="text-white text-sm font-semibold">Remove</Text>
              </TouchableOpacity>
            </View>
          ))
        ) : (
          <Text className="text-center text-lg">Your cart is empty</Text>
        )}
      </ScrollView>

      <View className="flex-row justify-between items-center bg-gray-200 p-4">
        <Text className="text-lg font-bold">Total: ETB {total}</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Checkout')}
          className="bg-orange-500 px-4 py-2 rounded"
        >
          <Text className="text-white text-lg font-semibold">Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default MyCart;
