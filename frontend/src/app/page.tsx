import { Search, Filter, Truck, Users, Shield, Zap, ShoppingBag, UserCheck, Building2, Handshake, Clock } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative">
    <header className="sticky top-0 z-40">
      <div className="w-full bg-[#2985D9] h-[80px]" />
    </header>
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-24  bg-[#21323F] ">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Logo/Brand */}
            <div className="mx-auto h-20 w-20 bg-[#2985D9] rounded-2xl flex items-center justify-center mb-8 shadow-lg">
              <ShoppingBag className="h-10 w-10 text-white" />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-medium text-[#2985D9] mb-6 tracking-tight">
            A forma mais fácil e segura de negociar empilhadeiras
            </h1>
            <p className="text-lg md:text-2xl mb-12 text-white max-w-2xl mx-auto font-normal leading-relaxed">
            Conectamos compradores, vendedores, locadores e corretores em uma plataforma confiável
            </p>
            
            {/* Search Filters */}
            <div className="max-w-4xl mx-auto bg-[#fafbfd] rounded-lg p-6 shadow-elegant max-w-3xl mx-auto  px-12 py-8  shadow-lg">
              <h3 className="mr-auto text-left mb-4 text-gray-500">Pesquise aqui pela empilhadeirs que está buscando</h3>
              <div className="flex items-center gap-4">
                <div className="w-full relative">
                  <div className="relative w-full">
                    <input
                      type="text"
                      placeholder="Search forklifts..."
                      className="w-full px-4 py-3 pl-10 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  </div>
                  {/* <div className="absolute top-[110%] overflow-auto rounded-lg bg-[#fafbfd] w-full h-[300px] border border-gray-300">
                    <ul className="flez flex-col gap-8">
                      <li className="px-8 py-4 hover:bg-blue-100 cursor-pointer  flex gap-4 items-center justify-start">
                        <div className="w-[60px] h-[60px] rounded-full bg-white border border-1"  />
                        <div className="text-left text-gray-900 flex flex-col gap-1">
                          <h4 className="mb-0 font-semibold">Title</h4>
                          <span className="block italic text-gray-400">Little description</span>
                        </div>
                      </li>
                      <li className="px-8 py-4 hover:bg-blue-100 cursor-pointer  flex gap-4 items-center justify-start">
                        <div className="w-[60px] h-[60px] rounded-full bg-white border border-1"  />
                        <div className="text-left text-gray-900 flex flex-col gap-1">
                          <h4 className="mb-0 font-semibold">Title</h4>
                          <span className="block italic text-gray-400">Little description</span>
                        </div>
                      </li>
                      <li className="px-8 py-4 hover:bg-blue-100 cursor-pointer flex gap-4 items-center justify-start">
                        <div className="w-[60px] h-[60px] rounded-full bg-white border border-1"  />
                        <div className="text-left text-gray-900 flex flex-col gap-1">
                          <h4 className="mb-0 font-semibold">Title</h4>
                          <span className="block italic text-gray-400">Little description</span>
                        </div>
                      </li>
                    </ul>
                  </div> */}
                </div>
                
                <button className="cursor-pointer px-6 max-w-[200px] py-3 bg-[#21323F] text-white font-medium rounded-lg hover:bg-[#1a2a35] transition-all duration-200 flex items-center justify-center gap-2">
                  <Filter className="w-5 h-5" />
                  Search
                </button>
              </div>
              <div className="mt-4 flex items-center gap-8">
                <span className="text-gray-600">Advanced Filters</span>
                <span className="text-gray-600">Falar com um atendente</span>
                <span className="text-gray-600 text-xs mt-1 ml-auto">Suporte e Garantia 100% Confiavel</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="py-16 bg-[#fafbfd]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Forklifts
            </h2>
            <p className="text-xl text-gray-600">
              Browse our selection of quality forklifts from trusted vendors
            </p>
          </div>
          
          <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Product Card 1 */}
            <Link href="/product/3" className="block h-full">
              <div className="bg-white flex flex-col rounded-lg h-full shadow-md overflow-hidden hover:shadow-2xl transition-20 transition-shadow border border-gray-200 cursor-pointer group">
                <div className="flex items-center justify-center min-h-48 h-48 bg-gray-100">
                  <Truck className="w-16 h-16 text-[#21323F]" />
                </div>
                <div className="p-6 flex flex-col gap-4 h-full">
                  <h3 className="font-semibold text-lg text-gray-900 0 transition-colors">
                    Gas Forklift 5000 lbs
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Versatile for various applications
                  </p>
                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-xl font-bold text-[#21323F]">$18,500</span>
                    <span className="text-sm text-gray-500">Used</span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Product Card 2 */}
            <Link href="/product/3" className="block h-full">
              <div className="bg-white flex flex-col rounded-lg h-full shadow-md overflow-hidden hover:shadow-2xl transition-20 transition-shadow border border-gray-200 cursor-pointer group">
                <div className="flex items-center justify-center min-h-48 h-48 bg-gray-100">
                  <Truck className="w-16 h-16 text-[#21323F]" />
                </div>
                <div className="p-6 flex flex-col gap-4 h-full">
                  <h3 className="font-semibold text-lg text-gray-900 0 transition-colors">
                    Gas Forklift 5000 lbs
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Versatile for various applications
                  </p>
                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-xl font-bold text-[#21323F]">$18,500</span>
                    <span className="text-sm text-gray-500">Used</span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Product Card 3 */}
            <Link href="/product/3" className="block h-full">
              <div className="bg-white flex flex-col rounded-lg h-full shadow-md overflow-hidden hover:shadow-2xl transition-20 transition-shadow border border-gray-200 cursor-pointer group">
                <div className="flex items-center justify-center min-h-48 h-48 bg-gray-100">
                  <Truck className="w-16 h-16 text-[#21323F]" />
                </div>
                <div className="p-6 flex flex-col gap-4 h-full">
                  <h3 className="font-semibold text-lg text-gray-900 0 transition-colors">
                    Gas Forklift 5000 lbs
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Versatile for various applications
                  </p>
                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-xl font-bold text-[#21323F]">$18,500</span>
                    <span className="text-sm text-gray-500">Used</span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Product Card 4 */}
            <Link href="/product/3" className="block h-full">
              <div className="bg-white flex flex-col rounded-lg h-full shadow-md overflow-hidden hover:shadow-2xl transition-20 transition-shadow border border-gray-200 cursor-pointer group">
                <div className="flex items-center justify-center min-h-48 h-48 bg-gray-100">
                  <Truck className="w-16 h-16 text-[#21323F]" />
                </div>
                <div className="p-6 flex flex-col gap-4 h-full">
                  <h3 className="font-semibold text-lg text-gray-900 0 transition-colors">
                    Gas Forklift 5000 lbs
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Versatile for various applications
                  </p>
                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-xl font-bold text-[#21323F]">$18,500</span>
                    <span className="text-sm text-gray-500">Used</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* User Types Section */}
      <section className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-18 flex justify-between flex-start mb:flex-col">
            <h2 className="text-4xl md:text-5xl font-medium text-[#2985D9] mb-6">
            Why Choose Our Platform?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xlfont-medium">
              Whether you're buying, selling, renting, or brokering - <br /> we have the perfect solution for your needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Buyer */}
            <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-[#2985D9] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <UserCheck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-medium text-[#2985D9] mb-4 text-center">
                For Buyers
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Find the best forklift for your needs with our comprehensive search and comparison tools. 
                Get detailed specifications, verified reviews, and secure transactions.
              </p>
            </div>

            {/* Seller */}
            <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-[#2985D9] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-medium text-[#2985D9] mb-4 text-center">
                For Sellers
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Sell your forklift with security and no headaches. Our platform handles payments, 
                verification, and customer support so you can focus on your business.
              </p>
            </div>

            {/* Renter */}
            <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-[#2985D9] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-medium text-[#2985D9] mb-4 text-center">
                For Renters
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Offer rental services with no paperwork hassles. Our streamlined process makes 
                it easy to list, manage, and track your rental equipment.
              </p>
            </div>

            {/* Broker */}
            <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 group">
              <div className="w-16 h-16 bg-[#2985D9] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Handshake className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-medium text-[#2985D9] mb-4 text-center">
                For Brokers
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Connect sellers and buyers through our app. Earn commissions while providing 
                valuable services to both parties in the transaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-20 bg-[#2985D9] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl max-w-3xl mx-auto font-medium mb-6">
              Seja um dos primeiros<br /> anúnciantes  da nossa plataforma
            </h2>
            <p className="text-xl  text-gray-200 max-w-3xl mx-auto font-normal">
              We connect buyers, sellers, and renters!
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Multi-Vendor */}
              <div className="text-center bg-white/10 rounded-lg p-6 border border-white/20">
                <div className="w-16 h-16 bg-[#21323F] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-medium mb-4">
                  Multi-Vendor Marketplace
                </h3>
                <p className="text-gray-200 leading-relaxed">
                  Access thousands of forklifts from verified vendors nationwide. 
                  Compare prices, specifications, and reviews all in one place.
                </p>
              </div>

              {/* Middleman Services */}
              <div className="text-center bg-white/10 rounded-lg p-6 border border-white/20">
                <div className="w-16 h-16 bg-[#21323F] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-medium mb-4">
                  Secure Transactions
                </h3>
                <p className="text-gray-200 leading-relaxed">
                  We handle the middleman work - escrow services, quality verification, 
                  and secure payment processing to protect both buyers and sellers.
                </p>
              </div>

              {/* Buy, Sell, Rent */}
              <div className="text-center bg-white/10 rounded-lg p-6 border border-white/20">
                <div className="w-16 h-16 bg-[#21323F] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-medium mb-4">
                  Buy, Sell & Rent
                </h3>
                <p className="text-gray-200 leading-relaxed">
                  Whether you need to purchase, sell your equipment, or rent for 
                  short-term projects, our platform makes it simple and efficient.
                </p>
              </div>
            </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-12 text-gray-600 font-medium">
            Join thousands of businesses using our platform for their forklift needs
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/signup">
              <button className="px-10 py-4 border-2 border-[#21323F] text-[#21323F] font-medium rounded-md hover:bg-[#21323F] hover:text-white transition-all duration-200l">
                Browse Forklifts
              </button>
            </Link>
            <Link href="/signup">
              <button className="px-10 py-4 border-2 border-[#21323F] text-[#21323F] font-medium rounded-md hover:bg-[#21323F] hover:text-white transition-all duration-200">
                List Your Equipment
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
    </main>
  );
}
