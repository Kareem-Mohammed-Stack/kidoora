const L=require('../tools/mk');
L.build({handle:'500-in-1-classic',
 badge:'500 games pre-loaded · 5 macaron colors',
 benefits:[['ball','500 retro games pre-loaded'],['battery','USB-rechargeable built-in battery'],['ruler','Pocket-size, 115 x 75 x 20 mm'],['smile','Single or two-player version']],
 sections:[
  L.hero({layout:'centered',color_scheme:'background-2',eyebrow:'Mini handheld console',heading:'Your retro game library, in one pocket-size console',text:'Five hundred classic-style games come pre-loaded on an 8-bit system, so there is nothing to download. Pick single or double, then choose one of five pastel colors.',cta_label:'Choose version and color',note:'Specifications are provided by the manufacturer.',product_image_index:0,image_alt:'Five macaron-colored handheld consoles in pink, blue, green, gray and yellow, each showing a platform game'},[['500','games included'],['180 g','net weight'],['5','pastel colors']]),
  L.feat({style:'solid',columns:'3',color_scheme:'background-1',eyebrow:'What you get',heading:'Simple to start, easy to carry'},[
   ['ball','Pre-loaded library','500 classic retro games on board, with no downloads needed.'],
   ['battery','Rechargeable','A built-in battery charges over USB, so there are no disposable batteries to swap.'],
   ['move','Made to travel','The compact, lightweight body slips into a pocket for trips and commutes.'],
   ['smile','Two-player option','The Double version includes a second handle for two players at once.'],
   ['puzzle','Easy controls','An 8-bit operating system with simple controls that work out of the box.'],
   ['sparkles','Pastel colors','Choose from macaron pink, green, blue, gray or yellow.']]),
  L.it({image_position:'right',media_style:'framed',color_scheme:'accent-2',eyebrow:'Single or double',heading:'Pick the version that fits how you play',text:'The Default version is a single console. The Double version adds a second handle so two people can play multiplayer games at the same time.',cta_label:'Choose your version',product_image_index:3,image_alt:'Pink handheld game console with a platform game on its screen and a directional pad and round buttons'},['Single Default or Double With Handle','Five macaron colors','Compact 115 x 75 x 20 mm body']),
  L.ugc({color_scheme:'background-1'}),
  L.specs({layout:'split',color_scheme:'inverse',specs_heading:'Console specifications',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Dimensions','115 x 75 x 20 mm'],['Net weight','180 g'],['Operating system','8-bit retro system'],['Memory','1 GB'],['Game count','500 games'],['Interfaces','USB charging port, AV output'],['Power','Built-in rechargeable battery'],['Colors','Macaron pink, green, blue, gray, yellow'],['Versions','Single (no handle) or Double (with handle)'],['In the box','1 console, 1 AV cable, 1 USB charging cable, 1 user manual']],
   ['The games are pre-loaded, so nothing needs to be downloaded.','Choose the Double version if two people want to play together.','TV display uses the wired AV output with the included AV cable.']),
  L.faq({faq_scheme:'background-1',faq_heading:'Before you order',cta_scheme:'scheme-black',cta_heading:'Ready for a round?',cta_text:'Choose your version and color, then add the console to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose version and color'},[
   ['Do I need to download games?','No. The 500 games are pre-loaded on the console.'],
   ['How do I charge it?','It has a built-in rechargeable battery that charges through the USB charging port. A USB charging cable is included.'],
   ['What is the difference between Single and Double?','Double includes a second handle so two players can play at the same time. Default is a single console.'],
   ['Can I show the games on a TV?','The console has an AV output interface and the box includes an AV cable for TV display.']],
   ['Shipping and returns','Delivery details are in our {shipping_policy}, and return conditions are in our {refund_policy}.']),
  L.related()]});
