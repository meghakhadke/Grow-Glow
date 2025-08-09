import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

const blogData = [
  {
    id: 1,
    title: 'How to Care for Indoor Plants During Winter',
    content: `Winter can be a challenging season for indoor plants due to reduced sunlight and dry air from heating systems. To help your plants thrive:
    
• Move plants closer to natural light sources like windows.  
• Reduce watering frequency as most plants need less water in winter.  
• Use a humidifier or pebble trays to maintain moisture in the air.  
• Keep plants away from radiators and cold drafts.  

Regularly check your plants for pests, and rotate them weekly to ensure even growth.`,
    author: 'Megha Khadke',
    date: 'July 10, 2025',
    category: 'Indoor Plants',
    readTime: '5 min read',
    image: 'https://api.a0.dev/assets/image?text=Indoor%20plants%20in%20winter%20with%20warm%20lighting&aspect=16:9',
  },
  {
    id: 2,
    title: 'Sustainable Gardening Practices for Beginners',
    content: `Sustainable gardening helps preserve resources and promotes a healthy environment. Start with:

• Composting kitchen scraps and yard waste.  
• Using rain barrels for water collection.  
• Planting native species that require less maintenance.  
• Avoiding chemical fertilizers and pesticides.  

These small steps make a big impact over time.`,
    author: 'Riya Patil',
    date: 'July 5, 2025',
    category: 'Sustainability',
    readTime: '8 min read',
    image: 'https://api.a0.dev/assets/image?text=Sustainable%20garden%20with%20compost%20and%20rainwater%20collection&aspect=16:9',
  },
  {
  id: 'organic-gardening',
  title: 'The Complete Guide to Organic Gardening',
  content: `Organic gardening is a method of growing plants—especially fruits and vegetables—without the use of synthetic fertilizers and pesticides. It emphasizes the use of natural processes and materials to create a healthy, sustainable garden ecosystem.

### Key Principles of Organic Gardening:

• **Soil Health** – Focus on enriching soil with compost, organic matter, and natural amendments. Healthy soil leads to healthy plants.  
• **Natural Pest Control** – Use beneficial insects, neem oil, and companion planting instead of chemical pesticides.  
• **Composting** – Turn food scraps and garden waste into rich, organic fertilizer.  
• **Crop Rotation** – Rotating crops helps reduce soil-borne diseases and balances nutrient use.  
• **Mulching** – Use organic mulch to retain moisture, suppress weeds, and improve soil structure.

Start small, observe nature, and adapt. Organic gardening is not only better for your health and the planet—it’s also deeply rewarding.`,
  author: 'Atish Bhurevar',
  date: 'July 12, 2025',
  category: 'Sustainability',
  readTime: '15 min read',
  image: 'https://api.a0.dev/assets/image?text=Person%20gardening%20with%20eco-friendly%20tools%20and%20organic%20soil&aspect=4:3',
},

  // Add other articles if needed
];

export default function BlogDetailPage() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
  const found = blogData.find(a => String(a.id) === id); // ✅ Fix: support both number and string
  setArticle(found);
}, [id]);


  if (!article) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Article Not Found</h2>
        <p className="text-gray-500">Sorry, the article you're looking for doesn't exist.</p>
        <Link to="/blog" className="text-green-600 hover:underline mt-4 inline-block">← Back to Articles</Link>
      </div>
    );
  }

  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <img 
          src={article.image} 
          alt={article.title} 
          className="w-full h-64 object-cover rounded-lg mb-8"
        />
        <div className="mb-6">
          <span className="text-green-600 text-sm font-medium">{article.category}</span>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 mb-2">{article.title}</h1>
          <div className="text-sm text-gray-500">
            <span>By {article.author}</span> • <span>{article.date}</span> • <span>{article.readTime}</span>
          </div>
        </div>
        <div className="prose prose-green max-w-none text-gray-700">
          {article.content.split('\n').map((line, index) => (
            <p key={index}>{line.trim()}</p>
          ))}
        </div>
        <Link to="/blog" className="inline-block mt-10 text-green-600 hover:text-green-700 font-medium text-sm">← Back to Articles</Link>
      </div>
    </div>
  );
}
