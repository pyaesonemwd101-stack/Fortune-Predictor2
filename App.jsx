import React, { useState, useEffect } from 'react';
import { 
  LucideMoon, LucideHeart, LucideBriefcase, 
  LucideHome, LucideGraduationCap, LucideShieldAlert, 
  LucideCheckCircle2, LucideXCircle, LucideFlower, LucideGem, LucideCrown 
} from 'lucide-react';

/**
 * DEPLOYMENT NOTE FOR NETLIFY:
 * အကယ်၍ Page Not Found ပြနေပါက 'public' folder ထဲတွင် '_redirects' ဖိုင်ဆောက်ပြီး
 * '/* /index.html 200' ဟု ရေးထည့်ပေးပါ။
 */

// OFFLINE DATA SOURCE: မြန်မာ့ရိုးရာနှင့် အနောက်တိုင်းနက္ခတ်ဗေဒင် ဒေတာများ
const ZODIAC_DATABASE = {
  Aries: { name: "မိဿ (Aries)", icon: "♈", color: "#FF4D4D", flower: "Honeysuckle", stone: "Diamond", jewel: "Ruby", traits: "တက်ကြွပြီး ခေါင်းဆောင်နိုင်စွမ်းရှိသူ" },
  Taurus: { name: "ပြိဿ (Taurus)", icon: "♉", color: "#2ECC71", flower: "Poppy", stone: "Emerald", jewel: "Jade", traits: "တည်ငြိမ်ပြီး စိတ်ချရသော ပုဂ္ဂိုလ်" },
  Gemini: { name: "မေထုန် (Gemini)", icon: "♊", color: "#F1C40F", flower: "Lavender", stone: "Pearl", jewel: "Citrine", traits: "ဉာဏ်ရည်ထက်မြက်ပြီး ဆက်ဆံရေးကောင်းသူ" },
  Cancer: { name: "ကရကဋ် (Cancer)", icon: "♋", color: "#ECF0F1", flower: "White Rose", stone: "Ruby", jewel: "Moonstone", traits: "နူးညံ့ပြီး မိသားစုကို တန်ဖိုးထားသူ" },
  Leo: { name: "သိဟ် (Leo)", icon: "♌", color: "#E67E22", flower: "Sunflower", stone: "Peridot", jewel: "Gold", traits: "ရဲရင့်ပြီး ထင်ပေါ်ကျော်ကြားလိုသူ" },
  Virgo: { name: "ကန် (Virgo)", icon: "♍", color: "#95A5A6", flower: "Morning Glory", stone: "Sapphire", jewel: "Platinum", traits: "စေ့စပ်သေချာပြီး လက်တွေ့ကျသူ" },
  Libra: { name: "တူ (Libra)", icon: "♎", color: "#FAD7A0", flower: "Rose", stone: "Opal", jewel: "Pink Diamond", traits: "မျှတမှုကို မြတ်နိုးပြီး အေးချမ်းလိုသူ" },
  Scorpio: { name: "ဗြိစ္ဆာ (Scorpio)", icon: "♏", color: "#C0392B", flower: "Geranium", stone: "Topaz", jewel: "Garnet", traits: "နက်နဲပြီး စိတ်ဓာတ်ခိုင်မာသူ" },
  Sagittarius: { name: "ဓနု (Sagittarius)", icon: "♐", color: "#9B59B6", flower: "Narcissus", stone: "Turquoise", jewel: "Amethyst", traits: "လွတ်လပ်မှုကို ချစ်မြတ်နိုးသူ" },
  Capricorn: { name: "မကာရ (Capricorn)", icon: "♑", color: "#34495E", flower: "Pansy", stone: "Garnet", jewel: "Black Onyx", traits: "ရည်မှန်းချက်ကြီးပြီး စည်းကမ်းရှိသူ" },
  Aquarius: { name: "ကုမ် (Aquarius)", icon: "♒", color: "#3498DB", flower: "Orchid", stone: "Amethyst", jewel: "Sapphire", traits: "တီထွင်ဆန်းသစ်မှုရှိပြီး လွတ်လပ်သူ" },
  Pisces: { name: "မိန် (Pisces)", icon: "♓", color: "#1ABC9C", flower: "Water Lily", stone: "Aquamarine", jewel: "Pearl", traits: "အိပ်မက်ကြီးပြီး ကိုယ်ချင်းစာတရားရှိသူ" }
};

const LUNAR_ANIMALS = ["မျောက်", "ကြက်", "ခွေး", "ဝက်", "ကြွက်", "နွား", "ကျား", "ယုန်", "နဂါး", "မြွေ", "မြင်း", "ဆိတ်"];

const PREDICTION_BANK = {
  love: ["အချစ်ရေးတွင် နားလည်မှုလွဲခြင်းများ ရှိနိုင်သော်လည်း စိတ်အေးအေးထားပါက ပိုမိုခိုင်မြဲသော ဆက်ဆံရေးရမည်။", "ချစ်သူဟောင်းနှင့် ပြန်လည်ဆုံစည်းရတတ်သည်။ စိတ်လှုပ်ရှားဖွယ် ခရီးတစ်ခု အတူသွားရကိန်းရှိသည်။", "အချစ်သစ်နှင့် ဆုံတွေ့နိုင်သော ကာလဖြစ်သည်။ စိတ်လှုပ်ရှားဖွယ်ရာများ ဖြစ်ပေါ်လာလိမ့်မည်။", "အိမ်ထောင်ရေးတွင် ကြားလူနှောင့်ယှက်တတ်သဖြင့် သတိထား ဆက်ဆံပါ။", "ကိုယ်ချစ်ရသူထံမှ အဖိုးတန်လက်ဆောင်တစ်ခု ရရှိတတ်ပြီး ပျော်ရွှင်ရမည်။", "လူပျို/အပျိုများ စန်းပွင့်နေသော အချိန်ဖြစ်သည်။ ရွေးချယ်စရာများ များပြားနေလိမ့်မည်။", "ချစ်သူနှင့် အတူတူ လုပ်ငန်းစပ်တူလုပ်ရန် အခွင့်အရေးပေါ်လာမည်။", "ဝေးကွာနေသော ချစ်သူထံမှ သတင်းကောင်း ကြားရတတ်သည်။"],
  business: ["လုပ်ငန်းသစ်များ စတင်ရန် အထူးကောင်းမွန်သော ကာလဖြစ်သည်။ အကျိုးအမြတ်များစွာ ရရှိလိမ့်မည်။", "ရင်းနှီးမြှုပ်နှံမှုအသစ်များ အကျိုးပေးမည်။ အလုပ်ရှင်၏ ယုံကြည်မှုကို ရရှိမည့် အချိန်ဖြစ်သည်။", "ငွေကြေးကိစ္စတွင် အတိုက်အခံ ရှိတတ်သည်။ စာချုပ်စာတမ်းများ လက်မှတ်ထိုးလျှင် သတိပြုပါ။", "နိုင်ငံခြားနှင့် ပတ်သက်သော အလုပ်အကိုင်များ အောင်မြင်မှု ရရှိလိမ့်မည်။", "မမျှော်လင့်ဘဲ အမွေရခြင်း သို့မဟုတ် ထီပေါက်ခြင်းကဲ့သို့ ငွေဝင်တတ်သည်။", "လုပ်ဖော်ကိုင်ဖက်များ၏ ကူညီမှုဖြင့် အခက်အခဲများကို ကျော်လွှားနိုင်မည်။", "အနုပညာ သို့မဟုတ် တီထွင်ဖန်တီးမှု လုပ်ငန်းများ အထူးအောင်မြင်မည်။", "ကုန်သွယ်မှုလုပ်ငန်းများတွင် အမြတ်အစွန်း နှစ်ဆတိုး၍ ရရှိတတ်သည်။"],
  education: ["သင်ယူမှုပိုင်းတွင် အာရုံစူးစိုက်မှု ကောင်းမွန်နေပြီး စာမေးပွဲများတွင် ထူးချွန်စွာ အောင်မြင်နိုင်ပါသည်။", "ပညာရပ်အသစ်များ လေ့လာရန် အခွင့်အရေးရမည်။ ဆရာသမားများ၏ ချီးကျူးမှုကို ခံရလိမည်။", "စာပေသင်ကြားမှုတွင် အနှောင့်အယှက် အနည်းငယ်ရှိနိုင်သော်လည်း ကြိုးစားပါက ကျော်လွှားနိုင်မည်။", "ပညာတော်သင် သွားရကိန်း ရှိသည်။ ဘာသာစကား အသစ်များကို လေ့လာသင့်သော အချိန်ဖြစ်သည်။", "သုတေသန လုပ်ငန်းများ လုပ်ကိုင်နေသူများ အောင်မြင်မှု အထွတ်အထိပ်သို့ ရောက်မည်။", "နည်းပညာပိုင်းဆိုင်ရာ သင်တန်းများ တက်ရောက်ခြင်းဖြင့် အနာဂတ်အတွက် အကျိုးရှိမည်။", "စာမေးပွဲရလဒ်များတွင် မမျှော်လင့်ဘဲ ထူးချွန်သော အမှတ်များ ရရှိတတ်သည်။", "စာအုပ်စာပေ ထုတ်ဝေခြင်း သို့မဟုတ် ရေးသားခြင်းများ အကျိုးပေးမည့် အချိန်ဖြစ်သည်။"],
  family: ["မိသားစုအတွင်း နွေးထွေးမှုရှိပြီး လူကြီးမိဘများ၏ ကူညီထောက်ပံ့မှုကို ရရှိမည်။", "အိမ်တွင်းရေး အေးချမ်းသာယာနေမည့် ကာလဖြစ်သည်။ ဧည့်သည်ကောင်းများ လာတတ်သည်။", "မိသားစုအတွင်း စကားများတတ်သဖြင့် သည်းခံပါ။ အိမ်ပြင်ဆင်ခြင်းများ ပြုလုပ်ရတတ်သည်။", "ဆွေမျိုးသားချင်းများထံမှ ဝမ်းမြောက်စရာ သတင်းကောင်းများ ကြားရလိမ့်မည်။", "အိမ်ထောင်စုအတွင်း အဖွဲ့ဝင်သစ် တိုးတတ်ခြင်း သို့မဟုတ် မင်္ဂလာပွဲ ရှိတတ်သည်။", "ရပ်ဝေးမှ မိသားစုဝင်များ ပြန်လည်ဆုံစည်းရသဖြင့် ပျော်ရွှင်ရမည်။", "အိမ်ခြံမြေ ဝယ်ယူခြင်း သို့မဟုတ် အိုးအိမ်သစ် ပြောင်းရွှေ့ခြင်းများ အောင်မြင်မည်။", "မိဘများ၏ ကျန်းမာရေးအတွက် အထူးဂရုစိုက်ပေးရမည့် ကာလဖြစ်သည်။"],
  threat: ["အစာအိမ်နှင့် အသက်ရှူလမ်းကြောင်းဆိုင်ရာ ပြဿနာများကို အနည်းငယ် သတိပြုပါ။", "ယာဉ်အန္တရာယ်၊ လမ်းအန္တရာယ် သတိထားပါ။ ခရီးဝေးသွားရန် မသင့်သေးပါ။", "သွေးတိုးနှင့် နှလုံးရောဂါ အခံရှိသူများ ဂရုစိုက်ပါ။ အိပ်ရေးဝဝ အိပ်စက်ပါ။", "ရေနှင့် ပတ်သက်သော ဘေးအန္တရာယ် ရှိတတ်သဖြင့် မြစ်၊ ချောင်းများ သတိထားပါ။", "လျှပ်စစ်ပစ္စည်းများနှင့် မီးဘေးအန္တရာယ်ကို အထူးဂရုပြုရန် လိုအပ်သည်။", "အညံ့အခိုက် ရှိတတ်သဖြင့် အတိုက်အခံ ပြုလုပ်ခြင်းမှ ရှောင်ကြဉ်ပါ။", "ညှပ်ရိုး သို့မဟုတ် ခါးပိုင်းဆိုင်ရာ နာကျင်မှုများ ဖြစ်တတ်သည်။", "အစာအဆိပ်သင့်ခြင်း သို့မဟုတ် ဓာတ်မတည့်ခြင်းများကို သတိထားပါ။"],
  toAction: ["ကိုယ်ပိုင် ဆုံးဖြတ်ချက်ကို ယုံကြည်မှုရှိရှိ အကောင်အထည်ဖော်ပါ။", "အလှူအတန်းများများ ပြုလုပ်ပါ။ ဘာသာရေးဝတ်ပြုမှုကို အလေးထားပါ။", "မိတ်ဆွေအပေါင်းအသင်းသစ်များနှင့် မိတ်ဖွဲ့ပါ။ ခရီးတိုလေးများ ထွက်ပေးပါ။", "ကျန်းမာရေးအတွက် လေ့ကျင့်ခန်း ပုံမှန်လုပ်ဆောင်ပါ။", "ပန်းအလှစိုက်ခြင်း သို့မဟုတ် သဘာဝနှင့် နီးစပ်အောင် နေထိုင်ပါ။", "စာပေဖတ်ရှုခြင်းဖြင့် စိတ်အပန်းဖြေမှုကို ရှာဖွေပါ။", "အဝတ်အစားသစ်များ ဝယ်ယူခြင်းက စိတ်ရွှင်လန်းစေပါလိမ့်မည်။", "လူကြီးသူမများအား ကန်တော့ခြင်းဖြင့် ကံကောင်းခြင်းများ ရရှိမည်။"],
  toAvoid: ["အရေးကြီးသော ကိစ္စများတွင် ဒေါသတကြီး ဆုံးဖြတ်ခြင်းကို ရှောင်ကြဉ်ပါ။", "ငွေအမြောက်အမြား ချေးငှားခြင်းကို ရှောင်ပါ။ အာမခံခြင်း မပြုလုပ်ပါနှင့်။", "ညဉ့်နက်သန်းခေါင် အပြင်ထွက်ခြင်းကို ရှောင်ပါ။ အစိမ်းရောင် အဝတ်အစား ဆင်ယင်မှု ရှောင်ပါ။", "စကားအခြေအတင် ငြင်းခုံခြင်းကို ရှောင်ပါ။ သည်းခံခြင်းဖြင့် အောင်မြင်မှုရမည်။", "အသားစိမ်း ငါးစိမ်း စားသုံးခြင်းမှ ရှောင်ကြဉ်ပါ။", "အမှောင်ထုထဲတွင် တစ်ယောက်တည်း အချိန်အကြာကြီး နေထိုင်ခြင်းကို ရှောင်ပါ။", "သူတစ်ပါးကိစ္စတွင် ကြားဝင်စွက်ဖက်ခြင်းမှ လုံးဝရှောင်ကြဉ်ပါ။", "ဆေးလိပ်နှင့် အရက်သေစာ သောက်သုံးမှုကို လျှော့ချပါ။"]
};

const ZODIAC_ICONS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];

export default function App() {
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('1');
  const [year, setYear] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const getZodiacKey = (d, m) => {
    const dayNum = parseInt(d);
    const monNum = parseInt(m);
    if ((monNum === 3 && dayNum >= 21) || (monNum === 4 && dayNum <= 19)) return "Aries";
    if ((monNum === 4 && dayNum >= 20) || (monNum === 5 && dayNum <= 20)) return "Taurus";
    if ((monNum === 5 && dayNum >= 21) || (monNum === 6 && dayNum <= 20)) return "Gemini";
    if ((monNum === 6 && dayNum >= 21) || (monNum === 7 && dayNum <= 22)) return "Cancer";
    if ((monNum === 7 && dayNum >= 23) || (monNum === 8 && dayNum <= 22)) return "Leo";
    if ((monNum === 8 && dayNum >= 23) || (monNum === 9 && dayNum <= 22)) return "Virgo";
    if ((monNum === 9 && dayNum >= 23) || (monNum === 10 && dayNum <= 22)) return "Libra";
    if ((monNum === 10 && dayNum >= 23) || (monNum === 11 && dayNum <= 21)) return "Scorpio";
    if ((monNum === 11 && dayNum >= 22) || (monNum === 12 && dayNum <= 21)) return "Sagittarius";
    if ((monNum === 12 && dayNum >= 22) || (monNum === 1 && dayNum <= 19)) return "Capricorn";
    if ((monNum === 1 && dayNum >= 20) || (monNum === 2 && dayNum <= 18)) return "Aquarius";
    return "Pisces";
  };

  const calculateFortune = () => {
    if (!day || !year || !month) return;
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      const zKey = getZodiacKey(day, month);
      const zodiac = ZODIAC_DATABASE[zKey];
      const lunarIndex = parseInt(year) % 12;
      const lunarAnimal = LUNAR_ANIMALS[lunarIndex];
      
      const compositeSeed = (parseInt(day) + (parseInt(month) * 31) + (parseInt(year) % 100)) % 8;

      setResult({
        ...zodiac,
        lunarAnimal,
        predictions: {
          love: PREDICTION_BANK.love[compositeSeed],
          business: PREDICTION_BANK.business[compositeSeed],
          education: PREDICTION_BANK.education[compositeSeed],
          family: PREDICTION_BANK.family[compositeSeed],
          threat: PREDICTION_BANK.threat[compositeSeed]
        },
        toAction: PREDICTION_BANK.toAction[compositeSeed],
        toAvoid: PREDICTION_BANK.toAvoid[compositeSeed],
        luckyNumber: ((parseInt(day) * 13) + (parseInt(month) * 7)) % 100
      });
      setLoading(false);
      window.scrollTo({ top: 400, behavior: 'smooth' });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#050316] text-white p-4 font-sans relative overflow-x-hidden">
      {/* Dynamic Background Stars */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div 
            key={i}
            className="absolute bg-white rounded-full opacity-20 animate-pulse"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDuration: Math.random() * 3 + 2 + 's'
            }}
          />
        ))}
      </div>

      <div className="max-w-2xl mx-auto relative z-10 space-y-6 py-6 md:py-12">
        <div className="text-center space-y-8 mb-4">
          <div className="relative flex justify-center items-center h-48 md:h-64">
             <div className="absolute w-24 h-24 md:w-32 md:h-32 bg-amber-500/20 rounded-full blur-3xl animate-pulse"></div>
             <div className="absolute w-40 h-40 md:w-56 md:h-56 border border-amber-500/10 rounded-full"></div>
             <div className="relative w-40 h-40 md:w-56 md:h-56 animate-[spin_30s_linear_infinite]">
                {ZODIAC_ICONS.map((icon, index) => {
                  const angle = (index * 360) / 12;
                  return (
                    <div
                      key={index}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        transform: `rotate(${angle}deg) translateY(-85px) rotate(-${angle}deg)`,
                      }}
                    >
                      <span className="text-xl md:text-2xl text-amber-500/60 hover:text-amber-400 transition-colors duration-300">
                        {icon}
                      </span>
                    </div>
                  );
                })}
             </div>

             <div className="absolute flex flex-col items-center justify-center p-4 rounded-full bg-amber-500/5 border border-amber-500/20 shadow-[0_0_50px_rgba(245,158,11,0.1)]">
                <LucideMoon className="w-8 h-8 md:w-12 md:h-12 text-amber-500" />
             </div>
          </div>

          <div className="-mt-4">
            <h1 className="text-4xl md:text-6xl font-black tracking-tight italic bg-clip-text text-transparent bg-gradient-to-b from-white to-amber-500">
               ဟောကိန်း
            </h1>
            <p className="text-[10px] md:text-xs tracking-[0.4em] opacity-50 font-black uppercase text-amber-200">PRO VERSION 1.1</p>
          </div>
        </div>

        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 shadow-2xl">
          <div className="grid grid-cols-1 gap-6 mb-8">
            <div className="grid grid-cols-2 gap-4">
               <InputField label="မွေးရက်" value={day} onChange={setDay} placeholder="DD" />
               <InputField label="မွေးနှစ်" value={year} onChange={setYear} placeholder="YYYY" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-black text-amber-500/70 ml-2 tracking-widest">မွေးလ</label>
              <select 
                value={month} 
                onChange={(e) => setMonth(e.target.value)}
                className="w-full bg-white/[0.05] border border-white/10 rounded-xl p-4 text-center font-bold text-lg outline-none focus:border-amber-500 transition-all appearance-none cursor-pointer"
              >
                {["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].map((m, i) => (
                  <option key={m} value={i+1} className="bg-[#050316]">{m}</option>
                ))}
              </select>
            </div>
          </div>
          
          <button 
            onClick={calculateFortune}
            disabled={loading}
            className="w-full py-5 bg-gradient-to-r from-amber-600 to-amber-400 text-black font-black text-lg rounded-2xl shadow-lg active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? "စကြာဝဠာဒေတာများ ဖတ်ယူနေသည်..." : "ဟောစာတမ်း ကြည့်မည်"}
          </button>
        </div>

        {result && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-10 duration-700">
            <div className="bg-white/[0.03] backdrop-blur-3xl border border-amber-500/30 rounded-[2.5rem] p-6 md:p-10 relative overflow-hidden">
              <div className="flex flex-col items-center gap-6 text-center">
                <div className="relative">
                  <div className="w-32 h-32 md:w-40 md:h-40 bg-white/5 rounded-full flex items-center justify-center border-2 border-amber-500/20 shadow-2xl">
                    <span className="text-7xl md:text-8xl">{result.icon}</span>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-amber-500 text-black px-4 py-1 rounded-full text-[10px] font-black uppercase">
                    {result.name.split(' ')[0]}
                  </div>
                </div>
                
                <div className="space-y-3 w-full">
                  <h2 className="text-3xl md:text-5xl font-black text-amber-400 uppercase tracking-tighter">{result.name}</h2>
                  <p className="text-white/50 text-xs font-bold px-4">{result.traits}</p>
                  
                  <div className="flex flex-wrap justify-center gap-2 pt-2">
                    <Badge label="Lunar" value={result.lunarAnimal} />
                    <Badge label="Lucky" value={result.luckyNumber} />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 w-full pt-4">
                  <MiniCard label="ပန်း" value={result.flower} icon={LucideFlower} />
                  <MiniCard label="ကျောက်" value={result.stone} icon={LucideGem} />
                  <MiniCard label="ရတနာ" value={result.jewel} icon={LucideCrown} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <PredictCard title="အချစ်ရေး" text={result.predictions.love} icon={LucideHeart} color="#ff6b6b" />
              <PredictCard title="စီးပွားရေး" text={result.predictions.business} icon={LucideBriefcase} color="#4cd137" />
              <PredictCard title="ပညာရေး" text={result.predictions.education} icon={LucideGraduationCap} color="#48dbfb" />
              <PredictCard title="မိသားစု" text={result.predictions.family} icon={LucideHome} color="#ff9f43" />
            </div>

            <div className="bg-white/[0.02] border border-white/5 rounded-[2rem] p-6 space-y-6">
              <WarningItem title="အသက်အန္တရာယ်" text={result.predictions.threat} color="text-red-400" icon={LucideShieldAlert} />
              <WarningItem title="ယခုလုပ်ရန်" text={result.toAction} color="text-green-400" icon={LucideCheckCircle2} />
              <WarningItem title="အထူးရှောင်ရန်" text={result.toAvoid} color="text-amber-400" icon={LucideXCircle} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function InputField({ label, value, onChange, placeholder }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] uppercase font-black text-amber-500/70 ml-2 tracking-widest">{label}</label>
      <input 
        type="number" 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder} 
        className="w-full bg-white/[0.05] border border-white/10 rounded-xl p-4 text-center font-bold text-lg outline-none focus:border-amber-500 transition-all" 
      />
    </div>
  );
}

function Badge({ label, value }) {
  return (
    <div className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase bg-white/5 border border-white/10">
      <span className="opacity-40">{label}:</span> <span className="text-amber-400 ml-1">{value}</span>
    </div>
  );
}

function MiniCard({ label, value, icon: Icon }) {
  return (
    <div className="bg-white/5 p-3 rounded-2xl border border-white/5 text-center">
      <Icon size={14} className="text-amber-500 mx-auto mb-1" />
      <span className="block text-[8px] uppercase text-white/30 font-black">{label}</span>
      <span className="block text-[10px] font-bold text-white/90 truncate">{value}</span>
    </div>
  );
}

function PredictCard({ title, text, icon: Icon, color }) {
  return (
    <div className="bg-white/[0.03] border border-white/5 p-6 rounded-3xl hover:bg-white/[0.06] transition-all">
      <div className="flex items-center gap-3 mb-3">
        <Icon size={18} style={{ color }} />
        <h4 className="font-black text-[11px] uppercase tracking-widest" style={{ color }}>{title}</h4>
      </div>
      <p className="text-sm text-white/70 leading-relaxed italic">"{text}"</p>
    </div>
  );
}

function WarningItem({ title, text, color, icon: Icon }) {
  return (
    <div className="space-y-2">
      <div className={`flex items-center gap-2 ${color} font-black uppercase text-[10px] tracking-widest`}>
        <Icon size={14} /> {title}
      </div>
      <p className="text-sm text-white/60 pl-6 border-l border-white/10 leading-relaxed">{text}</p>
    </div>
  );
}