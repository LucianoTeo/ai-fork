'use client';

import { use, useState } from 'react';
import { Truck, Star, Heart, Share2, MessageCircle, Calendar, MapPin, Shield, CheckCircle } from 'lucide-react';
import { useParams } from 'next/navigation';

export default function ProductPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const params = useParams();
  

  
  


  // Mock product data - replace with API call
  const product = {
    id: params?.id,
    title: "Electric Forklift 3000 lbs - Premium Quality",
    price: 12500,
    originalPrice: 15000,
    condition: "Used",
    location: "Houston, TX",
    seller: "Forklift Pro Solutions",
    rating: 4.8,
    reviews: 127,
    description: "This premium electric forklift is perfect for indoor operations. Features include advanced safety systems, ergonomic controls, and low maintenance requirements. Ideal for warehouses, distribution centers, and manufacturing facilities.",
    images: [
      "/api/placeholder/600/400",
      "/api/placeholder/600/400",
      "/api/placeholder/600/400",
      "/api/placeholder/600/400",
    ],
    specifications: {
      "Capacity": "3,000 lbs",
      "Lift Height": "15 ft",
      "Power Source": "Electric",
      "Battery Voltage": "48V",
      "Operating Weight": "8,500 lbs",
      "Overall Length": "96 inches",
      "Overall Width": "42 inches",
      "Overall Height": "84 inches",
      "Year": "2020",
      "Hours": "2,450",
      "Brand": "Toyota",
      "Model": "8FGCU25",
    },
    features: [
      "Advanced safety systems with automatic braking",
      "Ergonomic operator controls",
      "LED lighting package",
      "Fork position indicator",
      "Battery monitoring system",
      "Low maintenance design",
      "Excellent condition with service history",
    ],
    sellerInfo: {
      name: "Forklift Pro Solutions",
      rating: 4.9,
      reviews: 342,
      responseTime: "Usually responds within 2 hours",
      memberSince: "2018",
      verified: true,
    }
  };

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex mb-8" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <a href="/" className="text-gray-700 hover:text-blue-600">Home</a>
            </li>
            <li>
              <div className="flex items-center">
                <span className="mx-2 text-gray-400">/</span>
                <a href="/products" className="text-gray-700 hover:text-blue-600">Forklifts</a>
              </div>
            </li>
            <li>
              <div className="flex items-center">
                <span className="mx-2 text-gray-400">/</span>
                <span className="text-gray-500">{product.title}</span>
              </div>
            </li>
          </ol>
        </nav>

        {/* Main Product Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Left Column - Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <Truck className="w-32 h-32 text-blue-600" />
                </div>
              </div>
              
              {/* Thumbnail Images */}
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 ${
                      selectedImage === index ? 'border-blue-500' : 'border-gray-200'
                    }`}
                  >
                    <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                      <Truck className="w-8 h-8 text-blue-600" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column - Product Details */}
            <div className="space-y-6">
              {/* Title and Rating */}
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">
                      {product.rating} ({product.reviews} reviews)
                    </span>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button className="text-gray-400 hover:text-red-600">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="space-y-2">
                <div className="flex items-baseline space-x-3">
                  <span className="text-4xl font-bold text-gray-900">${product.price.toLocaleString()}</span>
                  <span className="text-xl text-gray-500 line-through">${product.originalPrice.toLocaleString()}</span>
                  <span className="bg-red-100 text-red-800 text-sm font-semibold px-2 py-1 rounded">
                    {discount}% OFF
                  </span>
                </div>
                <p className="text-sm text-gray-600">Condition: <span className="font-medium">{product.condition}</span></p>
              </div>

              {/* Location and Seller */}
              <div className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  {product.location}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Seller:</span>
                    <span className="text-sm font-medium text-blue-600">{product.seller}</span>
                    {product.sellerInfo.verified && (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    )}
                  </div>
                  <div className="flex items-center text-sm">
                    <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                    {product.sellerInfo.rating} ({product.sellerInfo.reviews})
                  </div>
                </div>
              </div>

              {/* Quantity and Actions */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                 <input defaultValue={1} className='text-gray-700' type='number' min={1} max={2} />
                </div>

                <div className="flex gap-4">
                  <button className="w-full bg-[#21323F] hover:bg-[#1a2a35]text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200">
                    Buy Now
                  </button>
                  <button className="w-full border-2 border-blue-600 text-blue-600 font-semibold py-3 px-6 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center space-x-2">
                    Add to Cart
                  </button>
                </div>
                <button className="w-full border border-gray-300 text-gray-700 font-medium py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
                  <MessageCircle className="w-5 h-5" />
                  <span>Contact Seller</span>
                </button>
              </div>

              {/* Quick Info */}
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="flex items-center text-sm">
                  <Shield className="w-4 h-4 text-green-500 mr-2" />
                  <span className='text-gray-700'>Secure transaction guaranteed</span>
                </div>
                <div className="flex items-center text-sm">
                  <Calendar className="w-4 h-4 text-blue-500 mr-2" />
                  <span className='text-gray-700'>Free delivery within 50 miles</span>
                </div>
                <div className="flex items-center text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className='text-gray-700'>30-day return policy</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Images Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Product Images</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                    <Truck className="w-16 h-16 text-blue-600" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Product Information Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-8" aria-label="Tabs">
              <button className="border-b-2 border-blue-500 py-4 px-1 text-sm font-medium text-blue-600">
                Description
              </button>
              <button className="border-b-2 border-transparent py-4 px-1 text-sm font-medium text-gray-500 hover:text-gray-700">
                Specifications
              </button>
              <button className="border-b-2 border-transparent py-4 px-1 text-sm font-medium text-gray-500 hover:text-gray-700">
                Seller Info
              </button>
            </nav>
          </div>

          <div className="p-8">
            {/* Description Tab */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Description</h3>
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specifications Table */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Technical Specifications</h3>
                <div className="overflow-hidden border border-gray-200 rounded-lg">
                  <table className="min-w-full divide-y divide-gray-200">
                    <tbody className="bg-white divide-y divide-gray-200">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <tr key={key}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 bg-gray-50">
                            {key}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 