import React, { useState } from 'react';
// Added BsSearch to the list
import { BsTelephone, BsCpu, BsShieldCheck, BsX, BsSearch,BsMic, BsCloudUpload, BsCapsule, BsFillHospitalFill } from "react-icons/bs";
import { AiOutlineExperiment, AiOutlineRocket } from "react-icons/ai";
import { HiOutlineChatAlt2 } from "react-icons/hi";
import Call_Form from './Call_Form';
import Record_Form from './Record_Form'
import Image_Uploader from './Image_Uploader';
import Browse_Medicine from './Browse_Medicine';
import Nearby_Hospital from './Nearby_Hospital';

const Hero_Page = () => {
  const [query, setQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isMicOpen, setIsMicOpen] = useState(false);
  const [isUploadOpen, setisUploadOpen] = useState(false);
  const [isBrowseMed, setisBrowseMed] = useState(false);
  const [isNearbyHospital,setisNearbyHospital]  = useState(false);

  const handleBubbleClick = (name) => {
    if (name !== "Call") {
      alert(`You clicked the ${name} bubble!`);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching for: ${query}`);
  };

  return (
    <div style={{ 
      position: 'relative',
      height: '100vh', 
      width: '100%', 
      background: `
  linear-gradient(
    135deg,
    #020204 0%,
    #0b0a0f 25%,
    #1a0f0a 50%,
    #0a0f1a 75%,
    #020204 100%
  )
`, // Even darker black for deep contrast
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      color: 'white',
      flexDirection: 'column',
      overflow: 'hidden', 
      fontFamily: "'Inter', sans-serif" 
    }}>
      
      {/* --- 1. AMBIENT GLOW EFFECTS (Refined) --- */}
      {/* Red/Pink Glow (Left Side) */}
      <div style={{
          position: 'absolute', top: '10%', left: '-10%', width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(238, 82, 83, 0.15) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(120px)', zIndex: 0
      }} />
      
      {/* Blue/Purple Glow (Right Side) */}
      <div style={{
          position: 'absolute', top: '20%', right: '-10%', width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(48, 51, 107, 0.25) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(120px)', zIndex: 0
      }} />

      {/* --- 2. 5 FLOATING BUTTONS --- */}
      
      {/* 1. Top Left: Call (Blueish) */}
      <FloatingButton 
        icon={<BsTelephone size={24} />} // Changed to Phone Icon
        top="15%" 
        left="15%" 
        color="#6a85b6" 
        delay="0s" 
        onClick={() => setIsFormOpen(true)} // Opens the Form
      />

      {/* 2. Top Right: Mic (Orange/Red) */}
      <FloatingButton 
        icon={<BsMic size={24} />} 
        top="15%" right="15%" color="#ff6b6b" delay="1s" 
        onClick={() => setIsMicOpen(true)}
      />

      {/* 3. Middle Left: CPU (Green) */}
      <FloatingButton 
        icon={<BsCloudUpload size={24} />} 
        bottom="40%" left="10%" color="#a8e6cf" delay="2s" 
        onClick={() => setisUploadOpen(true)}
      />

      {/* 4. Bottom Right: Chat (Purple) */}
      <FloatingButton 
        icon={<BsCapsule size={24} />} 
        bottom="25%" right="15%" color="#dcd6f7" delay="1.5s" 
        onClick={() => setisBrowseMed(true)}
      />

      {/* 5. NEW BUTTON - Top Center (Above the text) */}
      <FloatingButton 
        icon={<BsFillHospitalFill size={24} />} 
        top="5%"       // High up on the screen
        left="48%"      // Roughly centered horizontally
        color="#f39c12" 
        delay="0.5s" 
        onClick={() => setisNearbyHospital(true)}
      />


      {/* --- 3. CENTER CONTENT --- */}
      <div style={{ zIndex: 1, textAlign: 'center', maxWidth: '800px', padding: '20px', width: '100%' }}>
        
        {/* Badge */}
        <div style={{
            display: 'inline-block', padding: '8px 20px', borderRadius: '50px',
            border: '1px solid rgba(255, 255, 255, 0.15)', fontSize: '0.8rem',
            letterSpacing: '2px', marginBottom: '30px', background: 'rgba(255, 255, 255, 0.03)',
            textTransform: 'uppercase', color: '#ccc'
        }}>
          Welcome to G.A.N.G.U
        </div>

        {/* Headline */}
        <h1 style={{
            fontSize: '4.5rem', lineHeight: '1.1', fontWeight: '700', marginBottom: '20px',
            background: 'linear-gradient(to right, #ffffff, #888888)', 
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
        }}>
          General Automated Nursing Guidance Unit
        </h1>

        {/* Subtext */}
        <p style={{
            fontSize: '1.1rem', color: '#888', lineHeight: '1.6', marginBottom: '40px',
            maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto'
        }}>
          Because real doctors need sleep, but servers just need electricity
        </p>

        {/* --- 4. INPUT SECTION --- */}
        <form onSubmit={handleSearch} style={{
            position: 'relative', maxWidth: '500px', margin: '0 auto', display: 'flex', alignItems: 'center'
        }}>
            <BsSearch style={{ position: 'absolute', left: '20px', color: '#888' }} />
            
            <input 
                type="text" 
                placeholder="Ask me anything..." 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{
                    width: '100%',
                    padding: '18px 20px 18px 50px', 
                    borderRadius: '30px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    color: 'white',
                    fontSize: '1rem',
                    outline: 'none',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                    e.target.style.borderColor = '#667eea';
                    e.target.style.backgroundColor = 'rgba(0,0,0,0.8)'; // Darkens when focused
                }} 
                onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.target.style.backgroundColor = 'rgba(255,255,255,0.05)';
                }}
            />
            
            <button type="submit" style={{
                position: 'absolute', right: '10px',
                padding: '10px 20px', borderRadius: '20px', border: 'none',
                backgroundColor: '#30336b', color: 'white', cursor: 'pointer',
                fontWeight: 'bold', transition: 'background 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#484b8f'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#30336b'}
            >
                Go
            </button>
        </form>

      </div>

      {isFormOpen && (
        <div style={{
            position: 'absolute', // Covers the hero section
            top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(0,0,0,0.85)', // Darkens background
            zIndex: 10, // Sits on top of everything
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            backdropFilter: 'blur(5px)', // Blurs the background
            animation: 'fadeIn 0.3s ease'
        }}>
            
            <div style={{ position: 'relative', width: '100%', maxWidth: '420px' }}>
                {/* Close Button */}
                <button 
                    onClick={() => setIsFormOpen(false)}
                    style={{
                        position: 'absolute', top: '-40px', right: '0',
                        background: 'none', border: 'none', color: 'white',
                        fontSize: '2rem', cursor: 'pointer'
                    }}
                >
                    <BsX />
                </button>

                {/* The Form Component */}
                <Call_Form />
            </div>
        </div>
      )}

      {isMicOpen && (
        <div style={{
            position: 'absolute', // Covers the hero section
            top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(0,0,0,0.85)', // Darkens background
            zIndex: 10, // Sits on top of everything
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            backdropFilter: 'blur(5px)', // Blurs the background
            animation: 'fadeIn 0.3s ease'
        }}>
            
            <div style={{ position: 'relative', width: '100%', maxWidth: '420px' }}>
                {/* Close Button */}
                <button 
                    onClick={() => setIsMicOpen(false)}
                    style={{
                        position: 'absolute', top: '-40px', right: '0',
                        background: 'none', border: 'none', color: 'white',
                        fontSize: '2rem', cursor: 'pointer'
                    }}
                >
                    <BsX />
                </button>

                {/* The Form Component */}
                <Record_Form />
            </div>
        </div>
      )}

      {isUploadOpen && (
        <div style={{
            position: 'absolute', // Covers the hero section
            top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(0,0,0,0.85)', // Darkens background
            zIndex: 10, // Sits on top of everything
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            backdropFilter: 'blur(5px)', // Blurs the background
            animation: 'fadeIn 0.3s ease'
        }}>
            
            <div style={{ position: 'relative', width: '100%', maxWidth: '420px' }}>
                {/* Close Button */}
                <button 
                    onClick={() => setisUploadOpen(false)}
                    style={{
                        position: 'absolute', top: '-40px', right: '0',
                        background: 'none', border: 'none', color: 'white',
                        fontSize: '2rem', cursor: 'pointer'
                    }}
                >
                    <BsX />
                </button>

                {/* The Form Component */}
                <Image_Uploader />
            </div>
        </div>
      )}

      {isBrowseMed && (
        <div style={{
            position: 'absolute', // Covers the hero section
            top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(0,0,0,0.85)', // Darkens background
            zIndex: 10, // Sits on top of everything
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            backdropFilter: 'blur(5px)', // Blurs the background
            animation: 'fadeIn 0.3s ease'
        }}>
            
            <div style={{ position: 'relative', width: '100%', maxWidth: '420px' }}>
                {/* Close Button */}
                <button 
                    onClick={() => setisBrowseMed(false)}
                    style={{
                        position: 'absolute', top: '-40px', right: '0',
                        background: 'none', border: 'none', color: 'white',
                        fontSize: '2rem', cursor: 'pointer'
                    }}
                >
                    <BsX />
                </button>

                {/* The Form Component */}
                <Browse_Medicine />
            </div>
        </div>
      )}

      {isNearbyHospital && (
        <div style={{
            position: 'absolute', // Covers the hero section
            top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(0,0,0,0.85)', // Darkens background
            zIndex: 10, // Sits on top of everything
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            backdropFilter: 'blur(5px)', // Blurs the background
            animation: 'fadeIn 0.3s ease'
        }}>
            
            <div style={{ position: 'relative', width: '100%', maxWidth: '420px' }}>
                {/* Close Button */}
                <button 
                    onClick={() => setisNearbyHospital(false)}
                    style={{
                        position: 'absolute', top: '-40px', right: '0',
                        background: 'none', border: 'none', color: 'white',
                        fontSize: '2rem', cursor: 'pointer'
                    }}
                >
                    <BsX />
                </button>

                {/* The Form Component */}
                <Nearby_Hospital />
            </div>
        </div>
      )}

    </div>
  );
};

// --- Helper Component ---
const FloatingButton = ({ icon, top, left, right, bottom, color, delay, onClick }) => {
    return (
        <button 
            onClick={onClick}
            style={{
                position: 'absolute',
                top, left, right, bottom,
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: `linear-gradient(145deg, ${color}15, rgba(0,0,0,0))`, // Very subtle tint
                border: `1px solid ${color}33`,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                color: color,
                zIndex: 2,
                cursor: 'pointer',
                outline: 'none',
                animation: `float 6s ease-in-out infinite`,
                animationDelay: delay,
                transition: 'transform 0.2s, background 0.2s, box-shadow 0.2s'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.15)';
                e.currentTarget.style.background = `linear-gradient(145deg, ${color}44, rgba(0,0,0,0.1))`;
                e.currentTarget.style.boxShadow = `0 0 15px ${color}33`; // Glow on hover
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.background = `linear-gradient(145deg, ${color}15, rgba(0,0,0,0))`;
                e.currentTarget.style.boxShadow = 'none';
            }}
        >
            {icon}
        </button>
    )
}

export default Hero_Page;