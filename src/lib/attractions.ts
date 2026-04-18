
import { PlaceHolderImages } from './placeholder-images';

export type Attraction = {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  history: string;
  operatingHours: string;
  category: 'Heritage' | 'Nature' | 'Spiritual' | 'Market' | 'Entertainment';
  image: string;
  coordinates: {
    lat: number;
    lng: number;
  };
};

export const ATTRACTIONS: Attraction[] = [
  {
    id: 'mysore-palace',
    name: 'Mysore Palace',
    description: 'The official residence of the Wadiyar dynasty and one of India\'s most visited monuments.',
    longDescription: 'Ambavilas Palace, commonly known as Mysore Palace, is a historical palace and a royal residence. It is the official residence of the Wadiyar dynasty and the seat of the Kingdom of Mysore. The palace is in the centre of Mysore, and faces the Chamundi Hills eastward.',
    history: 'Built in 1912 by the British architect Henry Irwin, the current palace replaced an older wooden palace that burnt down in 1897. It combines Hindu, Mughal, Rajput, and Gothic architectural styles.',
    operatingHours: '10:00 AM - 5:30 PM (Daily). Illumination on Sundays/Public Holidays: 7:00 PM - 7:45 PM.',
    category: 'Heritage',
    image: PlaceHolderImages.find(img => img.id === 'mysore-palace')?.imageUrl || '',
    coordinates: { lat: 12.3051, lng: 76.6551 }
  },
  {
    id: 'chamundi-hills',
    name: 'Chamundi Hills',
    description: 'Sacred hill offering panoramic views of Mysore and home to the Chamundeshwari Temple.',
    longDescription: 'Rising 1,000 meters above sea level, Chamundi Hills is a major landmark of Mysore. The temple dedicated to Goddess Chamundeshwari is a fine example of Dravidian architecture. The climb features a massive monolith of Nandi, the celestial bull.',
    history: 'The temple dates back to the 12th century under the Hoysala rulers, with the tower added in the 17th century by the Vijayanagara Kings. It has always been central to the Mysore royal family.',
    operatingHours: '7:30 AM - 9:00 PM',
    category: 'Spiritual',
    image: PlaceHolderImages.find(img => img.id === 'chamundi-hills')?.imageUrl || '',
    coordinates: { lat: 12.2747, lng: 76.6755 }
  },
  {
    id: 'brindavan-gardens',
    name: 'Brindavan Gardens',
    description: 'Magnificent terrace gardens famous for their symmetric design and musical fountains.',
    longDescription: 'Located adjoining the Krishnarajasagara dam (KRS), these gardens are spread across 60 acres. They are world-famous for their symmetric landscaping and the musical fountain show that takes place every evening.',
    history: 'The gardens were commissioned by Sir Mirza Ismail, the then Diwan of Mysore, and completed in 1932. They were modeled after the Shalimar Gardens of Kashmir.',
    operatingHours: '6:30 AM - 9:00 PM. Fountain show: 6:30 PM - 7:30 PM (Weekdays), 6:30 PM - 8:30 PM (Weekends).',
    category: 'Nature',
    image: PlaceHolderImages.find(img => img.id === 'brindavan-gardens')?.imageUrl || '',
    coordinates: { lat: 12.4259, lng: 76.5714 }
  },
  {
    id: 'st-philomena',
    name: "St. Philomena's Church",
    description: 'One of the tallest churches in Asia, built in honor of St. Philomena.',
    longDescription: 'This Catholic church was built in 1936 using a Neo-Gothic style and its architecture was inspired by the Cologne Cathedral in Germany. It is dedicated to Saint Philomena, a Greek princess and martyr of the 4th century.',
    history: 'The foundation stone was laid in 1933 by the Maharaja of Mysore, Sri Krishnaraja Wadiyar IV, showing the religious tolerance of the state.',
    operatingHours: '5:00 AM - 6:00 PM',
    category: 'Spiritual',
    image: PlaceHolderImages.find(img => img.id === 'st-philomena')?.imageUrl || '',
    coordinates: { lat: 12.3209, lng: 76.6588 }
  },
  {
    id: 'mysore-zoo',
    name: 'Mysore Zoo',
    description: 'One of the oldest and most popular zoos in India, home to diverse species.',
    longDescription: 'Sri Chamarajendra Zoological Gardens, popularly known as Mysore Zoo, is one of the oldest zoos in the world. It covers 157 acres and houses over 168 species from all over the world.',
    history: 'Established in 1892 by Maharaja Chamarajendra Wadiyar X, it was originally created as a private collection for the royals before being opened to the public.',
    operatingHours: '8:30 AM - 5:30 PM (Closed on Tuesdays)',
    category: 'Nature',
    image: PlaceHolderImages.find(img => img.id === 'mysore-zoo')?.imageUrl || '',
    coordinates: { lat: 12.3021, lng: 76.6644 }
  },
  {
    id: 'devaraja-market',
    name: 'Devaraja Market',
    description: 'A vibrant 100-year-old market famous for flowers, spices, and silk.',
    longDescription: 'Devaraja Market is a traditional bazaar that dates back to the reign of Chamaraja Wadiyar IX. It’s an sensory explosion with heaps of marigolds, aromatic incense sticks, fresh produce, and colorful piles of kumkum powder.',
    history: 'Named after Maharaja Devaraja Wadiyar, this market has been the commercial heart of Mysore for over a century, preserving the traditional "Santhe" (fair) atmosphere.',
    operatingHours: '6:30 AM - 9:00 PM',
    category: 'Market',
    image: PlaceHolderImages.find(img => img.id === 'devaraja-market')?.imageUrl || '',
    coordinates: { lat: 12.3117, lng: 76.6507 }
  }
];
