const L=require('../tools/mk');
L.build({handle:'liquid-chalk',
 badge:'Single pens to 12-color sets',
 benefits:[['brush','Dust-free water-based liquid chalk'],['light','Bright colors on LED light boards'],['refresh','Wipes off glass, acrylic and blackboards'],['layers','Single pens to 12-color sets']],
 sections:[
  L.hero({layout:'split',color_scheme:'scheme-black',eyebrow:'Liquid chalk pens',heading:'Glowing colors for LED boards, windows and chalkboards',text:'Water-based liquid chalk pens give bright, dust-free lines that wipe off smooth surfaces. Pick a single white pen, a brush pen, or a 6 to 12-color set.',cta_label:'Choose your set',note:'Specifications are provided by the manufacturer.',product_image_index:0,image_alt:'Row of liquid chalk pens in front of a lit LED writing board covered in colorful hand-lettered menu items'},[['10.2 cm','pen length'],['4.5-5 g','per pen']]),
  L.feat({style:'cards',columns:'3',color_scheme:'background-1',eyebrow:'Clean lines',heading:'No dust, no ghost marks'},[
   ['brush','Dust-free ink','The liquid formula leaves no dust or residue on hands and surfaces.'],
   ['refresh','Easy to erase','Designed to wipe from blackboards, glass and acrylic without ghost marks.'],
   ['light','LED-board brightness','Vibrant colors stand out under LED light boards for creative displays.']]),
  L.it({image_position:'left',media_style:'framed',color_scheme:'accent-2',eyebrow:'Color sets',heading:'A set for every kind of lettering',text:'The 6-pack, 7-color, 8-pack and 12-color sets arrive in an OPP bag. The product photos show a pen cap and fine round tip in each color.',cta_label:'Choose your set',product_image_index:11,image_alt:'Bag of liquid chalk pens in rainbow colors with a pink floral header card on a pink background'},['Round-head tip','Plastic pen body with water-based ink','OPP bag packaging']),
  L.specs({layout:'reverse',color_scheme:'background-1',specs_heading:'Pen details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Surfaces and sets'},[
   ['Type','Liquid chalk pen'],['Body and ink','Plastic body, water-based ink'],['Length','10.2 cm'],['Weight','Approx. 4.5 to 5 g per pen'],['Tip','Round head'],['Features','Erasable, dust-free, non-toxic'],['Packaging','OPP bag']],
   ['Works on chalkboards, glass, acrylic, windows, mirrors and plastic signs','Sets: single pen, 6-pack, 7-color set, 8-pack, 12-color set','Pick the set in the Refill color option']),
  L.ugc({color_scheme:'background-1'}),
  L.faq({faq_scheme:'inverse',faq_heading:'Pen questions',cta_scheme:'accent-1',cta_heading:'Start lettering',cta_text:'Pick a pen set and add it to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your set'},[
   ['What surfaces can I write on?','Chalkboards, glass, acrylic, windows, mirrors and plastic signs.'],
   ['Is the ink water-based?','Yes. The ink is water-based.'],
   ['How long is each pen?','10.2 cm.'],
   ['What sets are available?','Single pens, a 6-pack, a 7-color set, an 8-pack and a 12-color set.']],L.POL),
  L.related()]});
