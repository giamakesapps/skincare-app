import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle,
  Eye,
  Heart,
  Home,
  MessageCircle,
  Plus,
  Scan,
  Share2,
  ShoppingCart,
  Sparkles,
  Star,
  Upload,
  User,
  Users,
  Zap,
} from 'lucide-react';

const SkinCaredApp = () => {
  const [activeTab, setActiveTab] = useState('shelf');
  const [userShelf, setUserShelf] = useState([
    {
      id: 1,
      name: 'CeraVe Moisturizing Cream',
      brand: 'CeraVe',
      category: 'Moisturizer',
      rating: 4.5,
      image: '🫙',
      position: { x: 80, y: 120 },
      color: '#E8F4FD',
    },
    {
      id: 2,
      name: 'The Ordinary Niacinamide',
      brand: 'The Ordinary',
      category: 'Serum',
      rating: 4.2,
      image: '🧴',
      position: { x: 180, y: 100 },
      color: '#F0E6FF',
    },
    {
      id: 3,
      name: 'Neutrogena Cleanser',
      brand: 'Neutrogena',
      category: 'Cleanser',
      rating: 4.0,
      image: '🧽',
      position: { x: 280, y: 110 },
      color: '#FFF2E6',
    },
  ]);
  const [selectedShelfProduct, setSelectedShelfProduct] = useState(null);
  const [currentTheme, setCurrentTheme] = useState('sageGold');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [skinConcerns, setSkinConcerns] = useState([]);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [showScanner, setShowScanner] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const fileInputRef = useRef(null);

  const themes = {
    sageGold: {
      name: '🌿✨ Sage + Gold',
      primary: 'from-green-500 via-yellow-500 to-orange-500',
      secondary: 'from-emerald-400 to-yellow-500',
      accent: 'from-green-400 to-orange-500',
      background: 'from-green-50 via-yellow-50 to-orange-50',
      cardBg: 'from-emerald-50 to-yellow-50',
      vanityBg: 'from-emerald-100 to-yellow-100',
      textGradient: 'from-green-600 via-yellow-500 to-orange-500',
    },
    serum: {
      name: '💧 Serum Dreams',
      primary: 'from-purple-500 via-pink-500 to-blue-500',
      secondary: 'from-purple-400 to-pink-500',
      accent: 'from-blue-400 to-purple-500',
      background: 'from-pink-50 via-purple-50 to-blue-50',
      cardBg: 'from-purple-50 to-pink-50',
      vanityBg: 'from-pink-100 to-purple-100',
      textGradient: 'from-purple-600 via-pink-500 to-blue-500',
    },
    golden: {
      name: '✨ Golden Hour',
      primary: 'from-yellow-500 via-orange-500 to-pink-500',
      secondary: 'from-orange-400 to-pink-500',
      accent: 'from-yellow-400 to-orange-500',
      background: 'from-yellow-50 via-orange-50 to-pink-50',
      cardBg: 'from-orange-50 to-yellow-50',
      vanityBg: 'from-orange-100 to-yellow-100',
      textGradient: 'from-orange-600 via-yellow-500 to-pink-500',
    },
    ocean: {
      name: '🌊 Ocean Breeze',
      primary: 'from-blue-500 via-teal-500 to-green-500',
      secondary: 'from-teal-400 to-blue-500',
      accent: 'from-cyan-400 to-teal-500',
      background: 'from-blue-50 via-teal-50 to-green-50',
      cardBg: 'from-teal-50 to-blue-50',
      vanityBg: 'from-teal-100 to-blue-100',
      textGradient: 'from-blue-600 via-teal-500 to-green-500',
    },
    sunset: {
      name: '🌅 Sunset Glow',
      primary: 'from-red-500 via-pink-500 to-purple-500',
      secondary: 'from-pink-400 to-red-500',
      accent: 'from-red-400 to-pink-500',
      background: 'from-red-50 via-pink-50 to-purple-50',
      cardBg: 'from-pink-50 to-red-50',
      vanityBg: 'from-pink-100 to-red-100',
      textGradient: 'from-red-600 via-pink-500 to-purple-500',
    },
    sage: {
      name: '🌿 Sage Garden',
      primary: 'from-green-500 via-emerald-500 to-teal-500',
      secondary: 'from-emerald-400 to-green-500',
      accent: 'from-green-400 to-emerald-500',
      background: 'from-green-50 via-emerald-50 to-teal-50',
      cardBg: 'from-emerald-50 to-green-50',
      vanityBg: 'from-emerald-100 to-green-100',
      textGradient: 'from-green-600 via-emerald-500 to-teal-500',
    },
    lavender: {
      name: '💜 Lavender Dreams',
      primary: 'from-purple-500 via-violet-500 to-indigo-500',
      secondary: 'from-violet-400 to-purple-500',
      accent: 'from-purple-400 to-violet-500',
      background: 'from-purple-50 via-violet-50 to-indigo-50',
      cardBg: 'from-violet-50 to-purple-50',
      vanityBg: 'from-violet-100 to-purple-100',
      textGradient: 'from-purple-600 via-violet-500 to-indigo-500',
    },
  };

  const theme = themes[currentTheme];

  const communityPosts = [
    {
      id: 1,
      user: 'Emma Rose',
      avatar: '👩‍🦰',
      routine: 'Glass Skin Morning Routine ✨',
      products: [
        'Gentle Foam Cleanser',
        'Hyaluronic Acid Serum',
        'Vitamin C Serum',
        'Dewy Moisturizer',
        'SPF 50',
      ],
      likes: 156,
      comments: 23,
      image: '📸',
      timeAgo: '3h ago',
      skinType: 'Combination',
    },
    {
      id: 2,
      user: 'Alex Chen',
      avatar: '👨‍🦱',
      routine: 'Anti-Aging Night Ritual 🌙',
      products: ['Oil Cleanser', 'BHA Toner', 'Retinol Serum', 'Peptide Cream'],
      likes: 89,
      comments: 15,
      image: '📸',
      timeAgo: '6h ago',
      skinType: 'Mature',
    },
  ];

  const aiSuggestions = [
    {
      concern: 'Acne',
      solutions: [
        {
          product: 'Salicylic Acid 2% Serum',
          brand: "Paula's Choice",
          price: '$29',
          rating: 4.6,
          availability: 'In Stock',
        },
        {
          product: 'Niacinamide 10% Serum',
          brand: 'The Ordinary',
          price: '$7',
          rating: 4.3,
          availability: 'In Stock',
        },
      ],
    },
    {
      concern: 'Dark Spots',
      solutions: [
        {
          product: 'Vitamin C 20% Serum',
          brand: 'Skinceuticals',
          price: '$165',
          rating: 4.7,
          availability: 'Limited Stock',
        },
        {
          product: 'Alpha Arbutin 2% Serum',
          brand: 'The Ordinary',
          price: '$9',
          rating: 4.4,
          availability: 'In Stock',
        },
      ],
    },
  ];

  const handleProductTap = (product) => {
    setSelectedShelfProduct(product);
  };

  const removeProductFromShelf = (productId) => {
    setUserShelf((prev) => prev.filter((item) => item.id !== productId));
    setSelectedShelfProduct(null);
  };

  const analyzeWithAI = () => {
    const analysis = {
      score: 92,
      skinProfile: 'Combination, Acne-Prone',
      insights: [
        'Excellent hydrating routine foundation 💧',
        'Great active ingredient balance ⚖️',
        'Perfect morning-to-night transition 🌅➡️🌙',
      ],
      warnings: [
        'Consider patch testing new actives together 🧪',
        'Missing SPF in morning routine ☀️',
      ],
      recommendations: [
        {
          product: 'Hyaluronic Acid Serum',
          reason: 'Boost hydration between active steps',
          price: '$12',
          brand: 'The INKEY List',
        },
        {
          product: 'Mineral SPF 30',
          reason: 'Essential UV protection for active users',
          price: '$18',
          brand: 'EltaMD',
        },
      ],
    };
    setAiAnalysis(analysis);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setTimeout(() => {
        const mockIngredients = [
          'Water',
          'Niacinamide',
          'Pentylene Glycol',
          'Zinc PCA',
          'Dimethyl Isosorbide',
          'Tamarindus Indica Seed Gum',
          'Xanthan Gum',
          'Isoceteth-20',
          'Ethoxydiglycol',
          'Phenoxyethanol',
        ];

        const uploadAnalysis = {
          productName: 'Niacinamide 10% + Zinc 1%',
          brand: 'The Ordinary',
          keyIngredients: ['Niacinamide (10%)', 'Zinc PCA (1%)'],
          benefits: ['Oil control', 'Pore appearance', 'Skin texture'],
          suitableFor: ['Oily skin', 'Combination skin', 'Acne-prone skin'],
          warnings: ['May cause irritation if overused', 'Start with lower frequency'],
          ingredients: mockIngredients,
        };

        setSelectedProduct(uploadAnalysis);
        setShowUpload(false);
      }, 2000);
    }
  };

  const renderVanityShelf = () => (
    <div className={`bg-gradient-to-b ${theme.background} p-6 min-h-screen transition-all duration-500`}>
      {/* Theme Selector */}
      <div className="mb-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {Object.entries(themes).map(([key, themeOption]) => (
            <button
              key={key}
              onClick={() => setCurrentTheme(key)}
              className={`flex-shrink-0 px-3 py-2 rounded-full text-xs font-medium transition-all ${
                currentTheme === key
                  ? `bg-gradient-to-r ${themeOption.primary} text-white shadow-lg`
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {themeOption.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <div>
          <h2
            className={`text-2xl font-bold bg-gradient-to-r ${theme.textGradient} bg-clip-text text-transparent`}
          >
            My Vanity
          </h2>
          <p className="text-sm text-gray-500">Tap products to view details</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowScanner(true)}
            className={`bg-gradient-to-r ${theme.accent} text-white px-3 py-2 rounded-full flex items-center gap-1 text-sm hover:shadow-lg transition-all`}
          >
            <Scan className="w-4 h-4" />
            Scan
          </button>
          <button
            onClick={() => setShowUpload(true)}
            className={`bg-gradient-to-r ${theme.secondary} text-white px-3 py-2 rounded-full flex items-center gap-1 text-sm hover:shadow-lg transition-all`}
          >
            <Upload className="w-4 h-4" />
            Upload
          </button>
          <button
            onClick={analyzeWithAI}
            className={`bg-gradient-to-r ${theme.primary} text-white px-3 py-2 rounded-full flex items-center gap-1 text-sm hover:shadow-lg transition-all`}
          >
            <Sparkles className="w-4 h-4" />
            AI Analyze
          </button>
        </div>
      </div>

      {/* My Products Row */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">My Products</h3>
        <div className="flex gap-3 overflow-x-auto pb-3">
          {userShelf.map((product) => (
            <div
              key={`shelf-${product.id}`}
              onClick={() => handleProductTap(product)}
              className={`flex-shrink-0 bg-white rounded-xl shadow-md p-3 w-20 h-24 flex flex-col items-center justify-center hover:shadow-lg transition-all cursor-pointer border-2 border-transparent hover:border-opacity-50`}
            >
              <div className="text-2xl mb-1">{product.image}</div>
              <div className="text-xs text-center font-medium text-gray-700 leading-tight">
                {product.name.split(' ')[0]}
              </div>
              <div className="flex items-center mt-1">
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                <span className="text-xs text-gray-500 ml-1">{product.rating}</span>
              </div>
            </div>
          ))}
          <div
            className={`flex-shrink-0 bg-gradient-to-br ${theme.cardBg} rounded-xl shadow-md p-3 w-20 h-24 flex flex-col items-center justify-center border-2 border-dashed border-current border-opacity-30 cursor-pointer hover:border-opacity-50 transition-all`}
          >
            <Plus className="w-6 h-6 text-current opacity-60 mb-1" />
            <span className="text-xs text-current opacity-80 text-center font-medium">Add Product</span>
          </div>
        </div>
      </div>

      {/* Vanity Mirror and Shelf */}
      <div className="relative">
        {/* Mirror */}
        <div className="bg-gradient-to-b from-gray-100 to-gray-200 rounded-t-full h-32 mb-4 relative overflow-hidden border-4 border-white shadow-lg">
          <div className={`absolute inset-4 bg-gradient-to-b ${theme.cardBg} rounded-t-full opacity-30`}></div>
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-gray-400 text-xs">
            ✨ Your glow-up journey ✨
          </div>
        </div>

        {/* Vanity Surface */}
        <div
          className={`relative bg-gradient-to-b ${theme.vanityBg} rounded-2xl shadow-xl min-h-[20rem] border-4 border-white transition-all duration-500`}
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 20%, rgba(255,255,255,0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
              radial-gradient(circle at 60% 40%, rgba(255,255,255,0.1) 0%, transparent 50%)
            `,
          }}
        >
          {/* Vanity Lights */}
          <div className="absolute top-0 left-0 right-0 flex justify-center -mt-2">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 bg-yellow-300 rounded-full mx-1 shadow-md border border-yellow-400 animate-pulse"
              ></div>
            ))}
          </div>

          {/* Products on Vanity */}
          <div className="absolute inset-0 p-4">
            {userShelf.map((product) => (
              <div
                key={product.id}
                onClick={() => handleProductTap(product)}
                style={{
                  position: 'absolute',
                  left: product.position.x,
                  top: product.position.y,
                  cursor: 'pointer',
                }}
                className="group relative"
              >
                <div
                  className="bg-white rounded-2xl shadow-lg p-3 w-24 h-28 flex flex-col items-center justify-center hover:shadow-xl transition-all transform hover:scale-105 border-2 border-opacity-50"
                  style={{ borderColor: product.color }}
                >
                  <div className="text-3xl mb-2">{product.image}</div>
                  <div className="text-xs text-center font-medium text-gray-700 leading-tight px-1">
                    {product.name.split(' ').slice(0, 2).join(' ')}
                  </div>
                  <div className="flex items-center mt-1">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span className="text-xs text-gray-500 ml-1">{product.rating}</span>
                  </div>
                </div>

                {/* Product hover tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Tap to edit • {product.name}
                </div>
              </div>
            ))}
          </div>

          <div className="absolute bottom-4 left-4 text-gray-500 text-sm flex items-center gap-1">
            <Sparkles className="w-4 h-4" />
            Tap products to view and edit
          </div>
        </div>
      </div>

      {/* Product Detail Card */}
      {selectedShelfProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 m-4 max-w-sm w-full">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="text-4xl">{selectedShelfProduct.image}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{selectedShelfProduct.name}</h3>
                  <p className="text-sm text-gray-600">{selectedShelfProduct.brand}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">{selectedShelfProduct.rating}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedShelfProduct(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-3 border border-purple-100">
                <h4 className="font-semibold text-purple-700 text-sm mb-1">Category</h4>
                <p className="text-gray-700 text-sm">{selectedShelfProduct.category}</p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-3 border border-blue-100">
                <h4 className="font-semibold text-blue-700 text-sm mb-1">Usage Tips</h4>
                <p className="text-gray-700 text-sm">
                  {selectedShelfProduct.category === 'Serum' &&
                    'Apply after cleansing, before moisturizer'}
                  {selectedShelfProduct.category === 'Moisturizer' &&
                    'Use as final step in routine, morning and night'}
                  {selectedShelfProduct.category === 'Cleanser' &&
                    'Gentle circular motions, rinse with lukewarm water'}
                </p>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => removeProductFromShelf(selectedShelfProduct.id)}
                className="flex-1 bg-red-100 text-red-700 py-3 rounded-full hover:bg-red-200 transition-colors font-medium"
              >
                Remove from Shelf
              </button>
              <button
                onClick={() => setSelectedShelfProduct(null)}
                className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-full hover:shadow-lg transition-all font-medium"
              >
                Keep on Shelf
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Analysis Results */}
      {aiAnalysis && (
        <div className="mt-6 bg-white rounded-2xl shadow-lg p-6 border border-purple-100">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                AI Skincare Analysis
              </h3>
              <p className="text-sm text-gray-500">Skin Profile: {aiAnalysis.skinProfile}</p>
            </div>
            <div className="ml-auto bg-gradient-to-r from-green-400 to-green-500 text-white px-4 py-2 rounded-full text-sm font-bold">
              {aiAnalysis.score}/100
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4">
              <h4 className="font-semibold text-green-700 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                What's Working
              </h4>
              {aiAnalysis.insights.map((insight, idx) => (
                <p key={idx} className="text-sm text-gray-700 mb-2">
                  • {insight}
                </p>
              ))}
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4">
              <h4 className="font-semibold text-amber-700 mb-3 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Watch Out For
              </h4>
              {aiAnalysis.warnings.map((warning, idx) => (
                <p key={idx} className="text-sm text-gray-700 mb-2">
                  • {warning}
                </p>
              ))}
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4">
              <h4 className="font-semibold text-purple-700 mb-3 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                AI Suggestions
              </h4>
              {aiAnalysis.recommendations.map((rec, idx) => (
                <div key={idx} className="mb-3 p-2 bg-white rounded-lg border border-purple-100">
                  <p className="text-sm font-medium text-gray-800">{rec.product}</p>
                  <p className="text-xs text-gray-600 mb-1">{rec.reason}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-purple-600 font-medium">{rec.brand}</span>
                    <button className="text-xs bg-purple-500 text-white px-2 py-1 rounded-full hover:bg-purple-600 transition-colors">
                      {rec.price} - Buy
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Scanner Modal */}
      {showScanner && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 m-4 max-w-sm w-full">
            <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">Scan Product Barcode</h3>
            <div className="bg-gray-100 rounded-xl h-48 flex items-center justify-center mb-4">
              <div className="text-center">
                <Scan className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Position barcode within frame</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowScanner(false)}
                className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-full hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-full hover:shadow-lg transition-all">
                Scan Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 m-4 max-w-sm w-full">
            <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">Upload Ingredient List</h3>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl h-48 flex items-center justify-center mb-4 border-2 border-dashed border-purple-200">
              <div className="text-center">
                <Upload className="w-12 h-12 text-purple-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-2">Take photo of ingredient list</p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sm text-purple-600 underline"
                >
                  Choose from gallery
                </button>
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowUpload(false)}
                className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-full hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-full hover:shadow-lg transition-all"
              >
                Upload Photo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Analysis Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 m-4 max-w-md w-full max-h-96 overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-800">{selectedProduct.productName}</h3>
                <p className="text-sm text-gray-600">{selectedProduct.brand}</p>
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-purple-700 mb-2">Key Ingredients</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.keyIngredients.map((ingredient, idx) => (
                    <span
                      key={idx}
                      className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-green-700 mb-2">Benefits</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.benefits.map((benefit, idx) => (
                    <span key={idx} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs">
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-blue-700 mb-2">Suitable For</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.suitableFor.map((skin, idx) => (
                    <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs">
                      {skin}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button className="w-full mt-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-full hover:shadow-lg transition-all flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" />
              Add to My Vanity
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderCommunity = () => (
    <div className={`bg-gradient-to-b ${theme.background} p-6 min-h-screen transition-all duration-500`}>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2
            className={`text-2xl font-bold bg-gradient-to-r ${theme.textGradient} bg-clip-text text-transparent`}
          >
            Skincare Community
          </h2>
          <p className="text-sm text-gray-500">Share your glow-up journey</p>
        </div>
        <button
          className={`bg-gradient-to-r ${theme.secondary} text-white px-4 py-2 rounded-full flex items-center gap-2 hover:shadow-lg transition-all`}
        >
          <Plus className="w-4 h-4" />
          Share Routine
        </button>
      </div>

      <div className="space-y-6">
        {communityPosts.map((post) => (
          <div key={post.id} className="bg-white rounded-2xl shadow-lg p-6 border border-purple-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-2xl">{post.avatar}</div>
              <div>
                <h3 className="font-semibold text-gray-800">{post.user}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-2 py-1 rounded-full">
                    {post.skinType}
                  </span>
                  <span className="text-sm text-gray-500">{post.timeAgo}</span>
                </div>
              </div>
            </div>

            <h4
              className={`text-lg font-semibold bg-gradient-to-r ${theme.textGradient} bg-clip-text text-transparent mb-3`}
            >
              {post.routine}
            </h4>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
              {post.products.map((product, idx) => (
                <div
                  key={idx}
                  className={`bg-gradient-to-br ${theme.cardBg} rounded-xl p-3 text-center border border-current border-opacity-10`}
                >
                  <div className="text-lg mb-1">
                    {idx === 0 ? '🧴' : idx === 1 ? '💧' : idx === 2 ? '✨' : idx === 3 ? '🫧' : '☀️'}
                  </div>
                  <div className="text-xs font-medium text-gray-700">{product}</div>
                </div>
              ))}
            </div>

            <div className={`flex items-center justify-between pt-4 border-t border-current border-opacity-10`}>
              <div className="flex items-center gap-6">
                <button className="flex items-center gap-2 text-gray-600 hover:text-pink-500 transition-colors">
                  <Heart className="w-5 h-5" />
                  <span className="text-sm font-medium">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-purple-500 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">{post.comments}</span>
                </button>
              </div>
              <button className="text-gray-600 hover:text-blue-500 transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAISolutions = () => (
    <div className={`bg-gradient-to-b ${theme.background} p-6 min-h-screen transition-all duration-500`}>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2
            className={`text-2xl font-bold bg-gradient-to-r ${theme.textGradient} bg-clip-text text-transparent`}
          >
            AI Skincare Solutions
          </h2>
          <p className="text-sm text-gray-500">Personalized recommendations just for you</p>
        </div>
        <div className={`w-10 h-10 bg-gradient-to-r ${theme.primary} rounded-full flex items-center justify-center`}>
          <Sparkles className="w-5 h-5 text-white" />
        </div>
      </div>

      <div className="mb-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-purple-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Eye className="w-5 h-5 text-purple-500" />
            Tell me your skin concerns
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {['Acne', 'Dark Spots', 'Fine Lines', 'Dryness', 'Oily T-Zone', 'Sensitivity', 'Large Pores', 'Dullness'].map(
              (concern) => (
                <button
                  key={concern}
                  onClick={() => {
                    if (skinConcerns.includes(concern)) {
                      setSkinConcerns((prev) => prev.filter((c) => c !== concern));
                    } else {
                      setSkinConcerns((prev) => [...prev, concern]);
                    }
                  }}
                  className={`p-3 rounded-xl text-sm font-medium transition-all ${
                    skinConcerns.includes(concern)
                      ? `bg-gradient-to-r ${theme.primary} text-white shadow-lg`
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {concern}
                </button>
              )
            )}
          </div>

          {skinConcerns.length > 0 && (
            <button
              className={`w-full bg-gradient-to-r ${theme.accent} text-white py-3 rounded-full hover:shadow-lg transition-all flex items-center justify-center gap-2`}
            >
              <Zap className="w-4 h-4" />
              Get AI Recommendations
            </button>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {aiSuggestions.map((suggestion, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-lg p-6 border border-purple-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm">
                {idx + 1}
              </div>
              Solutions for {suggestion.concern}
            </h3>

            <div className="grid gap-4">
              {suggestion.solutions.map((solution, sIdx) => (
                <div
                  key={sIdx}
                  className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-800">{solution.product}</h4>
                      <p className="text-sm text-gray-600">{solution.brand}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-purple-600">{solution.price}</p>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-gray-600">{solution.rating}</span>
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          solution.availability === 'In Stock'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-orange-100 text-orange-700'
                        }`}
                      >
                        {solution.availability}
                      </span>
                    </div>
                  </div>

                  <button
                    className={`w-full bg-gradient-to-r ${theme.secondary} text-white py-2 rounded-full hover:shadow-lg transition-all flex items-center justify-center gap-2`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart - {solution.price}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-md mx-auto bg-white shadow-2xl min-h-screen">
      {/* Header */}
      <div className={`bg-gradient-to-r ${theme.primary} text-white p-4 transition-all duration-500`}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold flex items-baseline gap-1">
              <span
                className="font-light text-white opacity-90 tracking-wide"
                style={{ fontFamily: 'serif' }}
              >
                skin
              </span>
              <span className="font-black text-white tracking-tight">cared</span>
            </h1>
            <p className="text-xs opacity-90">Your AI skincare companion</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        {activeTab === 'shelf' && renderVanityShelf()}
        {activeTab === 'community' && renderCommunity()}
        {activeTab === 'ai' && renderAISolutions()}
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-purple-100 p-4 shadow-lg">
        <div className="flex justify-around">
          <button
            onClick={() => setActiveTab('shelf')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'shelf' ? 'text-purple-500' : 'text-gray-400 hover:text-purple-400'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-xs font-medium">My Vanity</span>
          </button>
          <button
            onClick={() => setActiveTab('community')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'community' ? 'text-pink-500' : 'text-gray-400 hover:text-pink-400'
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="text-xs font-medium">Community</span>
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'ai' ? 'text-blue-500' : 'text-gray-400 hover:text-blue-400'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span className="text-xs font-medium">AI Solutions</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkinCaredApp;
