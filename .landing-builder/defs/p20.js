const L=require('../tools/mk');
L.build({handle:'diy-modular-clay',
 badge:'Shaper only, 12-color or 24-color set',
 benefits:[['layers','Interchangeable parts, many flower sizes'],['leaf','3D-printed PLA, 140 g'],['sparkles','Shaper only, 12- or 24-color set'],['smile','Easy for beginners and children']],
 sections:[
  L.hero({layout:'split',color_scheme:'inverse',eyebrow:'Clay flower shaper',heading:'Press clay into layered petals, one sleeve at a time',text:'This modular shaper lets you build flowers in different shapes and sizes. Load clay into a sleeve, stack it on the base and press, with no complicated tools or skills needed.',cta_label:'Choose your set',note:'Specifications are provided by the manufacturer.',product_image_index:3,image_alt:'Green modular clay shaper with a base, a tall slotted tube and eight shorter sleeves on a white background'},[['140 g','PLA shaper'],['3','set options'],['4','body colors']]),
  L.steps({layout:'timeline',color_scheme:'background-1',eyebrow:'Load, stack, press',heading:'A simple three-step process for layered petals'},[
   ['Load','Insert clay into a sleeve.'],
   ['Stack','Stack the filled sleeves onto the base.'],
   ['Press','Press down firmly to create layered clay petals.']]),
  L.feat({style:'solid',columns:'2',color_scheme:'accent-2',eyebrow:'Make more than flowers',heading:'Craft projects start here'},[
   ['layers','Modular design','Interchangeable components create flower shapes and sizes of your own choosing.'],
   ['sparkles','Craft ideas','Use the petals for earrings, keychains, home decor or art projects.'],
   ['leaf','PLA material','3D printed from PLA, described as safe, durable and environmentally friendly.'],
   ['smile','Beginner friendly','A simple mechanism lets beginners and children mold flowers without complex tools.']]),
  L.it({image_position:'left',media_style:'framed',color_scheme:'background-1',eyebrow:'Make something together',heading:'A craft that is easy to share across ages',text:'The product photos show adults crafting a bouquet of clay flowers together. The shaper is meant for hobbyists and professionals as well as children.',cta_label:'Choose your set',product_image_index:1,image_alt:'Two women smiling at a table with a vase of pink clay flowers and a green clay shaper'},['Colorless shaper only','Shaper plus 12 colors of clay','Shaper plus 24 colors of clay']),
  L.specs({layout:'stacked',color_scheme:'background-1',specs_heading:'Shaper details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','Eco-friendly 3D printed PLA'],['Weight','140 g'],['Shaper colors','Green, white, pink, purple'],['Sets','Shaper only, shaper + 12 clay colors, shaper + 24 clay colors'],['Manufacturing','3D printing'],['In the box','1 clay flower shaper tool, clay sticks (0, 12 or 24 depending on the set)']],
   ['Choose both the set and the shaper color in the options.','The no-color-mud option includes the shaper only.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Craft questions',cta_scheme:'accent-1',cta_heading:'Press your first flower',cta_text:'Choose a set and shaper color, then add it to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your set'},[
   ['Does it come with clay?','Only the 12-color and 24-color sets include clay. The no-color-mud option is the shaper alone.'],
   ['What is it made of?','3D printed PLA, which the manufacturer describes as eco-friendly.'],
   ['Is it hard to use?','The mechanism is simple, with three steps: load, stack and press.'],
   ['What can I make?','Flowers for earrings, keychains, home decor and art projects.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
