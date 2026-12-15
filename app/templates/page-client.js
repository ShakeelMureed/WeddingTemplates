'use client';

import { useState } from 'react';

import bloomCover from './assets/bloom-cover.jpg';
import seharCover from './assets/sehar-cover.webp';
import rubyCover from '../invitations/ruby/assets/images/scratch-frame.webp';
import swanCover from '../invitations/swan/assets/images/hero.webp';
import bahaarCover from '../invitations/bahaar/assets/video/intro-poster.webp';
import zareenCover from '../invitations/zareen/assets/images/cover-poster.webp';
import mithrilCover from '../invitations/mithril/assets/images/poster.webp';
import wisteriaCover from '../invitations/wisteria-engagement/assets/img/veil.webp';
import blackVelvetCover from '../invitations/black-velvet-mehndi/media/intro-poster.webp';
import doorsMehrCover from '../invitations/doors-of-mehr/media/intro-poster.webp';
import mughalCover from '../invitations/mughal-mehndi-barat/media/gallery/ruby-couple.webp';
import aaravBirthdayCover from '../invitations/aarav-birthday/assets/birthday-boy.webp';
import littleOrbitCover from '../invitations/first-orbit/assets/cover.svg';
import firstBloomCover from '../invitations/first-bloom/assets/cover.svg';
import './templates.css';

const templates = [
  { name: 'Bloom', style: 'Romantic garden', href: '/invitations/bloom', image: bloomCover, category: 'Wedding' },
  { name: 'Sehar', style: 'Ivory and gold', href: '/invitations/sehar', image: seharCover, category: 'Wedding' },
  { name: 'Ruby', style: 'Burgundy and roses', href: '/invitations/ruby', image: rubyCover, category: 'Wedding' },
  { name: 'Swan', style: 'Watercolour and sapphire', href: '/invitations/swan', image: swanCover, category: 'Wedding' },
  { name: 'Bahaar', style: 'Garden florals and rose', href: '/invitations/bahaar', image: bahaarCover, category: 'Wedding' },
  { name: 'Zareen', style: 'Champagne and blue', href: '/invitations/zareen', image: zareenCover, category: 'Wedding' },
  { name: 'Mithril', style: 'Ivory and crystal', href: '/invitations/mithril', image: mithrilCover, category: 'Wedding' },
  { name: 'Wisteria Engagement', style: 'Moonlit lavender garden', href: '/invitations/wisteria-engagement', image: wisteriaCover, category: 'Wedding' },
  { name: 'Black Velvet Mehndi', style: 'Candlelight and deep rose', href: '/invitations/black-velvet-mehndi', image: blackVelvetCover, category: 'Wedding' },
  { name: 'Doors of Mehr', style: 'Ivory doors and five festivities', href: '/invitations/doors-of-mehr', image: doorsMehrCover, category: 'Wedding' },
  { name: 'Mughal Mehndi Barat', style: 'Painted Mughal procession', href: '/invitations/mughal-mehndi-barat', image: mughalCover, category: 'Wedding' },
  { name: 'Aangan', style: 'Garden courtyard · sage & ivory', href: '/invitations/aangan', image: 'https://images.unsplash.com/photo-1670529776180-60e4132ab90c?auto=format&fit=crop&w=1200&q=80', category: 'Wedding' },
  { name: 'Neelam', style: 'After-dark garden · midnight blue', href: '/invitations/neelam', image: 'https://images.unsplash.com/photo-1762926628297-bbb137ed9968?auto=format&fit=crop&w=1200&q=80', category: 'Wedding' },
  { name: 'Sunehri', style: 'Candlelit hall · antique gold', href: '/invitations/sunehri', image: 'https://images.unsplash.com/photo-1582181524507-4ec8300ffbfc?auto=format&fit=crop&w=1200&q=80', category: 'Wedding' },
  { name: 'Jhoomar', style: 'Velvet hall · crystal and aubergine', href: '/invitations/jhoomar', image: 'https://images.unsplash.com/photo-1582181524507-4ec8300ffbfc?auto=format&fit=crop&w=1200&q=80', category: 'Wedding' },
  { name: 'Roshni', style: 'Garden evening · fairy lights', href: '/invitations/roshni', image: 'https://images.unsplash.com/photo-1762926628297-bbb137ed9968?auto=format&fit=crop&w=1200&q=80', category: 'Wedding' },
  { name: 'Golden Hour Birthday', style: 'Champagne, balloons and candlelight', href: '/invitations/birthday-celebration', image: 'https://img.magnific.com/free-photo/young-beautiful-woman-with-curly-hair-holiday-cap-holding-air-balloons-birthday-gift-smiling-with-happy-face-standing-light-wall_141793-56903.jpg?ga=GA1.1.2021805393.1796076272&semt=ais_hybrid&w=740&q=80', category: 'Birthday' },
  { name: 'Aarav’s Garden Birthday', style: 'Wisteria, garden quests and candlelight', href: '/invitations/aarav-birthday', image: aaravBirthdayCover, category: 'Birthday' },
  { name: 'Amara Afterglow Dinner', style: 'Blush, candlelight and a long-table supper', href: '/invitations/amara-afterglow', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85', category: 'Birthday' },
  { name: 'Nadia After Dark', style: 'Midnight confetti and dancing under city lights', href: '/invitations/nadia-after-dark', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85', category: 'Birthday' },
  { name: 'First Orbit', style: 'Little astronaut · sky blue & tangerine', href: '/invitations/first-orbit', image: 'https://i.wfolio.ru/x/D48ScH1DA6jxU_uSH-Or-C0cJClpP-QP/lEAL128xEMPGM2o_rKw_kMPHKR9vAJ80/bDhkYafLSC8EW6N8f9BOMS4IPdfxm9Yr/uzWtjp26xyGTkET6Fs1zaOFYJuUmiund/lsSAF9T3JPbn8W4fhT_rwA.jpg', fallback: littleOrbitCover, category: 'Birthday' },
  { name: 'First Bloom', style: 'Storybook garden · lilac & buttercream', href: '/invitations/first-bloom', image: 'https://alfred.alboompro.com/crop/width/600/height/400/mode/jpeg/quality/70/url/storage.alboom.ninja/sites/4389/albuns/351636/img_4338.jpg?t=1542847661', fallback: firstBloomCover, category: 'Birthday' },
  { name: 'The Long Table', style: 'Sunlit lunch · olive and terracotta', href: '/invitations/events/lunch-invitation', image: 'https://img.magnific.com/free-photo/group-friends-eating-restaurant_23-2148006609.jpg?ga=GA1.1.2021805393.1796076272&semt=ais_hybrid&w=740&q=80', category: 'Events' },
  { name: 'The Annual Assembly', style: 'Modern business · ink and electric blue', href: '/invitations/events/company-annual-meeting', image: 'https://img.magnific.com/free-photo/business-people-posing-smiling-meeting-room_1262-814.jpg?ga=GA1.1.2021805393.1796076272&semt=ais_hybrid&w=740&q=80', category: 'Events' },
  { name: 'The Next Chapter', style: 'University convocation · midnight and gold', href: '/invitations/events/university-convocation', image: 'https://img.magnific.com/free-photo/international-graduates-from-celebrating-diplomas-graduation-robes_496169-1263.jpg?ga=GA1.1.2021805393.1796076272&semt=ais_hybrid&w=740&q=80', category: 'Events' },
  { name: 'Campus After Hours', style: 'College annual party · violet and neon', href: '/invitations/events/college-annual-party', image: 'https://img.magnific.com/free-photo/medium-shot-friends-dancing-party_23-2150378040.jpg?ga=GA1.1.2021805393.1796076272&semt=ais_hybrid&w=740&q=80', category: 'Events' },
  { name: 'Supper Club', style: 'Dinner party · candlelight and plum', href: '/invitations/events/dinner-party', image: 'https://img.magnific.com/free-photo/high-angle-friends-with-delicious-food_23-2149882900.jpg?ga=GA1.1.2021805393.1796076272&semt=ais_hybrid&w=740&q=80', category: 'Events' },
  { name: 'A Night in Lights', style: 'Festival gathering · saffron and indigo', href: '/invitations/events/festival-event', image: 'https://img.magnific.com/free-photo/people-concert-with-smoke-overlay-texture_53876-126856.jpg?ga=GA1.1.2021805393.1796076272&semt=ais_hybrid&w=740&q=80', category: 'Events' },
];

export default function TemplateGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Wedding', 'Birthday', 'Events'];
  const visibleCategories = activeCategory === 'All' ? ['Wedding', 'Birthday', 'Events'] : [activeCategory];
  const renderCard = (item) => <a className="template-card" href={item.href} target="_blank" rel="noreferrer" key={item.name}>
    <div className="template-card-image"><img src={typeof item.image === 'string' ? item.image : item.image.src} onError={item.fallback ? (event) => { event.currentTarget.onerror = null; event.currentTarget.src = item.fallback.src; } : undefined} alt={`${item.name} ${item.category.toLowerCase()} invitation preview`} /><span>PREVIEW INVITATION ↗</span></div>
    <div className="template-card-title"><div><small>{item.style}</small><h2>{item.name}</h2></div><b aria-hidden="true">↗</b></div>
  </a>;

  return <main className="template-gallery">
    <section className="template-intro"><p>MADE FOR YOUR MOMENT</p><h1>Find your invitation</h1><span>Choose a design to preview the complete celebration experience.</span></section>
    <nav className="template-filters" aria-label="Filter templates by occasion">
      {categories.map((category) => <button type="button" key={category} onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={activeCategory === category ? 'is-active' : ''}>{category === 'All' ? 'All templates' : `${category} invitations`}</button>)}
    </nav>
    {visibleCategories.map((category) => {
      const items = templates.filter((item) => item.category === category);
      return <section className="template-category" key={category} aria-labelledby={`category-${category.toLowerCase()}`}>
        <div className="template-category-heading"><p>{category === 'Wedding' ? 'FOR YOUR WEDDING CELEBRATION' : category === 'Birthday' ? 'FOR THEIR SPECIAL DAY' : 'GATHER, CELEBRATE, CONNECT'}</p><h2 id={`category-${category.toLowerCase()}`}>{category} invitations</h2></div>
        <div className="template-grid" aria-label={`${category} invitation templates`}>{items.map(renderCard)}</div>
      </section>;
    })}
  </main>;
}
