const L=require('../tools/mk');
L.build({handle:'unzip-the-toy',
 badge:'4 cm or 6 cm squeeze toy · 10 color options',
 benefits:[['hand','Soft TPR you can squeeze and mold'],['volume','Makes amusing noises when squeezed'],['move','4 cm or 6 cm, pocket-size'],['sparkles','10 options, incl. two-tone and ice blue']],
 sections:[
  L.hero({layout:'split',color_scheme:'accent-2',eyebrow:'Pinch and play',heading:'A squishy crystal-textured ball to pinch, squeeze and mold',text:'The grainy, translucent surface and soft TPR body make this a satisfying fidget toy. Squeeze it and it makes an amusing noise, then reshape it and start again.',cta_label:'Choose your color',note:'Specifications are provided by the manufacturer.',product_image_index:0,image_alt:'Hand holding a translucent blue sugar-crystal textured squeeze ball against a white background'},[['4-6 cm','sizes'],['TPR','soft material'],['14+','recommended age']]),
  L.it({image_position:'right',media_style:'tall',color_scheme:'background-1',eyebrow:'Amber',heading:'Bright translucent colors with a frosted finish',text:'The product photos show orange, amber, green, blue and purple balls with a frosted, sugar-like surface. Two-tone, ice blue and transparent white options are available too.',cta_label:'Choose your color',product_image_index:7,image_alt:'Amber orange translucent squeeze ball with a frosted crystal surface on a white plate'},['6 cm in red, pink, dark green, orange, blue, green or purple','Two-color, ice blue and transparent white','4 cm size in a random color']),
  L.feat({style:'rows',columns:'3',color_scheme:'inverse',eyebrow:'Pocket fidget',heading:'Small, soft and ready to squeeze'},[
   ['hand','Moldable and squeezable','TPR material gives a soft, kneadable texture that can be shaped over and over.'],
   ['volume','Sound-activated fun','It makes amusing noises when you squeeze it.'],
   ['move','Easy to carry','The small size slips into a pocket or bag for on-the-go play.']]),
  L.specs({layout:'stacked',color_scheme:'background-1',specs_heading:'Toy details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','TPR'],['Sizes','4 cm (random color) or 6 cm'],['6 cm colors','Red, pink, dark green, orange, blue, green, purple'],['Special colors','Two-color, ice blue, transparent white'],['Power','Non-electric'],['Recommended age','14 years and up'],['In the box','1 TPR squeeze toy']],
   ['The 4 cm size ships in a random color.','Choose size and color in the Color option.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Squeeze toy questions',cta_scheme:'scheme-black',cta_heading:'Find your favorite squish',cta_text:'Choose a size and color and add it to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your color'},[
   ['What is it made of?','TPR, a soft and elastic material.'],
   ['Does it need batteries?','No. It is non-electric.'],
   ['What age is it for?','The manufacturer lists 14 years and up.'],
   ['Can I choose the color on the 4 cm size?','No. The 4 cm size is sold in a random color.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
