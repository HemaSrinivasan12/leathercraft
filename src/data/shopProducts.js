/**
 * Shop catalog: exactly 5 products per category (8 categories = 40 total).
 * IDs 1–40 are sequential; use same list on listing + detail pages.
 */
export const SHOP_PRODUCTS = [
  // Bags (1–5)
  { id: 1, name: 'Classic Leather Tote', price: 299, category: 'Bags', image: 'https://cdna.lystit.com/1200/630/tr/photos/coachoutlet/c65dce41/coach-Black-Maggie-Small-Tote-Bag-In-Signature-Leather.jpeg', description: 'Spacious full-grain leather tote with reinforced handles—ideal for work and weekend trips.' },
  { id: 2, name: 'Signature Crossbody', price: 699, category: 'Bags', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&h=600&fit=crop', description: 'Hands-free crossbody with adjustable strap and secure zip pockets for daily essentials.' },
  { id: 3, name: 'Leather Weekender', price: 899, category: 'Bags', image: 'https://m.media-amazon.com/images/I/81XDzagEeKL._AC_SL1500_.jpg', description: 'Large-capacity weekender in rich leather—built for short getaways and gym runs.' },
  { id: 4, name: 'Executive Briefcase', price: 499, category: 'Bags', image: 'https://tse2.mm.bing.net/th/id/OIP.91citjZgL869adk-Wa9a1gHaHa?pid=Api&P=0&h=180', description: 'Structured briefcase with laptop sleeve and polished hardware for a sharp office look.' },
  { id: 5, name: 'Canvas Messenger Bag', price: 899, category: 'Bags', image: 'https://cdn.shopify.com/s/files/1/1836/3413/products/mens-shoulder-bag-messenger-green-60403-3_2048x.jpg?v=1532204256', description: 'Casual messenger pairing leather trim with durable canvas for everyday carry.' },

  // Wallets (6–10)
  { id: 6, name: 'Minimalist Wallet', price: 899, category: 'Wallets', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=400&fit=crop', description: 'Ultra-slim wallet for cards and cash—vegetable-tanned leather that ages beautifully.' },
  { id: 7, name: 'Bifold Leather Wallet', price: 1299, category: 'Wallets', image: 'https://tse1.mm.bing.net/th/id/OIP.MU5NTfgvZMDzlcypFTUIdgHaHa?pid=Api&P=0&h=180', description: 'Classic bifold with multiple card slots and a clean, timeless profile.' },
  { id: 8, name: 'Trifold Wallet', price: 199, category: 'Wallets', image: 'https://m.media-amazon.com/images/I/81hfkFOXbJL._AC_SL1435_.jpg', description: 'Compact trifold design with organized sections for bills and receipts.' },
  { id: 9, name: 'Card Holder Slim', price: 599, category: 'Wallets', image: 'https://tse3.mm.bing.net/th/id/OIP.uXZR3ei1GNMRDIjl1yGWYQHaHa?pid=Api&P=0&h=180', description: 'Minimal card holder—front-pocket friendly with a premium leather finish.' },
  { id: 10, name: 'Zip Around Wallet', price: 149, category: 'Wallets', image: 'https://cdn.shopify.com/s/files/1/0248/8472/products/marshal-black-womens-wallet-genuine-leather-double-zip-around-phone-clutch-large-travel-purse-ladies-wallet-4575gtbk-leather-wallets-for-mens-5983966691390_2048x.jpg?v=1589331066', description: 'Zip-around security with room for cards, coins, and travel essentials.' },

  // Shoes (11–15)
  { id: 11, name: 'Leather Oxford Shoes', price: 3999, category: 'Shoes', image: 'https://tse1.mm.bing.net/th/id/OIP.MNfDcaOjbasatxNfgRxCXgHaHa?pid=Api&P=0&h=180', description: 'Dress oxfords with polished leather uppers—perfect for formal and office wear.' },
  { id: 12, name: 'Leather Loafers', price: 2999, category: 'Shoes', image: 'https://tse2.mm.bing.net/th/id/OIP.fOT_6rpJbTdEY_yShnlIYAHaLH?pid=Api&P=0&h=180', description: 'Slip-on loafers combining comfort with a refined silhouette.' },
  { id: 13, name: 'Leather Boots', price: 3499, category: 'Shoes', image:'https://outdoor-and-country-res.cloudinary.com/image/upload/e_trim:2/bo_8px_solid_white/c_pad,b_white,w_1000,h_1200,f_auto,q_auto/v1663258092/product/320204.jpg', description: 'Sturdy leather boots with grip and support for daily urban wear.' },
  { id: 14, name: 'Leather Dress Shoes', price: 2299, category: 'Shoes', image: 'https://tse3.mm.bing.net/th/id/OIP.ntdUvbQXI9KNyis0o2-wGAHaEe?pid=Api&P=0&h=180', description: 'Premium dress shoes with sleek lines for weddings and events.' },
  { id: 15, name: 'Leather Sneakers', price: 2499, category: 'Shoes', image: 'https://tse4.mm.bing.net/th/id/OIP.X1Cetip_GqqWLNfRGJfoYQHaHs?pid=Api&P=0&h=180', description: 'Casual leather sneakers—easy to pair with jeans or chinos.' },

  // Belts (16–20)
  { id: 16, name: 'Classic Leather Belt', price: 799, category: 'Belts', image: 'https://i5.walmartimages.com/seo/Men-s-Belt-Genuine-Leather-Dress-Belts-for-Men-with-Single-Prong-Buckle-Classic-Fashion-Design-for-Work-Business-and-Casual-Brown-36in_a5135d19-826f-499b-8cf7-d70f3e9b3228_1.dd9a82b10d178223eef4e38e811b5e72.jpeg', description: 'Everyday belt with a solid buckle and genuine leather strap.' },
  { id: 17, name: 'Braided Leather Belt', price: 999, category: 'Belts', image: 'https://tse2.mm.bing.net/th/id/OIP.hy1zA5bLQVJQlfWWIpYeRwHaIi?pid=Api&P=0&h=180', description: 'Textured braided style that adds character to denim and chinos.' },
  { id: 18, name: 'Canvas Web Belt', price: 599, category: 'Belts', image: 'https://tse1.mm.bing.net/th/id/OIP.5XEooIFQufaXjVH2z8LGTQHaHa?pid=Api&P=0&h=180', description: 'Lightweight web belt with leather accents—great for casual outfits.' },
  { id: 19, name: 'Reversible Leather Belt', price: 299, category: 'Belts', image: 'https://tse4.mm.bing.net/th/id/OIP.KQENG8Mpvvx7AEn6SblyLgAAAA?pid=Api&P=0&h=180', description: 'Two looks in one—flip for a second color on the reverse side.' },
  { id: 20, name: 'Dress Belt Leather', price: 599, category: 'Belts', image: 'https://tse3.mm.bing.net/th/id/OIP.V7ne-giSSHbBuQciGaicSAHaEQ?pid=Api&P=0&h=180', description: 'Sleek dress belt with a polished buckle for formal occasions.' },
  // Perfumes (21–25)
  { id: 21, name: 'Midnight Rose Perfume', price: 1999, category: 'Perfumes', image: 'https://cdn.shopify.com/s/files/1/0259/7733/products/lancome-tresor-midnight-rose_1024x1024.png?v=1533438144', description: 'Floral evening scent with rose and soft woody undertones.' },
  { id: 22, name: 'Oud & Leather Scent', price: 2499, category: 'Perfumes', image: 'https://i5.walmartimages.com/asr/17c177be-7b71-490d-aba4-612f158f452c.75a70aa12b168815c4ec4e9daf754dde.jpeg', description: 'Bold oud layered with smoky leather for a statement fragrance.' },
  { id: 23, name: 'Vanilla & Amber', price: 1799, category: 'Perfumes', image: 'https://fimgs.net/photogram/p1200/cl/wi/yorIqmp0Lx2VOKt9.jpg', description: 'Warm vanilla and amber—cozy and long-lasting on skin.' },
  { id: 24, name: 'Sandalwood Musk', price: 2299, category: 'Perfumes', image: 'https://i5.walmartimages.com/seo/Zoha-Sandalwood-Perfume-Oil-Alcohol-Free-Long-Lasting-Sandal-Wood-Women-Men-Hypoallergenic-Travel-Size-Sandalwood-Fragrance-Oil-Roll-On_8b361136-6bb2-4224-bf8b-cf8d2fdca194.4a4806e7095e6e57ec59992c2b7e40b7.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF', description: 'Creamy sandalwood with clean musk for an everyday signature.' },
  { id: 25, name: 'Jasmine & White Tea', price: 1599, category: 'Perfumes', image: 'https://tse4.mm.bing.net/th/id/OIP.rSxN3hGh-dgw-C8W-4rgsQHaG0?pid=Api&P=0&h=180', description: 'Fresh jasmine lifted by airy white tea notes.' },

  // Water Bottles (26–30)
  { id: 26, name: 'Insulated Stainless Steel Bottle', price: 899, category: 'Water Bottles', image: 'https://i5.walmartimages.com/asr/1cf8d78d-5a3e-4c91-8e1d-68d64aa81617.5a726f0990af1a03955b21f18dc24cac.jpeg?odnWidth=1000&odnHeight=1000&odnBg=ffffff', description: 'Double-wall insulation keeps drinks cold for hours.' },
  { id: 27, name: 'Glass Water Bottle', price: 699, category: 'Water Bottles', image: ' https://tse1.mm.bing.net/th/id/OIP.-zYwO7yIY7YRmLwk8DDBfQHaHa?pid=Api&P=0&h=180', description: 'Borosilicate glass bottle with protective sleeve—pure taste, no metallic notes.' },
  { id: 28, name: 'Copper Vacuum Insulated Bottle', price: 1299, category: 'Water Bottles', image: ' https://tse1.mm.bing.net/th/id/OIP.C_vBUk7pnQtkWBkiN3lZJAHaHa?pid=Api&P=0&h=180', description: 'Premium copper-lined vacuum build for temperature retention.' },
  { id: 29, name: 'BPA Free Plastic Bottle', price: 499, category: 'Water Bottles', image: ' https://tse4.mm.bing.net/th/id/OIP.NVBiF-u1EDTa9yBeUV4R0QHaHa?pid=Api&P=0&h=180', description: 'Lightweight, durable bottle for gym and travel.' },
  { id: 30, name: 'Collapsible Water Bottle', price: 799, category: 'Water Bottles', image: ' https://m.media-amazon.com/images/I/612ZflTj19L.jpg', description: 'Space-saving design that folds when empty—great for bags.' },

  // Flasks (31–35)
  { id: 31, name: 'Classic Stainless Steel Flask', price: 1499, category: 'Flasks', image: ' https://www.outbackjacks.ie/img/product/stanley-classic-legendary-stainless-steel-flask-075l-ash-6004883-1600.jpg', description: 'Sleek steel flask with leak-resistant cap for discreet carry.' },
  { id: 32, name: 'Leather Wrapped Flask', price: 1899, category: 'Flasks', image:  'https://tse4.mm.bing.net/th/id/OIP.JvUHd6XOa6cxS6BF11_oUQHaHa?pid=Api&P=0&h=180', description: 'Handsome leather wrap elevates the classic hip flask.' },
  { id: 33, name: 'Vintage Copper Flask', price: 999, category: 'Flasks', image:  'https://i.etsystatic.com/23895918/r/il/e541b6/6138156292/il_1080xN.6138156292_ecyl.jpg', description: 'Warm copper finish with a nostalgic, artisan feel.' },
  { id: 34, name: 'Engraved Silver Flask', price: 2999, category: 'Flasks', image:  'https://tse2.mm.bing.net/th/id/OIP.jrsvlDloabdFfXqUmdsKZAHaHa?pid=Api&P=0&h=180', description: 'Polished metal body ready for custom engraving—gift-ready.' },
  { id: 35, name: 'Thermos Flask', price: 1699, category: 'Flasks', image: 'https://images.hardloop.fr/722362-large_default/hydro-flask-stainless-steel-wine-bottle-h24-bundle-gourde.jpg', description: 'Insulated flask for hot coffee or cold drinks on the go.' },

  // Purses (36–40)
  { id: 36, name: 'Elegant Clutch', price: 1299, category: 'Purses', image: ' https://i5.walmartimages.com/seo/GAEKEAO-Cross-Body-Purses-for-Women-Crossbody-Bag-Small-Crossbody-Purses-Leather-Cross-body-Bags-Trendy-Shoulder-Handbags_e707c87b-8000-4dd5-bbae-e4a071f40c5e.25a26b6570b5b45034dc14bb20e4297e.jpeg', description: 'Evening clutch with clean lines—pairs with dresses and formal wear.' },
  { id: 37, name: 'Evening Envelope Clutch', price: 999, category: 'Purses', image: 'https://i.etsystatic.com/17721401/r/il/a74d51/2062830044/il_fullxfull.2062830044_b6bj.jpg ', description: 'Envelope silhouette, slim profile for nights out.' },
  { id: 38, name: 'Beaded Evening Bag', price: 1599, category: 'Purses', image: 'https://images-na.ssl-images-amazon.com/images/I/71ekW51spLL.jpg' , description: 'Statement beading catches the light—perfect for celebrations.' },
  { id: 39, name: 'Leather Wristlet', price: 799, category: 'Purses', image: ' https://tse1.mm.bing.net/th/id/OIP.XiIpsYSRMHa8A6qPTEkOzwHaFV?pid=Api&P=0&h=180', description: 'Compact wristlet for phone, cards, and keys.' },
  { id: 40, name: 'Metallic Frame Clutch', price: 1899, category: 'Purses', image: ' https://tse4.mm.bing.net/th/id/OIP.SwkdbF78IsKqJfChKzMW8AHaHa?pid=Api&P=0&h=180', description: 'Vintage-inspired frame closure with a luxe metallic kiss-lock.' },
]

export const SHOP_CATEGORIES = [
  'All',
  'Bags',
  'Wallets',
  'Shoes',
  'Belts',
  'Perfumes',
  'Water Bottles',
  'Flasks',
  'Purses',
]
