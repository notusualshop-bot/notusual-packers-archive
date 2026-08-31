"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
// 引入外部抽离好的包装工 100 故事数据
import { PACKERS_DATA } from "@/data/packersData"; 

export default function Home() {
  const stadiumImages = [
    "/lambeau-1.jpg",
    "/lambeau-2.jpg",
    "/lambeau-3.jpg",
    "/lambeau-4.jpg",
    "/lambeau-5.jpg",
    "/lambeau-6.jpg",
  ];

  // 确保初始渲染时不会因为数据未加载报错
  const [selectedArchive, setSelectedArchive] = useState(PACKERS_DATA[0]);
  const [currentBg, setCurrentBg] = useState(stadiumImages[0]);
  const [shareButtonText, setShareButtonText] = useState("SHARE WITH PACKERS FANS");

  useEffect(() => {
    // 初始加载时随机抽取一篇
    const randomStoryIndex = Math.floor(Math.random() * PACKERS_DATA.length);
    setSelectedArchive(PACKERS_DATA[randomStoryIndex]);

    const randomBgIndex = Math.floor(Math.random() * stadiumImages.length);
    setCurrentBg(stadiumImages[randomBgIndex]);
  }, []);

  // 随机切页逻辑（保留熊队 UI 的交互方式）
  const handleRandomShuffle = () => {
    const randomStoryIndex = Math.floor(Math.random() * PACKERS_DATA.length);
    setSelectedArchive(PACKERS_DATA[randomStoryIndex]);

    const availableImages = stadiumImages.filter((img) => img !== currentBg);
    const newBg = availableImages[Math.floor(Math.random() * availableImages.length)];
    setCurrentBg(newBg);
  };

  const handleShare = async () => {
    const shareData = {
      title: `Green Bay Packers Archive Story: ${selectedArchive.headline}`,
      text: selectedArchive.story,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        // Fallback
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareButtonText("LINK COPIED! SHARE WITH FRIENDS");
      setTimeout(() => {
        setShareButtonText("SHARE WITH PACKERS FANS");
      }, 2500);
    } catch (err) {
      alert("Share failed, please copy link manually.");
    }
  };

  if (!selectedArchive) return null;

  return (
    /* 主背景改为包装工深墨绿 #203731，选中高亮改为奶酪金 #FFB612 */
    <main className="min-h-screen bg-[#203731] text-white flex flex-col justify-between selection:bg-[#FFB612] selection:text-[#203731]">
      <style dangerouslySetInnerHTML={{ __html: `
        @font-face {
          font-family: 'AlfaSlabOne';
          src: url('/AlfaSlabOne-Regular.ttf') format('truetype');
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }
        /* 熊队的复古报纸纹理与阴影，边框改为包装工金 */
        .vintage-newspaper {
          background-color: #f7f3e9;
          background-image: radial-gradient(#d6c7b2 0.75px, transparent 0.75px);
          background-size: 15px 15px;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4), inset 0 0 25px rgba(180, 160, 130, 0.25);
          border: 4px double #1c1917;
          border-top: 8px solid #FFB612; 
        }
        .newspaper-headline {
          font-family: Georgia, serif;
          letter-spacing: -0.02em;
        }
      `}} />

      {/* 顶部报头栏：深墨绿、奶酪金与白色装饰线 */}
      <header className="w-full pt-4 pb-2 px-4 text-center">
        <div className="max-w-md mx-auto space-y-1.5">
          <p className="tracking-[0.3em] uppercase text-[10px] text-[#FFB612] font-bold">
            THE DAILY CHRONICLE • TITLETOWN EDITION
          </p>
          <p className="tracking-[0.25em] uppercase text-xs text-white/95 font-medium">
            NOTUSUAL CREATIVE STUDIO
          </p>
          <p className="tracking-[0.2em] uppercase text-xs text-[#FFB612] font-sans font-bold">
            GREEN BAY PACKERS CENTENNIAL CHRONICLES
          </p>
          <div className="flex justify-center items-center space-x-1 pt-1 pb-1">
            <div className="w-8 h-1 bg-[#203731]"></div>
            <div className="w-8 h-1 bg-white"></div>
            <div className="w-8 h-1 bg-[#FFB612]"></div>
          </div>
        </div>
      </header>

      {/* 报纸风格核心容器（保留熊队的错位边框设计） */}
      <div className="max-w-md sm:max-w-lg mx-auto px-4 pt-2 pb-6 w-full relative my-auto">
        <div className="absolute inset-x-4 top-6 bottom-2 bg-stone-300 border-2 border-stone-900 translate-y-3 translate-x-2 pointer-events-none"></div>
        <div className="absolute inset-x-4 top-4 bottom-1 bg-stone-100 border-2 border-stone-900 translate-y-1.5 translate-x-1 pointer-events-none"></div>

        {/* 核心报纸卡片 */}
        <div className="relative vintage-newspaper text-stone-950 overflow-hidden rounded-none p-2 sm:p-4">
          
          {/* 报纸副标与双线分隔符 */}
          <div className="border-b-2 border-stone-900 pb-2 mb-3 text-center">
            <div className="flex justify-between items-center text-[9px] font-mono tracking-widest text-[#203731] uppercase border-b border-stone-900 pb-1 mb-1 font-bold">
              <span>SPECIAL ARCHIVE EDITION</span>
              <span>VOL. {selectedArchive.id} • NO. 1919</span>
            </div>
            <p className="text-[10px] tracking-[0.25em] uppercase font-bold text-stone-900">
              {selectedArchive.era}
            </p>
          </div>

          {/* 图片展示区（黑白遮罩 + 倾斜大号年份） */}
          <div className="relative w-full h-[260px] flex flex-col items-center justify-center overflow-hidden border-2 border-stone-900 mb-4 px-4 bg-black">
            <div className="absolute inset-0 z-0 grayscale contrast-150 brightness-90">
              <Image
                src={currentBg}
                alt="Green Bay Packers Archive Background"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
            
            <div className="absolute inset-0 z-1 bg-black/25"></div>

            <div className="relative z-10 flex flex-col items-center text-center space-y-1 w-full">
              <div className="transform -rotate-1 w-full px-2">
                <span className="block tracking-tight text-[45px] sm:text-[55px] leading-none text-white vintage-number drop-shadow-[0_4px_6px_rgba(0,0,0,0.9)] font-bold">
                  {selectedArchive.year}
                </span>
              </div>
            </div>
          </div>

          {/* 报纸头条与正文区 */}
          <div className="text-center px-2 pb-2">
            <h3 className="text-xl sm:text-2xl newspaper-headline font-black mb-3 leading-tight text-stone-950">
              &ldquo;{selectedArchive.headline}&rdquo;
            </h3>

            {/* 报纸式双线装饰 */}
            <div className="w-16 h-0.5 bg-stone-900 mx-auto mb-3"></div>

            <p className="text-stone-900 text-xs sm:text-sm leading-relaxed font-serif mb-4 text-justify tracking-wide px-1">
              &ldquo;{selectedArchive.story}&rdquo;
            </p>

            {/* 醒目的 Legacy 金句展示框 */}
            <p className="text-stone-950 text-xs sm:text-sm leading-relaxed font-serif font-bold italic mb-6 border-t border-b border-stone-900 py-2.5 bg-stone-200/50">
              &ldquo;{selectedArchive.legacy || selectedArchive.headline}&rdquo;
            </p>

            {/* 按钮区域：主按钮使用奶酪金底色搭配深色文字 */}
            <div className="flex flex-col space-y-2.5 items-center">
              <button
                onClick={handleRandomShuffle}
                className="w-full bg-[#FFB612] hover:bg-[#e0a00f] active:scale-95 transition-transform duration-150 text-[#203731] font-serif font-bold tracking-widest text-xs uppercase py-3.5 text-center rounded-none border border-stone-900 shadow-sm cursor-pointer"
              >
                READ NEXT HEADLINE CHAPTER
              </button>

              <button
                onClick={handleShare}
                className="w-full bg-stone-300 hover:bg-stone-400 active:scale-95 transition-transform duration-150 text-stone-900 font-serif font-bold tracking-widest text-xs uppercase py-3 text-center rounded-none border border-stone-900 shadow-sm cursor-pointer"
              >
                {shareButtonText}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 底部版权栏 */}
      <footer className="w-full bg-[#203731] pt-4 pb-8 px-4 text-center">
        <div className="max-w-md mx-auto space-y-1.5">
          <p className="font-serif italic text-[10px] tracking-widest text-[#FFB612] uppercase font-bold">
            NOTUSUAL EDITION • GREEN BAY PACKERS CHRONICLES
          </p>
          <p className="font-serif italic text-xs text-white/95 leading-relaxed font-medium">
            Love the vintage Wisconsin football look? Grab our prints & goods.
          </p>
          <div>
            <a
              href="https://www.etsy.com/shop/notusualcreative"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-white font-serif tracking-widest text-xs uppercase underline underline-offset-4 hover:text-[#FFB612] transition-colors font-bold"
            >
              VISIT OUR ETSY SHOP
            </a>
          </div>
          <div className="pt-2 border-t border-white/15 space-y-1">
            <p className="text-[9px] tracking-widest uppercase text-white/60 font-semibold">
              © NOTUSUAL CREATIVE STUDIO
            </p>
            <p className="text-[8px] tracking-wider uppercase text-white/50 font-light">
              Independent archival art studio.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
