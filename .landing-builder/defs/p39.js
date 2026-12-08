const L=require('../tools/mk');
L.build({handle:'plush-toy-with-fluorescent',
 badge:'Glow-in-the-dark plush · fluorescent pen included',
 benefits:[['moon','Glow-in-the-dark plush fabric'],['brush','Fluorescent pen included for drawing'],['paw','4 animals: penguin, bear, fox, rabbit'],['gift','Comes in a ready-to-give box']],
 sections:[
  L.hero({layout:'centered',color_scheme:'background-2',eyebrow:'Glow plush gift box',heading:'Draw on a plush toy and watch it glow',text:'The special fabric absorbs light and glows in the dark. A fluorescent pen lets you draw patterns on the plush surface, then you can put the lights out and see them shine.',cta_label:'Choose your animal',note:'Specifications are provided by the manufacturer.',product_image_index:1,image_alt:'Five plush animals glowing green and purple in the dark with hand-drawn heart and swirl patterns'},[['4','animals'],['14+','recommended age']]),
  L.it({image_position:'right',media_style:'framed',color_scheme:'background-1',eyebrow:'Day and night',heading:'The same plush, in the light and in the dark',text:'The product photo shows the penguin half in daylight and half in the dark, with green glowing swirls and a purple fluorescent pen beside it.',cta_label:'Choose your animal',product_image_index:4,image_alt:'Mint green penguin plush split between a light side and a dark side, with glowing green swirls and a purple pen'},['Penguin, bear, fox and rabbit styles','Short plush polyester with PP cotton filling','Gift box with fluorescent pen']),
  L.feat({style:'solid',columns:'2',color_scheme:'accent-2',eyebrow:'More than a plush',heading:'Soft to hug, fun to customize'},[
   ['moon','Glows in the dark','A special light-absorbing fabric gives each plush a night-time glow.'],
   ['brush','Draw your own design','The fluorescent pen lets you add your own patterns to the plush.'],
   ['feather','Soft and durable','Short polyester plush filled with PP cotton is soft to hug and play with.'],
   ['gift','Gift-ready box','Comes in a box set, so it needs no extra wrapping.']]),
  L.specs({layout:'reverse',color_scheme:'background-1',specs_heading:'Plush details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Type','Plush toy / stuffed animal'],['Outer fabric','Polyester fiber, short plush'],['Filling','PP cotton'],['Styles','Glowing penguin, bear, fox, rabbit'],['Accessory','Fluorescent pen'],['Packaging','Box set'],['Recommended age','14 years and up'],['In the box','1 plush toy, 1 fluorescent pen, 1 gift box']],
   ['Choose your animal in the Specifications option.','The plush glows after it absorbs light.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Plush questions',cta_scheme:'scheme-black',cta_heading:'Pick a glowing friend',cta_text:'Choose an animal and add the gift box to your cart.',show_price:true,cta_label:'Choose your animal'},[
   ['What is included?','One plush toy, one fluorescent pen and a gift box.'],
   ['What makes it glow?','The plush is made from a special fabric that absorbs light and glows in the dark.'],
   ['Which animals are there?','Penguin, bear, fox and rabbit.'],
   ['What age is it for?','The manufacturer recommends 14 years and up.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
