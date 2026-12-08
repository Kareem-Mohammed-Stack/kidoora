const L=require('../tools/mk');
L.build({handle:'kids-magnetic-flip',
 badge:'5 frame colors · A4, A3 and US Letter',
 benefits:[['pin','Hang on a wall or stand on a desk'],['refresh','Flip the front open to swap artwork'],['layers','A4, A3, US Letter and more sizes'],['shield','MDF frame with a baked paint finish']],
 sections:[
  L.feat({style:'cards',columns:'4',color_scheme:'background-1',eyebrow:'Display and store',heading:'A frame that opens like a cover'},[
   ['refresh','Magnetic flip front','Open the cover, swap the artwork and close it again, with no tools.'],
   ['pin','Wall or table','Supports wall hanging and tabletop placement for homes and classrooms.'],
   ['layers','Several sizes','Standard sizes including A4, A3 and US Letter fit common paper.'],
   ['shield','Sturdy build','MDF board with a baked paint finish for structural stability.']]),
  L.hero({layout:'split',color_scheme:'scheme-64a2b88c-c634-4339-8359-e0e748086a7e',eyebrow:'Kids art frame',heading:'Give every drawing a proper place on the wall',text:'This art frame is made for children and students to display and organize drawings and crafts. Open the front, slide in the newest picture and let the older ones stay stored inside.',cta_label:'Choose a size and color',note:'Specifications are provided by the manufacturer.',product_image_index:4,image_alt:'White hinged art frames open and closed, showing a child drawing of a yellow chick on a sunny meadow'},[['5','frame colors'],['3','outer frame sizes']]),
  L.it({image_position:'right',media_style:'framed',color_scheme:'accent-2',eyebrow:'Color and size',heading:'Pick pastel or classic, then match the paper size',text:'Inner frame colors include black, white, wood color, blue and pink. Outer sizes cover A4, US Letter (8.5 x 11 in) and A3, with smaller and square sizes listed too.',cta_label:'Choose a size and color',product_image_index:2,image_alt:'Teal and pink open art frames with a hand inserting a cat drawing and a boy portrait displayed'},['Inner frame: black, white, wood, blue, pink','Outer frame: A4, US Letter or A3','Glass included']),
  L.specs({layout:'split',color_scheme:'background-1',specs_heading:'Frame details',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Sizes'},[
   ['Material','MDF with baked paint finish'],['Shape','Rectangle'],['Colors','Black, white, wood color, blue, pink'],['Weight','Approx. 460 g to 900 g, depending on size'],['A4 packaging','36 x 26 x 4 cm'],['Glass','Included'],['In the box','1 kids art frame']],
   ['A4: 21 x 29.7 cm','A3: 29.7 x 42 cm','US Letter: 8.5 x 11 in','10 x 12.5 in (25.4 x 31.8 cm)','6 x 8 in (15 x 20 cm)']),
  L.faq({faq_scheme:'inverse',faq_heading:'Frame questions',cta_scheme:'accent-1',cta_heading:'Start a gallery of your own',cta_text:'Choose a frame size and color, then add it to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose a size and color'},[
   ['How do I change the picture?','Open the magnetic flip front, swap the artwork and close it.'],
   ['Can I hang it on the wall?','Yes. It supports both wall hanging and tabletop placement.'],
   ['What sizes can I choose?','A4, A3 and US Letter among others, set in the size option.'],
   ['What is it made of?','MDF with a baked paint finish.']],L.POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
