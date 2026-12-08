const L=require('../tools/mk');
L.build({handle:'color-changing-sensory-slime',
 badge:'15 color blends · 60 g tin',
 benefits:[['sparkles','15 two-tone color blends'],['droplet','Stretchy non-Newtonian texture'],['hand','Soft sensory play in a 7 cm tin'],['recycle','Expanding starch, listed as non-toxic']],
 sections:[
  L.hero({layout:'reverse',color_scheme:'scheme-black',eyebrow:'Liquid glass slime',heading:'Two colors that swirl together as you play',text:'This color-changing slime comes in a small tin and shifts through blended colors as you stretch and fold it. Choose from 15 mixes, from Blue Ocean to Pink Cherry Blossom Glow.',cta_label:'Choose a color mix',note:'Specifications are provided by the manufacturer.',product_image_index:2,image_alt:'Eight open aluminum tins of glossy slime in blue, pink, yellow, green and orange color blends'},[['15','color mixes'],['60 g','per tin (±5 g)']]),
  L.feat({style:'rows',columns:'2',color_scheme:'background-1',eyebrow:'What it does',heading:'Visual, bouncy and easy to hold'},[
   ['sparkles','Color-changing look','Dynamic color shifts give the slime a visual appeal of its own.'],
   ['droplet','Non-Newtonian behavior','Described as a non-Newtonian fluid, so it flows slowly and responds when pressed.'],
   ['hand','Sensory relief','Provides tactile relaxation and sensory play.'],
   ['recycle','Expanding starch','Made from non-toxic expanding starch, according to the manufacturer.']]),
  L.it({image_position:'left',media_style:'framed',color_scheme:'scheme-64a2b88c-c634-4339-8359-e0e748086a7e',eyebrow:'Many colors',heading:'A handful of glossy blends to choose from',text:'Each blend sits in a windowed aluminum can, so you can see the colors before opening it. Options range from Golden Wave Kiss and Iridescent Mirror to Green Grape Peach.',cta_label:'Choose a color mix',product_image_index:1,image_alt:'Six open tins of pastel liquid-glass slime on a marble surface'},['Windowed aluminum can, 7 cm across','About 60 g (plus or minus 5 g) per tin','Product photo notes suit children aged three and above']),
  L.specs({layout:'stacked',color_scheme:'background-1',specs_heading:'Slime details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','Expanding starch'],['Product type','Crystal clay / liquid glass slime'],['Weight','60 g ± 5'],['Diameter','7 cm tin'],['Packaging','Windowed aluminum can (per product photos)'],['Suggested age','Three and above (per product photos)'],['In the box','1 slime toy']],
   ['Choose your color mix in the Specifications option.','The listing text and a product photo give different age guidance, so use the three-and-above note on the photo.']),
  L.faq({faq_scheme:'accent-2',faq_heading:'Slime questions',cta_scheme:'inverse',cta_heading:'Pick your color mix',cta_text:'Choose one of the blends and add the slime to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose a color mix'},[
   ['How much slime is in a tin?','About 60 g, plus or minus 5 g, according to the product photo.'],
   ['What is it made of?','Expanding starch, listed by the manufacturer as non-toxic.'],
   ['Does the color really change?','The listing describes a color-changing effect with dynamic color shifts as you play.'],
   ['How many color mixes are there?','The selector offers 15 mixes.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
