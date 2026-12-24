/* Menu DI ESEMPIO. In produzione arriva dal pannello di gestione (backend, proposta 2)
   o lo aggiorniamo noi con le modifiche mensili incluse (proposta 1). */
window.ALLERGENI = {1:"Glutine",2:"Crostacei",3:"Uova",4:"Pesce",5:"Arachidi",6:"Soia",7:"Latte",8:"Frutta a guscio",9:"Sedano",10:"Senape",11:"Sesamo",12:"Solfiti",13:"Lupini",14:"Molluschi"};
window.MENU = [
 {cat:"Per iniziare", note:"da dividere", items:[
  {n:"Montanarine", d:"Pizzette fritte con pomodoro San Marzano, parmigiano e basilico (4 pezzi)", p:7, a:[1,7]},
  {n:"Crocchè di patate", d:"Patate, fior di latte e pepe nero (3 pezzi)", p:6, a:[1,3,7], l:["veg"]},
  {n:"Frittatina di pasta", d:"Bucatini, besciamella, piselli e prosciutto cotto", p:6, a:[1,3,7]},
  {n:"Tagliere vicentino", d:"Soppressa, crudo 24 mesi, Asiago stravecchio, giardiniera della casa", p:14, a:[7,12]}
 ]},
 {cat:"Le classiche", note:"impasto classico 48 ore", items:[
  {n:"Marinara", d:"Pomodoro San Marzano DOP, aglio, origano, olio extravergine", p:7, a:[1], l:["veg"]},
  {n:"Margherita", d:"Pomodoro San Marzano DOP, fior di latte di Agerola, basilico, olio extravergine", p:8, a:[1,7], l:["veg"]},
  {n:"Bufala", d:"Pomodoro San Marzano DOP, bufala campana DOP a crudo, basilico", p:10.5, a:[1,7], l:["veg"]},
  {n:"Diavola", d:"Pomodoro, fior di latte, salame piccante artigianale, olio al peperoncino", p:9.5, a:[1,7]},
  {n:"Capricciosa", d:"Pomodoro, fior di latte, prosciutto cotto, funghi, carciofi, olive taggiasche", p:11, a:[1,7]},
  {n:"Prosciutto e funghi", d:"Pomodoro, fior di latte, prosciutto cotto alta qualità, funghi champignon", p:10, a:[1,7]},
  {n:"Napoli", d:"Pomodoro, fior di latte, alici di Cetara, capperi, origano", p:10, a:[1,4,7]},
  {n:"Ortolana", d:"Fior di latte, verdure di stagione grigliate, pesto di basilico", p:10, a:[1,7,8], l:["veg"], off:true}
 ]},
 {cat:"Le contemporanee", note:"alta idratazione, cornicione alveolato", items:[
  {n:"Mortadella e pistacchio", d:"Fior di latte, mortadella IGP, burrata a crudo, granella di pistacchio", p:15, a:[1,7,8], l:["firma"]},
  {n:"Crudo e stracciatella", d:"Fior di latte, crudo 24 mesi, stracciatella, pomodorini gialli", p:15, a:[1,7]},
  {n:"Nduja e cipolla", d:"Pomodoro, provola affumicata, nduja di Spilinga, cipolla rossa caramellata", p:13, a:[1,7]},
  {n:"Asiago e soppressa", d:"Fior di latte, Asiago fresco, soppressa vicentina, radicchio di Treviso", p:14, a:[1,7,12], l:["firma"]},
  {n:"Zucca e salsiccia", d:"Crema di zucca, fior di latte, salsiccia, salvia croccante, amaretto", p:14, a:[1,3,7,8]}
 ]},
 {cat:"Dolci", note:"fatti in casa", items:[
  {n:"Tiramisù", d:"Savoiardi, mascarpone, caffè espresso, cacao amaro", p:6, a:[1,3,7]},
  {n:"Pizza fritta alla nocciola", d:"Impasto fritto, crema alla nocciola, granella di nocciole", p:7, a:[1,6,7,8]}
 ]},
 {cat:"Da bere", note:"birre artigianali e vini del territorio", items:[
  {n:"Birra artigianale chiara", d:"Lager non filtrata, birrificio veneto (0,4 l)", p:6, a:[1]},
  {n:"Calice di vino", d:"Rosso o bianco dei Colli Berici", p:5.5, a:[12]},
  {n:"Bibite e acqua", d:"Cola, aranciata, chinotto, acqua naturale o frizzante", p:3, a:[]}
 ]}
];
