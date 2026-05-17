/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Camera, Sparkles, AlertCircle, CheckCircle2, ChevronRight, Info, Palette, User, Shirt, Scissors } from 'lucide-react';
import { AnalysisData } from './types';

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError("파일 크기가 너무 큽니다. 10MB 이하의 이미지를 업로드해주세요.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setError(null);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "분석 실패");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || "분석 중 오류가 발생했습니다.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-editorial-bg text-editorial-text font-sans selection:bg-editorial-muted">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-editorial-bg/90 backdrop-blur-md border-b border-editorial-border">
        <div className="max-w-6xl mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-[10px] tracking-[0.3em] font-semibold uppercase text-editorial-accent">Personal Color Consultant</h1>
            <div className="text-[9px] tracking-[0.2em] font-bold uppercase mt-1">Refined Analysis v1.0</div>
          </div>
          {image && (
            <button 
              onClick={reset}
              className="text-[10px] uppercase font-bold tracking-widest text-editorial-accent hover:text-editorial-text transition-colors border-b border-transparent hover:border-editorial-text pb-0.5"
            >
              New Session
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto">
        {/* Loader / Landing Page */}
        {!result && (
          <div className="px-8 py-16 md:py-24">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid md:grid-cols-2 gap-16 items-center"
            >
              <div className="space-y-8">
                <div className="space-y-4">
                  <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-editorial-accent">Digital Consultancy</p>
                  <h2 className="text-5xl md:text-7xl font-serif font-light italic tracking-tight leading-[1.1]">
                    The Art of <br />
                    <span className="text-editorial-accent">True Color</span>
                  </h2>
                </div>
                <p className="text-lg font-serif italic text-editorial-accent max-w-md leading-relaxed">
                  "이미지는 당신의 첫 번째 언어입니다. <br />
                  AI 전문 컨설턴트가 제안하는 당신만을 위한 퍼스널 컬러 팔레트."
                </p>
                <div className="pt-8 border-t border-editorial-border max-w-xs">
                  <p className="text-[10px] uppercase tracking-widest font-bold leading-relaxed text-editorial-accent/60">
                    Precision image analysis based on skin tone, contrast, and visual harmony.
                  </p>
                </div>
              </div>

              <div className="w-full">
                {!image ? (
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="group relative h-[500px] rounded-t-full bg-editorial-muted border border-editorial-border hover:border-editorial-accent transition-all duration-500 cursor-pointer flex flex-col items-center justify-center p-12 text-center"
                  >
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileUpload} 
                      accept="image/*" 
                      className="hidden" 
                    />
                    <div className="mb-6 opacity-40 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-10 h-10 text-editorial-accent" strokeWidth={1} />
                    </div>
                    <div>
                      <p className="text-sm font-serif italic mb-2">Upload Profile Analysis Frame</p>
                      <p className="text-[10px] uppercase tracking-widest text-editorial-accent font-bold">Standard Frontal View Required</p>
                    </div>
                    <div className="absolute inset-x-0 bottom-12 px-6">
                      <div className="h-[1px] bg-editorial-border w-full mb-4"></div>
                      <p className="text-[9px] uppercase tracking-tighter text-editorial-accent/50 leading-relaxed">
                        자연광 아래의 무보정 사진 권장 <br />
                        AI Analysis System 042-S
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className="relative w-full aspect-[4/5] rounded-t-full overflow-hidden border border-editorial-border bg-editorial-muted shadow-2xl">
                      <img src={image} alt="Upload preview" className="w-full h-full object-cover grayscale-[0.2]" />
                      {isAnalyzing && (
                        <div className="absolute inset-0 bg-editorial-bg/80 backdrop-blur-md flex items-center justify-center">
                          <div className="text-center space-y-4">
                            <motion.div 
                              animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="w-16 h-[1px] bg-editorial-accent mx-auto"
                            />
                            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-editorial-text">Scanning Data Points...</p>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {!isAnalyzing && (
                      <div className="flex flex-col gap-4">
                        <button 
                          onClick={analyzeImage}
                          className="w-full h-16 bg-editorial-text text-editorial-bg uppercase text-xs tracking-[0.3em] font-bold hover:bg-editorial-accent transition-all active:scale-[0.98] shadow-xl"
                        >
                          Begin Analysis
                        </button>
                        <button 
                          onClick={() => fileInputRef.current?.click()}
                          className="text-[9px] uppercase tracking-[0.2em] font-bold text-editorial-accent hover:text-editorial-text transition-colors underline underline-offset-4"
                        >
                          Change Profile Data
                        </button>
                        <input 
                          type="file" 
                          ref={fileInputRef} 
                          onChange={handleFileUpload} 
                          accept="image/*" 
                          className="hidden" 
                        />
                      </div>
                    )}
                  </div>
                )}

                {error && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-8 p-6 bg-red-50/50 border border-red-100 flex items-start gap-4"
                  >
                    <AlertCircle className="w-4 h-4 text-red-500 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-red-900">System Error</p>
                      <p className="text-xs text-red-700 mt-1">{error}</p>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}

        {/* Results Section */}
        <AnimatePresence>
          {result && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col md:flex-row border-t border-editorial-border min-h-[calc(100vh-80px)]"
            >
              {/* Left Sidebar: Profile & Direction */}
              <aside className="w-full md:w-[380px] p-8 md:p-12 md:border-r border-editorial-border flex flex-col justify-between bg-editorial-muted/30">
                <div className="space-y-12">
                  <div className="relative">
                    <div className="w-full aspect-[4/5] bg-editorial-muted rounded-t-full overflow-hidden border border-editorial-highlight shadow-inner">
                      <img src={image!} alt="Your profile" className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-editorial-bg px-6 py-2 border border-editorial-border shadow-sm whitespace-nowrap">
                      <span className="text-[9px] uppercase tracking-widest font-bold">Subject Record #A1-S</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4 text-center">
                    <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-editorial-accent">Primary Direction</p>
                    <h3 className="text-4xl font-serif italic font-light tracking-tight text-editorial-text">{result.season_type}</h3>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-editorial-accent">{result.sub_type}</p>
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-editorial-bg rounded-full text-[9px] uppercase font-bold tracking-tighter border border-editorial-border">
                      Confidence Level: {(result.confidence * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-12 border-t border-editorial-border/50 text-[10px] text-editorial-accent leading-relaxed font-serif italic">
                  "* {result.disclaimer}"
                </div>
              </aside>

              {/* Main Content Area */}
              <div className="flex-1 p-8 md:p-12 space-y-16 overflow-y-auto">
                {/* Core Metrics Grid */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  {[
                    { label: 'Skin Tone Analysis', value: result.analysis.skin_tone },
                    { label: 'Impression & Contrast', value: `${result.analysis.overall_impression} (${result.analysis.contrast})` },
                  ].map((item, i) => (
                    <div key={i} className="space-y-3 border-l-2 border-editorial-highlight pl-6 transition-all hover:border-editorial-accent">
                      <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] text-editorial-accent">{item.label}</h4>
                      <p className="text-sm font-serif italic leading-relaxed text-editorial-text/80">{item.value}</p>
                    </div>
                  ))}
                </section>

                {/* Recommended Palette */}
                <section className="space-y-8">
                  <div className="flex justify-between items-end border-b border-editorial-border pb-3">
                    <h3 className="text-2xl font-serif italic tracking-tight leading-none">Recommended Palette</h3>
                    <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-editorial-accent">Best Selections</span>
                  </div>
                  <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
                    {result.recommended_colors.map((color, i) => (
                      <div key={i} className="space-y-3 group">
                        <div 
                          className="w-full aspect-[3/4] bg-editorial-muted border border-black/5 shadow-sm group-hover:scale-[1.02] transition-transform duration-300" 
                          style={{ backgroundColor: color.hex }}
                        />
                        <div className="space-y-1">
                          <p className="text-[8px] uppercase font-bold tracking-tighter leading-none text-center">{color.name}</p>
                          <p className="text-[7px] italic text-editorial-accent text-center line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity">Expert Choice</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Styling Guide Section */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 pt-12 border-t border-editorial-border">
                  <div className="space-y-10">
                    <h3 className="text-xl font-serif italic border-b border-editorial-border pb-3">Beauty Recommendations</h3>
                    <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest block text-editorial-accent">Lip & Blush</span>
                        <p className="text-xs font-serif italic leading-relaxed">{[...result.makeup_recommendations.lip, ...result.makeup_recommendations.blush].join(', ')}</p>
                      </div>
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest block text-editorial-accent">Hair Tone</span>
                        <p className="text-xs font-serif italic leading-relaxed">{result.hair_recommendations.join(', ')}</p>
                      </div>
                    </div>
                    <div className="bg-editorial-muted p-6 rounded-sm border border-editorial-border">
                      <span className="text-[10px] font-bold uppercase tracking-[0.1em] block text-editorial-accent mb-2">Expert Styling Tip</span>
                      <p className="text-sm font-serif italic text-editorial-text/80 leading-relaxed">
                        "{result.style_tip}"
                      </p>
                    </div>
                  </div>

                  <div className="space-y-10">
                    <h3 className="text-xl font-serif italic border-b border-editorial-border pb-3">Color Restriction</h3>
                    <div className="space-y-6">
                      <div className="flex flex-wrap gap-4">
                        {result.avoid_colors.map((color, i) => (
                          <div key={i} className="flex items-center gap-3 group">
                            <div className="relative">
                              <div className="w-10 h-10 bg-editorial-muted border border-black/5 rounded-full" style={{ backgroundColor: color.hex }} />
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-white/40 rounded-full transition-opacity">
                                <span className="text-lg font-light leading-none">×</span>
                              </div>
                            </div>
                            <span className="text-[9px] uppercase font-bold tracking-widest text-editorial-accent">{color.name}</span>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs font-serif italic text-editorial-accent leading-relaxed border-l-2 border-editorial-highlight pl-4">
                        {result.avoid_colors.map(c => c.name).join(', ')} 등의 컬러는 피부 가시성을 저하시키거나 얼굴에 불필요한 그림자를 만들 수 있으니 주의가 필요합니다.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Note & Meta */}
                <section className="pt-16 mt-16 border-t border-editorial-border flex flex-col md:flex-row justify-between items-start gap-8">
                  <div className="max-w-md space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-widest">Procedural Note</p>
                    <p className="text-[11px] font-serif italic text-editorial-accent/80 leading-relaxed">
                      {result.photo_quality_note}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] uppercase tracking-[0.3em] font-bold mb-1">Verification ID</p>
                    <p className="text-[9px] uppercase tracking-widest font-mono opacity-40">KSY-{new Date().toISOString().slice(0, 10).replace(/-/g, '')}-RE</p>
                  </div>
                </section>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-editorial-text text-editorial-bg py-8">
        <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[9px] uppercase tracking-[0.3em]">Personal Color Profile // AI Analysis Core</div>
          <div className="text-[9px] uppercase tracking-widest font-serif italic opacity-60">Refined Image Consultancy © 2026</div>
        </div>
      </footer>
    </div>
  );
}

