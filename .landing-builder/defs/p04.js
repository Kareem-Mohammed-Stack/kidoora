const L=require('../tools/mk');
const POL=['Shipping and returns','Delivery details are in our {shipping_policy}, and return conditions are in our {refund_policy}.'];
L.build({handle:'british-military',
 badge:'8 British WWII vehicles · 200-400 pieces per set',
 benefits:[['layers','200-400 pieces per set'],['target','8 British WWII vehicles to collect'],['shield','Durable ABS plastic, no battery'],['puzzle','Ages 7-14, manual included']],
 sections:[
  L.hero({layout:'split',color_scheme:'scheme-black',eyebrow:'WWII vehicle building set',heading:'Build a British WWII vehicle, brick by brick',text:'Each kit assembles a miniature replica of a British WWII vehicle, from a cruiser tank to a Bren gun carrier, using small-particle ABS bricks. Pick your vehicle from the Style option.',cta_label:'Choose your vehicle',note:'Specifications are provided by the manufacturer.',product_image_index:4,image_alt:'Tan building-block tank with a red and white flag marking, assembled from small bricks'},[['200-400','pieces per set'],['8','vehicles in the series'],['7-14','recommended age']]),
  L.feat({style:'cards',columns:'4',color_scheme:'background-1',eyebrow:'Built to be rebuilt',heading:'Detail you can build, handle and display'},[
   ['puzzle','Patient assembly','Complex builds are designed to develop spatial thinking, hand-eye coordination and patience.'],
   ['layers','Small-particle bricks','Standard small bricks, described as compatible with other major block brands.'],
   ['shield','Durable ABS','Smooth edges and tight connections for repeated assembly and disassembly.'],
   ['target','Collect the series','Eight models, 300009 to 300016, for building a miniature army.']]),
  L.it({image_position:'right',media_style:'framed',color_scheme:'accent-2',eyebrow:'From the series',heading:'Guns, trucks and tanks, all in one range',text:'Style options include a cruiser tank, a Bren machine gun carrier, an anti-aircraft gun with tractor, an infantry tank, an anti-tank gun, a scout vehicle, a truck and a light tank.',cta_label:'Choose your vehicle',product_image_index:9,image_alt:'Green building-block truck towing a small anti-tank gun, shown on its box art'},['Instruction manual in every box','No batteries needed, manual assembly','Color box packaging']),
  L.specs({layout:'stacked',color_scheme:'background-1',specs_heading:'Set specifications',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Material','ABS plastic'],['Brick type','Small particles'],['Piece count','200-400 pieces per set'],['Net weight','0.3 kg'],['Packaging','Color box'],['Recommended age','7-14 years'],['Power','No battery required'],['In the box','1 building kit, 1 instruction manual, 1 color box']],
   ['Piece count varies by vehicle, so check the set you choose.','The series runs from 300009 to 300016 and is selected through the Style option.']),
  L.faq({faq_scheme:'inverse',faq_heading:'Builder questions',cta_scheme:'accent-1',cta_heading:'Pick the vehicle for your next build',cta_text:'Choose a style from the list, then add the kit to your cart.',show_price:true,cta_label:'Choose your vehicle'},[
   ['How many pieces does a set have?','The manufacturer lists 200 to 400 pieces per set, depending on the vehicle.'],
   ['Which vehicles can I choose?','Eight styles: Cruiser Tank MK III, Bren Machine Gun Carrier, Anti-Aircraft Gun with Artillery Tractor, Infantry Tank MK III, Anti-Tank Gun, Scout Vehicle M3A1, Truck M6 and Locust M22.'],
   ['Does it need batteries?','No. It is assembled by hand and needs no battery.'],
   ['What age is it for?','The listed target age is 7 to 14 years.']],POL),
  L.ugc({color_scheme:'background-1'}),
  L.related()]});
