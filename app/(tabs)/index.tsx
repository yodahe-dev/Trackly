import { View, Text, TextInput, ScrollView, Image, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useState } from 'react'
import Icon from 'react-native-vector-icons/FontAwesome'
import PIC from '@/assets/images/pic.jpg'

const products = [
  {
    id: 1,
    title: 'Ethiopian Coffee',
    description: 'Premium Yirgacheffe Beans',
    price: 499,
    rating: 4.8,
    verified: true,
    seller: 'Alem Coffee',
    sellerImg: PIC,
    image: PIC, // local image
  },
]

export default function Home() {
  const navigation = useNavigation()
  const [cartCount, setCartCount] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')

  const handleAddToCart = () => {
    setCartCount(cartCount + 1)
  }

  const goToDetails = (product: any) => {
    navigation.navigate('ProductDetails', { product })
  }

  return (
    <View className="flex-1 bg-white">
      {/* Navbar */}
      <View className="flex-row justify-between items-center bg-gray-900 px-4 py-3">
        <Text className="text-3xl text-orange-500 font-extrabold">COQU</Text>
        <View className="relative">
          <TouchableOpacity>
            <Icon name="shopping-cart" size={24} color="white" />
          </TouchableOpacity>
          {cartCount > 0 && (
            <View className="absolute -top-2 -right-2 bg-orange-500 rounded-full w-5 h-5 justify-center items-center">
              <Text className="text-white text-xs">{cartCount}</Text>
            </View>
          )}
        </View>
      </View>

      {/* Hero Section with Image + Text */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-3 px-2">
        <View className="flex-row bg-orange-100 rounded-xl w-96 h-40 mr-3 items-center pr-10 shadow-lg overflow-hidden">
          <View className="flex-1 p-3">
            <Text className="text-orange-800 text-xl font-bold mb-1">Discover Local Products</Text>
            <Text className="text-orange-700 text-sm">Fresh, authentic, and from local Ethiopian sellers.</Text>
          </View>
        <Image source={PIC} className="max-h-40 max-w-44 rounded-2xl" resizeMode="cover" />
        </View>
      </ScrollView>

      {/* Search */}
      <View className="flex-row items-center px-4 mt-4">
        <View className="flex-1 flex-row items-center bg-gray-200 rounded-lg px-3 py-2">
          <Icon name="search" size={18} color="#888" />
          <TextInput
            className="ml-2 flex-1 text-sm"
            placeholder="Search products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Product List */}
      <ScrollView className="mt-4 px-4">
        {products.map(product => (
          <TouchableOpacity
            key={product.id}
            className="bg-white rounded-lg mb-4 shadow border border-gray-200"
            onPress={() => goToDetails(product)}
          >
            <Image
              source={product.image} // FIXED: use direct image source
              className="max-w-full max-h-40 rounded-t-lg"
              resizeMode="cover"
            />
            <View className="p-3">
              <Text className="text-lg font-semibold">{product.title}</Text>
              <Text className="text-sm text-gray-600 mb-1">{product.description}</Text>
              <View className="flex-row items-center mb-1">
                <Icon name="star" size={16} color="#f59e0b" />
                <Text className="ml-1 text-sm">{product.rating}</Text>
                {product.verified && (
                  <Text className="ml-2 text-xs text-green-600 font-bold">✔ Verified</Text>
                )}
              </View>
              <Text className="text-orange-500 font-bold text-lg mb-2">ETB {product.price}</Text>

              <View className="flex-row justify-between">
                <TouchableOpacity
                  onPress={handleAddToCart}
                  className="bg-orange-500 px-3 py-1 rounded"
                >
                  <Text className="text-white text-sm font-semibold">Add to Cart</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Checkout', { product })}
                  className="border border-orange-500 px-3 py-1 rounded"
                >
                  <Text className="text-orange-500 text-sm font-semibold">Buy Now</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  )
}
