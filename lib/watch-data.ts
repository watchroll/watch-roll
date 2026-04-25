export interface Watch {
  brand: string
  model: string
  diameter: number
  material: string
  cat: 'S' | 'D' | 'T'
  tags: string[]
  price: string
}

export const WATCHES: Watch[] = [
  {brand:"Patek Philippe",model:"Nautilus 5711/1A",diameter:40,material:"steel",cat:"S",tags:["sporty","iconic","integrated"],price:"~$34k"},
  {brand:"Patek Philippe",model:"Calatrava 5196G",diameter:37,material:"gold",cat:"D",tags:["dress","minimalist","classic"],price:"~$22k"},
  {brand:"Patek Philippe",model:"Aquanaut 5168G",diameter:42,material:"gold",cat:"S",tags:["sporty","colourful","rubber"],price:"~$33k"},
  {brand:"Patek Philippe",model:"Perpetual Calendar 5320G",diameter:40,material:"gold",cat:"D",tags:["complication","moonphase","dress"],price:"~$60k"},
  {brand:"Patek Philippe",model:"Annual Calendar 5205R",diameter:40,material:"gold",cat:"D",tags:["complication","annual","dress"],price:"~$43k"},
  {brand:"Patek Philippe",model:"Nautilus 5726A Annual Calendar",diameter:40,material:"steel",cat:"S",tags:["sporty","annual","integrated"],price:"~$55k"},
  {brand:"Audemars Piguet",model:"Royal Oak 15500ST",diameter:41,material:"steel",cat:"S",tags:["sporty","iconic","integrated"],price:"~$24k"},
  {brand:"Audemars Piguet",model:"Royal Oak 15202ST",diameter:39,material:"steel",cat:"S",tags:["sporty","slim","iconic"],price:"~$47k"},
  {brand:"Audemars Piguet",model:"Royal Oak Offshore 26400",diameter:44,material:"carbon",cat:"S",tags:["bold","large","chronograph"],price:"~$41k"},
  {brand:"Audemars Piguet",model:"Code 11.59 Perpetual",diameter:41,material:"gold",cat:"D",tags:["complication","modern","perpetual"],price:"~$155k"},
  {brand:"Audemars Piguet",model:"Millenary 4101",diameter:47,material:"gold",cat:"D",tags:["avant-garde","oval","skeletonised"],price:"~$38k"},
  {brand:"A. Lange & Söhne",model:"Datograph Up/Down",diameter:41,material:"platinum",cat:"D",tags:["german","chronograph","dress"],price:"~$78k"},
  {brand:"A. Lange & Söhne",model:"Lange 1 25th Anniversary",diameter:38,material:"gold",cat:"D",tags:["german","asymmetric","outsize-date"],price:"~$31.5k"},
  {brand:"A. Lange & Söhne",model:"Zeitwerk Striking Time",diameter:44,material:"gold",cat:"D",tags:["german","digital","jumping"],price:"~$112k"},
  {brand:"A. Lange & Söhne",model:"Saxonia Thin 211",diameter:40,material:"gold",cat:"D",tags:["german","minimalist","slim"],price:"~$19k"},
  {brand:"A. Lange & Söhne",model:"Odysseus 363.168",diameter:40,material:"steel",cat:"S",tags:["german","sporty","integrated"],price:"~$29.2k"},
  {brand:"A. Lange & Söhne",model:"Double Split",diameter:43,material:"gold",cat:"D",tags:["german","rattrapante","chronograph"],price:"~$195k"},
  {brand:"Vacheron Constantin",model:"Patrimony Tourbillon",diameter:41,material:"platinum",cat:"D",tags:["swiss","tourbillon","slim"],price:"~$145k"},
  {brand:"Vacheron Constantin",model:"Overseas Perpetual",diameter:41,material:"steel",cat:"S",tags:["swiss","sporty","perpetual"],price:"~$43.5k"},
  {brand:"Vacheron Constantin",model:"Overseas Dual Time",diameter:41,material:"steel",cat:"S",tags:["swiss","sporty","gmt"],price:"~$27k"},
  {brand:"Vacheron Constantin",model:"Traditionnelle Complete Calendar",diameter:38,material:"gold",cat:"D",tags:["swiss","classic","moonphase"],price:"~$25.5k"},
  {brand:"F.P. Journe",model:"Resonance R",diameter:40,material:"gold",cat:"D",tags:["swiss","movement","avant-garde"],price:"~$110k"},
  {brand:"F.P. Journe",model:"Chronomètre Bleu",diameter:39,material:"tantalum",cat:"D",tags:["swiss","minimalist","unique"],price:"~$70k"},
  {brand:"F.P. Journe",model:"Tourbillon Souverain",diameter:38,material:"tantalum",cat:"D",tags:["swiss","tourbillon","dress"],price:"~$145k"},
  {brand:"F.P. Journe",model:"Astronomic Blue",diameter:44,material:"tantalum",cat:"D",tags:["swiss","grand","astronomy"],price:"~$900k"},
  {brand:"Richard Mille",model:"RM 011 Felipe Massa",diameter:50,material:"carbon",cat:"S",tags:["avant-garde","chronograph","annual"],price:"~$185k"},
  {brand:"Richard Mille",model:"RM 035 Americas",diameter:49,material:"titanium",cat:"S",tags:["avant-garde","lightweight","skeletonised"],price:"~$110k"},
  {brand:"Richard Mille",model:"RM 056 Sapphire",diameter:50,material:"sapphire",cat:"D",tags:["avant-garde","transparent","tourbillon"],price:"~$2M"},
  {brand:"Richard Mille",model:"RM 67-02 Pinturault",diameter:38,material:"titanium",cat:"S",tags:["avant-garde","ultra-light","slim"],price:"~$120k"},
  {brand:"Rolex",model:"Cosmograph Daytona 116500LN",diameter:40,material:"steel",cat:"S",tags:["sporty","iconic","chronograph"],price:"~$13.1k"},
  {brand:"Rolex",model:"Submariner Date 126610LN",diameter:41,material:"steel",cat:"T",tags:["diver","iconic","tool"],price:"~$9.1k"},
  {brand:"Rolex",model:"Submariner No-Date 124060",diameter:41,material:"steel",cat:"T",tags:["diver","minimalist","tool"],price:"~$8.1k"},
  {brand:"Rolex",model:"GMT-Master II 126710BLRO",diameter:40,material:"steel",cat:"T",tags:["travel","gmt","sporty"],price:"~$10.1k"},
  {brand:"Rolex",model:"Day-Date 40 228239",diameter:40,material:"gold",cat:"D",tags:["dress","iconic","president"],price:"~$36.5k"},
  {brand:"Rolex",model:"Sea-Dweller Deepsea 126660",diameter:44,material:"steel",cat:"T",tags:["diver","extreme","tool"],price:"~$13.1k"},
  {brand:"Rolex",model:"Sky-Dweller 336934",diameter:42,material:"gold",cat:"S",tags:["travel","annual","sporty"],price:"~$16.8k"},
  {brand:"Rolex",model:"Oyster Perpetual 124300 Coral",diameter:41,material:"steel",cat:"D",tags:["minimalist","colourful","casual"],price:"~$6.1k"},
  {brand:"Rolex",model:"Explorer II 226570",diameter:42,material:"steel",cat:"T",tags:["adventure","gmt","tool"],price:"~$8.9k"},
  {brand:"Rolex",model:"Milgauss 116400GV",diameter:40,material:"steel",cat:"T",tags:["anti-magnetic","tool","unique"],price:"~$7.5k"},
  {brand:"Rolex",model:"Datejust 41 126334",diameter:41,material:"steel",cat:"D",tags:["classic","dress","date"],price:"~$7.2k"},
  {brand:"Omega",model:"Speedmaster Moonwatch",diameter:42,material:"steel",cat:"S",tags:["iconic","chronograph","heritage"],price:"~$6.4k"},
  {brand:"Omega",model:"Seamaster Diver 300M",diameter:42,material:"steel",cat:"T",tags:["diver","modern","tool"],price:"~$5.6k"},
  {brand:"Omega",model:"Seamaster 300 Re-edition",diameter:41,material:"steel",cat:"T",tags:["diver","vintage","heritage"],price:"~$5.4k"},
  {brand:"Omega",model:"Planet Ocean Ultra Deep",diameter:45,material:"ceramic",cat:"T",tags:["diver","extreme","tool"],price:"~$12.8k"},
  {brand:"Omega",model:"Constellation Globemaster",diameter:41,material:"steel",cat:"D",tags:["dress","classic","annual"],price:"~$6.4k"},
  {brand:"Omega",model:"De Ville Trésor",diameter:40,material:"gold",cat:"D",tags:["dress","slim","minimalist"],price:"~$12k"},
  {brand:"Cartier",model:"Santos de Cartier WSSA0018",diameter:39,material:"steel",cat:"S",tags:["iconic","square","classic"],price:"~$7.3k"},
  {brand:"Cartier",model:"Tank Must WSTA0041",diameter:33,material:"steel",cat:"D",tags:["iconic","rectangular","art-deco"],price:"~$4.2k"},
  {brand:"Cartier",model:"Ballon Bleu 42mm",diameter:42,material:"steel",cat:"D",tags:["round","elegant","modern"],price:"~$5.5k"},
  {brand:"Cartier",model:"Rotonde Astrotourbillon",diameter:47,material:"gold",cat:"D",tags:["tourbillon","french","round"],price:"~$175k"},
  {brand:"Cartier",model:"Crash WGCR0009",diameter:38,material:"gold",cat:"D",tags:["surrealist","unique","iconic"],price:"~$75k"},
  {brand:"IWC Schaffhausen",model:"Portugieser Perpetual",diameter:44,material:"gold",cat:"D",tags:["complication","classic","dress"],price:"~$43k"},
  {brand:"IWC Schaffhausen",model:"Big Pilot's Watch",diameter:46,material:"steel",cat:"T",tags:["aviation","bold","large"],price:"~$7.7k"},
  {brand:"IWC Schaffhausen",model:"Pilot's Chronograph",diameter:41,material:"steel",cat:"T",tags:["aviation","chronograph","tool"],price:"~$5.4k"},
  {brand:"IWC Schaffhausen",model:"Ingenieur Automatic",diameter:40,material:"steel",cat:"S",tags:["sporty","anti-magnetic","modern"],price:"~$5.4k"},
  {brand:"IWC Schaffhausen",model:"Portofino Moonphase",diameter:45,material:"gold",cat:"D",tags:["dress","moonphase","manual"],price:"~$18.5k"},
  {brand:"Jaeger-LeCoultre",model:"Reverso Tribute Tourbillon",diameter:45,material:"gold",cat:"D",tags:["rectangular","reversible","tourbillon"],price:"~$148k"},
  {brand:"Jaeger-LeCoultre",model:"Reverso Classic Duoface",diameter:47,material:"steel",cat:"D",tags:["rectangular","reversible","classic"],price:"~$9.4k"},
  {brand:"Jaeger-LeCoultre",model:"Master Ultra Thin Perpetual",diameter:39,material:"gold",cat:"D",tags:["slim","perpetual","moonphase"],price:"~$25.5k"},
  {brand:"Jaeger-LeCoultre",model:"Polaris Chronograph",diameter:42,material:"steel",cat:"S",tags:["sporty","diver","heritage"],price:"~$8.8k"},
  {brand:"Breguet",model:"Tradition Fusée Tourbillon",diameter:41,material:"platinum",cat:"D",tags:["french","tourbillon","movement"],price:"~$275k"},
  {brand:"Breguet",model:"Marine Chronographe 5527",diameter:44,material:"gold",cat:"S",tags:["french","sporty","naval"],price:"~$37k"},
  {brand:"Breguet",model:"Type XX Chronographe",diameter:42,material:"steel",cat:"T",tags:["aviation","sporty","chronograph"],price:"~$9.8k"},
  {brand:"Breguet",model:"Classique 5177BA",diameter:38,material:"gold",cat:"D",tags:["dress","minimalist","french"],price:"~$16.5k"},
  {brand:"Panerai",model:"Luminor Marina PAM01392",diameter:44,material:"steel",cat:"T",tags:["bold","diver","italian"],price:"~$7.8k"},
  {brand:"Panerai",model:"Radiomir 1940 PAM00574",diameter:47,material:"gold",cat:"T",tags:["bold","vintage","italian"],price:"~$19k"},
  {brand:"Panerai",model:"Submersible Carbotech PAM01616",diameter:47,material:"carbon",cat:"T",tags:["bold","diver","avant-garde"],price:"~$14.5k"},
  {brand:"Panerai",model:"Luminor Due PAM00927",diameter:38,material:"steel",cat:"D",tags:["italian","slim","versatile"],price:"~$5.8k"},
  {brand:"Hublot",model:"Big Bang Integral Ceramic",diameter:42,material:"ceramic",cat:"S",tags:["bold","modern","integrated"],price:"~$25.8k"},
  {brand:"Hublot",model:"Classic Fusion Aerofusion",diameter:45,material:"titanium",cat:"S",tags:["modern","skeletonised","moonphase"],price:"~$19.3k"},
  {brand:"Hublot",model:"Spirit of Big Bang Tourbillon",diameter:45,material:"carbon",cat:"S",tags:["bold","tourbillon","tonneau"],price:"~$110k"},
  {brand:"Blancpain",model:"Fifty Fathoms Bathyscaphe",diameter:43,material:"ceramic",cat:"T",tags:["diver","heritage","swiss"],price:"~$11.4k"},
  {brand:"Blancpain",model:"Fifty Fathoms 5015",diameter:45,material:"steel",cat:"T",tags:["diver","large","heritage"],price:"~$16.5k"},
  {brand:"Blancpain",model:"Villeret Tourbillon 6025",diameter:38,material:"gold",cat:"D",tags:["dress","tourbillon","movement"],price:"~$80k"},
  {brand:"Zenith",model:"El Primero Chronomaster Original",diameter:38,material:"steel",cat:"S",tags:["chronograph","heritage","movement"],price:"~$7.9k"},
  {brand:"Zenith",model:"Chronomaster Revival A3818",diameter:37,material:"steel",cat:"S",tags:["vintage","chronograph","heritage"],price:"~$8k"},
  {brand:"Zenith",model:"Defy Extreme Carbon",diameter:45,material:"carbon",cat:"S",tags:["avant-garde","skeletonised","tourbillon"],price:"~$35.9k"},
  {brand:"Zenith",model:"Pilot Type 20 Extra Special",diameter:45,material:"steel",cat:"T",tags:["aviation","large","vintage"],price:"~$6.9k"},
  {brand:"Chopard",model:"L.U.C Full Strike",diameter:42,material:"gold",cat:"D",tags:["minute-repeater","complication","dress"],price:"~$250k"},
  {brand:"Chopard",model:"Alpine Eagle Large Steel",diameter:41,material:"steel",cat:"S",tags:["sporty","integrated","modern"],price:"~$6.5k"},
  {brand:"Grand Seiko",model:"Snowflake SBGA211",diameter:41,material:"titanium",cat:"D",tags:["japanese","springdrive","nature"],price:"~$6.2k"},
  {brand:"Grand Seiko",model:"Hi-Beat SLGH005 Green",diameter:40,material:"steel",cat:"S",tags:["japanese","hi-beat","modern"],price:"~$8.1k"},
  {brand:"Grand Seiko",model:"Seasons Spring SBGE257",diameter:44,material:"titanium",cat:"D",tags:["japanese","springdrive","gmt"],price:"~$5.9k"},
  {brand:"Bvlgari",model:"Octo Finissimo Ultra",diameter:40,material:"titanium",cat:"D",tags:["italian","ultra-slim","record"],price:"~$70k"},
  {brand:"Bvlgari",model:"Octo Roma Automatic",diameter:41,material:"steel",cat:"S",tags:["italian","octagonal","sporty"],price:"~$5.3k"},
  {brand:"Nomos Glashütte",model:"Tangente Neomatik 39",diameter:39,material:"steel",cat:"D",tags:["german","bauhaus","minimalist"],price:"~$2.8k"},
  {brand:"Nomos Glashütte",model:"Metro Datum Gangreserve",diameter:37,material:"steel",cat:"D",tags:["german","bauhaus","dress"],price:"~$3.3k"},
  {brand:"MB&F",model:"Legacy Machine No.1",diameter:44,material:"gold",cat:"D",tags:["avant-garde","movement","tourbillon"],price:"~$98k"},
  {brand:"MB&F",model:"HM9 Flow",diameter:57,material:"titanium",cat:"D",tags:["avant-garde","bold","skeletonised"],price:"~$215k"},
  {brand:"H. Moser & Cie",model:"Endeavour Perpetual Moon",diameter:40,material:"gold",cat:"D",tags:["swiss","fumé","moonphase"],price:"~$29.9k"},
  {brand:"H. Moser & Cie",model:"Streamliner Flyback",diameter:42,material:"steel",cat:"S",tags:["swiss","integrated","chronograph"],price:"~$29.5k"},
  {brand:"Girard-Perregaux",model:"Laureato 42mm",diameter:42,material:"steel",cat:"S",tags:["swiss","integrated","octagonal"],price:"~$9.3k"},
  {brand:"Girard-Perregaux",model:"Tourbillon Three Gold Bridges",diameter:43,material:"titanium",cat:"D",tags:["swiss","tourbillon","iconic"],price:"~$60k"},
  {brand:"Tudor",model:"Black Bay 58 Bronze",diameter:39,material:"bronze",cat:"T",tags:["diver","vintage","heritage"],price:"~$4.1k"},
  {brand:"Tudor",model:"Black Bay GMT",diameter:41,material:"steel",cat:"T",tags:["diver","gmt","sporty"],price:"~$3.6k"},
  {brand:"Tudor",model:"Black Bay Pro",diameter:39,material:"steel",cat:"T",tags:["diver","gmt","compact"],price:"~$3.9k"},
  {brand:"Breitling",model:"Navitimer B01 43",diameter:43,material:"steel",cat:"T",tags:["aviation","chronograph","iconic"],price:"~$8.1k"},
  {brand:"Breitling",model:"Superocean Heritage B20",diameter:42,material:"steel",cat:"T",tags:["diver","vintage","heritage"],price:"~$4.3k"},
  {brand:"TAG Heuer",model:"Monaco Calibre Heuer 02",diameter:39,material:"steel",cat:"S",tags:["square","chronograph","iconic"],price:"~$5.2k"},
  {brand:"IWC Schaffhausen",model:"Aquatimer Chronograph",diameter:44,material:"steel",cat:"T",tags:["diver","chronograph","tool"],price:"~$9.5k"},
  {brand:"Longines",model:"Spirit Zulu Time",diameter:42,material:"steel",cat:"T",tags:["aviation","gmt","vintage"],price:"~$1.6k"},
  {brand:"Hamilton",model:"Khaki Field Mechanical",diameter:38,material:"steel",cat:"T",tags:["military","manual","tool"],price:"~$595"},
  {brand:"Sinn",model:"U1 S Submarine Steel",diameter:44,material:"steel",cat:"T",tags:["german","diver","tool"],price:"~$2.5k"},
  {brand:"Urwerk",model:"UR-105M Iron Knight",diameter:39,material:"steel",cat:"D",tags:["avant-garde","wandering-hours","unique"],price:"~$52k"},
  {brand:"Piaget",model:"Altiplano Ultimate Concept",diameter:41,material:"titanium",cat:"D",tags:["ultra-slim","record","dress"],price:"~$430k"},
  {brand:"Ressence",model:"Type 3 Pitch Black",diameter:44,material:"titanium",cat:"D",tags:["oil-filled","avant-garde","unique"],price:"~$29.5k"},
  {brand:"Greubel Forsey",model:"Double Tourbillon 30°",diameter:43,material:"platinum",cat:"D",tags:["swiss","tourbillon","grand"],price:"~$580k"},
  {brand:"Laurent Ferrier",model:"Galet Classic Tourbillon",diameter:40,material:"gold",cat:"D",tags:["swiss","independent","tourbillon"],price:"~$175k"},
  {brand:"Voutilainen",model:"Vingt-8",diameter:36,material:"titanium",cat:"D",tags:["finnish","independent","minimalist"],price:"~$75k"},
  {brand:"De Bethune",model:"DB28 Digitale",diameter:43,material:"titanium",cat:"D",tags:["avant-garde","digital","unique"],price:"~$95k"},
  {brand:"De Bethune",model:"Dream Watch 5",diameter:40,material:"titanium",cat:"D",tags:["avant-garde","minimalist","moon"],price:"~$120k"},
  {brand:"Doxa",model:"SUB 300T Sharkhunter",diameter:42,material:"steel",cat:"T",tags:["diver","vintage","orange"],price:"~$1.4k"},
  {brand:"Tissot",model:"PRX Automatic",diameter:40,material:"steel",cat:"S",tags:["integrated","affordable","sporty"],price:"~$550"},
  {brand:"Oris",model:"Aquis Date",diameter:43,material:"steel",cat:"T",tags:["diver","value","swiss"],price:"~$1.4k"},
  {brand:"Casio",model:"G-Shock MRG-B2000",diameter:46,material:"titanium",cat:"T",tags:["japanese","solar","tough"],price:"~$2.9k"},
]

export const SELLERS = [
  "Watches of Switzerland",
  "Bucherer",
  "WatchBox",
  "Crown & Caliber",
  "Bob's Watches",
  "Hodinkee Shop",
  "Tourneau",
  "The RealReal",
  "Chrono24 Dealer",
  "Govberg"
]

export const CONDITIONS = ["Unworn", "Excellent", "Very Good", "Good", "New with Tags"]

export function fakePrice(brand: string, model: string): number {
  const s = (brand + model).split('').reduce((a, c) => a + c.charCodeAt(0), 0)
  const bases = [3800, 5200, 7500, 9800, 12500, 18000, 24000, 35000, 48000, 72000, 110000, 165000]
  return bases[s % bases.length] * (1 + (s % 38) / 100)
}

export function formatPrice(n: number): string {
  if (n >= 100000) return '$' + (n / 1000).toFixed(0) + 'k'
  if (n >= 10000) return '$' + (n / 1000).toFixed(1) + 'k'
  return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 })
}

export function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function dialBucket(d: number): 'small' | 'medium' | 'large' {
  if (d <= 39) return 'small'
  if (d <= 41) return 'medium'
  return 'large'
}

export function materialBucket(m: string): 'precious' | 'practical' {
  return ['gold', 'platinum', 'tantalum'].includes(m) ? 'precious' : 'practical'
}
