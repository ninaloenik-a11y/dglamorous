import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

function App(){
  const [page,setPage]=useState(location.pathname==='/booking'?'booking':'home');
  const [theme,setTheme]=useState(()=>localStorage.getItem('dfgl-theme')||'light');
  const [isMobile,setIsMobile]=useState(()=>window.matchMedia('(max-width: 640px)').matches);
  const frame=useRef(null);

  useEffect(()=>{
    const media=window.matchMedia('(max-width: 640px)');
    const update=()=>setIsMobile(media.matches);
    media.addEventListener?.('change',update);
    return()=>media.removeEventListener?.('change',update);
  },[]);

  useEffect(()=>{
    localStorage.setItem('dfgl-theme',theme);
    frame.current?.contentWindow?.postMessage({type:'DFGL_THEME',theme},'*');
  },[theme,page,isMobile]);

  useEffect(()=>{
    const onPop=()=>setPage(location.pathname==='/booking'?'booking':'home');
    const onMessage=(event)=>{
      if(event.data?.type==='DFGL_THEME_CHANGED'){
        setTheme(event.data.theme);
        localStorage.setItem('dfgl-theme',event.data.theme);
      }
    };
    window.addEventListener('popstate',onPop);
    window.addEventListener('message',onMessage);
    return()=>{window.removeEventListener('popstate',onPop);window.removeEventListener('message',onMessage)};
  },[]);

  return <main className="app-shell">
    <iframe
      ref={frame}
      key={`${page}-${isMobile?'mobile':'desktop'}`}
      title={page==='booking'?'Book a cleaning service':"D' Flourishing Glamorous LTD website"}
      src={page==='booking'
        ? (isMobile?'/design/booking/booking-mobile.html':'/design/booking/booking.html')
        : (isMobile?'/design/home/mobile.html':'/design/home/home.html')}
      onLoad={()=>frame.current?.contentWindow?.postMessage({type:'DFGL_THEME',theme},'*')}
    />
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
