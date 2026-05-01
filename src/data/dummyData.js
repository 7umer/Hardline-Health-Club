import saleemImage from '../assets/trainers/saleem.jpg';
import ImtiyazJunaidiImage from '../assets/trainers/imtiyazJunaidi.jpg';
import saleem1Image from '../assets/trainers/saleem1.jpg';


import image1 from '../assets/gallery/image1.jpg';
import image2 from '../assets/gallery/image2.jpg';
import image3 from '../assets/gallery/image3.jpg';
import image4 from '../assets/gallery/image4.jpg';
import image5 from '../assets/gallery/image5.jpg';
import hardline from '../assets/gallery/hardline.jpg';

import { Dumbbell, HeartPulse, User, Salad } from "lucide-react";

export const services = [
  { id: 1, title: "Strength Training", desc: "Build muscle and power with expert-guided weight training programs.", icon: Dumbbell },
  { id: 2, title: "Cardio Fitness", desc: "High-intensity cardio sessions to boost endurance and burn fat.", icon: HeartPulse },
  { id: 3, title: "Personal Training", desc: "1-on-1 sessions with certified trainers tailored to your goals.", icon: User },
  { id: 4, title: "Nutrition Plans", desc: "Custom diet plans designed by nutrition experts.", icon: Salad },
];

export const trainers = [
  { 
    id: 1, 
    name: "Saleem Khasdar", 
    role: "Head Coach", 
    years: 30, 
    img: hardline, 
    desc: "Specializes in powerlifting and strength conditioning."
  },
  { 
    id: 2, 
    name: "Imtiyaz Junaidi", 
    role: "Fitness Coach", 
    years: 25, 
    img: ImtiyazJunaidiImage,
    desc: "Olympic lifting and mobility expert." 
  },
  { 
    id: 3, 
    name: "Saleem", 
    role: "Strength Specialist", 
    years: 10, 
    img: saleem1Image,
    desc: "Expert in HIIT and functional training."
  },
];

export const testimonials = [
  { id: 1, name: "Talha", text: "Transformed my physique in 6 months. Best gym experience ever!", rating: 5 },
  { id: 2, name: "Saleem Khasdar", text: "Professional trainers and amazing facilities. Highly recommend!", rating: 5 },
  { id: 3, name: "Imtiyaz Junaidi", text: "Lost 25lbs and gained confidence. Life changing!", rating: 5 },
];

export const pricing = [
  { id: 1, name: "Basic", price: 700, features: ["Gym Access", "Locker", "Basic Classes"], popular: false },
  { id: 2, name: "Premium", price: 1500, features: ["Everything in Basic", "Personal Training", "Nutrition Plan", "Sauna"], popular: true },
  { id: 3, name: "Elite", price: 2000, features: ["Everything in Premium", "Unlimited PT", "VIP Locker", "Recovery Suite"], popular: false },
];

export const galleryImages = [
  image1,
  image2,
  image3,
  image4,
  image5,
  saleemImage,
 
];







