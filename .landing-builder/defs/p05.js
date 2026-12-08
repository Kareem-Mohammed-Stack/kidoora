const L=require('../tools/mk');
const POL=['Shipping and returns','Delivery details are in our {shipping_policy}, and return conditions are in our {refund_policy}.'];
L.build({handle:'card-machine',
 badge:'Spanish + English audio · 112 cards',
 benefits:[['volume','Spanish and English audio'],['layers','112 cards, 224 audio contents'],['battery','Rechargeable, USB cable included'],['smile','Made for ages 4 to 6']],
 sections:[
  L.hero({layout:'split',color_scheme:'accent-2',eyebrow:'Talking flash card reader',heading:'Slide in a card, hear the word in two languages',text:'Each card shows a picture and the machine says the word in Spanish and English. Choose a cat, bear or dino reader in blue or pink, with 112 cards ready to use.',cta_label:'Choose your style',note:'Specifications are provided by the manufacturer.',product_image_index:3,image_alt:'Pink and blue card readers with a bus card and a dog card inserted'},[['112','cards included'],['224','audio contents'],['4-6','recommended age']]),
  L.steps({layout:'timeline',color_scheme:'background-1',eyebrow:'How it works',heading:'Four steps for children to use on their own'},[
   ['Switch it on','Slide the ON/OFF switch to turn the device on.'],
   ['Insert a card','Insert a card with the barcode toward the bottom. Flip it over to learn another word.'],
   ['Repeat or adjust','Press Repeat to hear the word again. The volume button adjusts a 5-level volume.'],
   ['Recharge','The product image shows a built-in 300mAh rechargeable battery rated for about 5 hours of working time.']]),
  L.feat({style:'cards',columns:'3',color_scheme:'inverse',eyebrow:'Inside the box',heading:'More than a card reader'},[
   ['volume','Bilingual audio','Spanish and English audio supports learning two languages side by side.'],
   ['hand','Touch response','Touch response gives immediate audio feedback as children play.'],
   ['layers','112 cards','Cards cover animals, colors, numbers and everyday objects, with 224 audio contents in all.'],
   ['sparkles','Recording and music','Recording, MP3 playback and music modes extend play beyond reading cards.'],
   ['shield','Rounded, durable ABS','ABS plastic with rounded edges and animal shapes designed for ages 4 to 6.'],
   ['battery','Wireless play','A built-in lithium battery means no frequent battery replacements.']]),
  L.it({image_position:'right',media_style:'framed',color_scheme:'background-1',eyebrow:'Drawing board combo',heading:'Cards on one side, a drawing board on the other',text:'The Bear Drawing Board Combo pairs the reader with a drawing board, so children can listen to a word and then draw it.',cta_label:'Choose your style',product_image_index:11,image_alt:'Pink card reader with a colorful drawing board and four stacks of flash cards'},['Seven body styles listed by the manufacturer','Blue, pink or green color options','Color box packaging']),
  L.specs({layout:'split',color_scheme:'background-1',specs_heading:'Card machine specifications',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Product type','Early education card reader / story machine'],['Material','ABS plastic'],['Power','Rechargeable lithium battery'],['Memory','Below 2GB'],['Cards','112 cards'],['Audio contents','224'],['Languages','Spanish and English'],['Functions','Recording, music, MP3 playback, touch response'],['Recommended age','4-6 years'],['Packaging','Color box'],['In the box','1 learning machine, 112 cards, 1 USB charging cable, 1 user manual']],
   ['Available styles include cat, bear, dinosaur, rabbit and a drawing board combo.','Choose your color in the Color option on this page.']),
  L.ugc({color_scheme:'background-1'}),
  L.faq({faq_scheme:'background-1',faq_heading:'Parent questions',cta_scheme:'accent-1',cta_heading:'Start with the first card',cta_text:'Pick a style and color, then add the card machine to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your style'},[
   ['Which languages does it speak?','Spanish and English.'],
   ['How many cards come with it?','112 educational cards with 224 audio contents.'],
   ['How is it charged?','It has a built-in rechargeable lithium battery and the box includes a USB charging cable.'],
   ['What age is it designed for?','The manufacturer lists children aged 4 to 6.']],POL),
  L.related()]});
