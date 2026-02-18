import { Camera, Mic, Calendar, Video, Globe, User } from "lucide-react";
import PrizePodium from "@/components/PrizePodium";
import { useState } from "react";
import qrCode from "@/assets/qr-code.svg";
import whatsappQr from "@/assets/whatsapp-qr.svg";
import spotlightBadge from "@/assets/spotlight-challenge-badge.svg";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSexample/viewform";
const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/JON6X0wYhjmBwBhwOURl1s";

const PointingFinger = () => (
  <span className="inline-block animate-bounce text-lg" style={{ transform: "rotate(-90deg)" }}>👆</span>
);

const EventFlyer = () => {
  const [showGuidelines, setShowGuidelines] = useState(false);

  // ─── Shared sub-sections ───

  const headerSection = (
    <div className="text-center mb-4">
      <div
        className="w-20 h-20 mx-auto mb-3 rounded-full border border-gold/30 bg-card/40 flex items-center justify-center text-5xl select-none"
        aria-label="Spotlight Challenge"
      >
        🤩
      </div>
      <p className="text-sm font-body font-semibold tracking-[0.2em] uppercase text-gold-light">
        Spotlight Challenge
      </p>
    </div>
  );

  const divider = (
    <div className="flex items-center gap-3 mb-4">
      <div className="flex-1 h-px bg-gold-gradient opacity-40" />
      <Camera className="w-4 h-4 text-accent" />
      <Mic className="w-4 h-4 text-accent" />
      <Video className="w-4 h-4 text-accent" />
      <div className="flex-1 h-px bg-gold-gradient opacity-40" />
    </div>
  );

  const titleSection = (
    <div className="text-center mb-6">
      <h1 className="font-display text-3xl sm:text-4xl font-black text-gold-gradient leading-tight">
        Spotlight Challenge
      </h1>
      <div className="mt-3 relative inline-flex items-center gap-2">
        <button
          onClick={() => setShowGuidelines(true)}
          className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-4 py-1.5 cursor-pointer hover:bg-accent/20 transition-colors"
        >
          <Video className="w-3.5 h-3.5 text-accent" />
          <span className="text-xs font-body font-semibold text-accent">
            🎬 Video Submission Guidelines
          </span>
        </button>
        <PointingFinger />
      </div>
    </div>
  );

  const datesSection = (
    <div className="grid grid-cols-2 gap-3 mb-4">
      <div className="bg-card/60 backdrop-blur border border-border rounded-xl p-4 text-center">
        <Calendar className="w-5 h-5 text-accent mx-auto mb-2" />
        <p className="text-[10px] font-body uppercase tracking-wider text-muted-foreground mb-1">
          Registration Open
        </p>
        <p className="text-lg font-display font-bold text-foreground">
          18 Feb 2026
        </p>
      </div>
      <div className="bg-card/60 backdrop-blur border border-border rounded-xl p-4 text-center">
        <Video className="w-5 h-5 text-accent mx-auto mb-2" />
        <p className="text-[10px] font-body uppercase tracking-wider text-muted-foreground mb-1">
          Last Date of Video Submission
        </p>
        <p className="text-lg font-display font-bold text-foreground">
          28 Feb 2026
        </p>
      </div>
    </div>
  );

  const languageSection = (
    <div className="bg-card/40 border border-border rounded-xl p-4 mb-4 text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <Globe className="w-4 h-4 text-sky" />
        <span className="text-xs font-body font-bold uppercase tracking-wider text-sky">
          Language Options
        </span>
      </div>
      <p className="text-sm font-body font-semibold text-foreground">
        English / German / Japanese
      </p>
      <p className="text-[10px] font-body text-muted-foreground mt-1">
        (English or any foreign language allowed)
      </p>
    </div>
  );

  const qrCodesSection = (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-4">
      {/* Google Form QR */}
      <div className="text-center">
        <div className="relative inline-block">
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-foreground rounded-2xl p-4 shadow-gold cursor-pointer hover:scale-105 transition-transform"
          >
            <img src={qrCode} alt="Scan to Register QR Code" className="w-28 h-28 sm:w-36 sm:h-36" />
          </a>
          <span className="absolute -left-7 top-1/2 -translate-y-1/2 animate-bounce text-lg">👉</span>
        </div>
        <p className="mt-2 text-sm font-body font-bold text-accent tracking-wide">
          📲 Scan to Register
        </p>
      </div>

      {/* WhatsApp Group QR */}
      <div className="text-center">
        <div className="relative inline-block">
          <a
            href={WHATSAPP_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-foreground rounded-2xl p-4 shadow-gold cursor-pointer hover:scale-105 transition-transform"
          >
            <img src={whatsappQr} alt="Join WhatsApp Group QR Code" className="w-28 h-28 sm:w-36 sm:h-36" />
          </a>
          <span className="absolute -right-7 top-1/2 -translate-y-1/2 animate-bounce text-lg">👈</span>
        </div>
        <p className="mt-2 text-sm font-body font-bold text-accent tracking-wide">
          📲 WhatsApp Group
        </p>
      </div>
    </div>
  );

  const footerSection = (
    <div className="text-center border-t border-gold/20 pt-4">
      <div className="flex items-center justify-center gap-3 mb-3 opacity-40">
        <User className="w-6 h-6 text-sky-light" />
        <Mic className="w-5 h-5 text-accent" />
        <Camera className="w-5 h-5 text-sky-light" />
      </div>
      <p className="font-display text-sm sm:text-base italic text-gold-gradient">
        "Showcase Your Confidence. Speak. Shine. Succeed."
      </p>
    </div>
  );

  // ─── Portrait (default) layout ───

  const portraitLayout = (
    <div className="min-h-screen bg-navy-gradient flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-[595px] bg-navy-gradient spotlight-effect shadow-gold rounded-2xl overflow-hidden border border-gold/30 relative">
        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-gold/40 rounded-tl-2xl" />
        <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-gold/40 rounded-tr-2xl" />
        <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-gold/40 rounded-bl-2xl" />
        <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-gold/40 rounded-br-2xl" />

        {/* Badge image (tilted, attached to surface: no shadow / no hover) */}
        <img
          src={spotlightBadge}
          alt="Spotlight Challenge badge"
          className="absolute top-6 left-6 w-40 sm:w-52 rotate-[-35deg] pointer-events-none select-none"
          draggable={false}
        />

        <div className="px-6 sm:px-10 py-8 relative z-10">
          {headerSection}
          {divider}
          {titleSection}
          {datesSection}
          {languageSection}
          <div className="mb-4">
            <PrizePodium />
          </div>
          {qrCodesSection}
          {footerSection}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {portraitLayout}

      {/* Video Submission Guidelines Dialog */}
      <Dialog open={showGuidelines} onOpenChange={setShowGuidelines}>
        <DialogContent className="bg-card border-border max-w-md max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-foreground text-lg font-display">
              🎬 Video Submission Guidelines
            </DialogTitle>
          </DialogHeader>
          <ul className="space-y-3 text-sm font-body text-muted-foreground mt-2">
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span><strong className="text-foreground">Duration:</strong> 2 to 5 minutes only</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span><strong className="text-foreground">Topic:</strong> Self Introduction</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span><strong className="text-foreground">Language:</strong> English or any foreign language (German/Japanese)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>Maintain formal attire and confident body language</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>Ensure clear audio and good lighting</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>
                Keep your framing clean and well-lit
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>No abusive, inappropriate, or offensive content</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>Video should be recorded in landscape mode</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>Speak naturally and avoid reading fully from paper</span>
            </li>
          </ul>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default EventFlyer;
