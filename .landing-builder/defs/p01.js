const L=require('../tools/mk');
L.build({handle:'1000-piece-adult-jigsaw',
 badge:'1,000 pieces · 63 designs to choose from',
 benefits:[['puzzle','1,000 pieces per puzzle'],['brush','Art themes from Van Gogh to Venice'],['clock','About 5 hours to assemble'],['gift','Color box packaging for gifting']],
 sections:[
  L.hero({layout:'reverse',color_scheme:'inverse',eyebrow:'Adult jigsaw puzzle',heading:'A slow, screen-free evening project',text:'Each set holds 1,000 die-cut paper pieces and a reference poster, so you can work from the finished picture. Choose your artwork from the Color option: starry skies, canal towns, snowy villages and more.',cta_label:'Choose your design',note:'Specifications are provided by the manufacturer.',product_image_index:0,image_alt:'Starry Sky jigsaw puzzle color box showing the swirling night painting and the 1000 pieces label'},[['1,000','pieces'],['~5 hrs','estimated assembly'],['14+','recommended age']]),
  L.feat({style:'rows',columns:'2',color_scheme:'background-1',eyebrow:'Why people puzzle',heading:'Quiet, absorbing and easy to share',text:'The description highlights six things this puzzle set is built around.'},[
   ['puzzle','High-difficulty challenge','1,000 pieces for adults who want a satisfying, engaged assembly session.'],
   ['brush','Varied art themes','Anime-style scenes, famous paintings, landscapes and festive patterns to suit different tastes.'],
   ['smile','Relaxing to build','Described as a mindfulness-style activity that helps you unwind while you work toward the finished picture.'],
   ['layers','Pattern and spatial practice','Spotting shapes, matching colors and planning the next move keeps your mind busy.'],
   ['gift','Gift-ready box','Arrives in an attractive color box, suited to birthdays, holidays and other occasions.'],
   ['hand','Precise die-cut pieces','Paper pieces are cut for smooth interlocking with minimal dust.']]),
  L.it({image_position:'left',media_style:'square',color_scheme:'accent-2',eyebrow:'In your hands',heading:'Pieces cut to lock together cleanly',text:'The puzzle is made from durable paper with precise die-cutting. That helps each piece interlock smoothly and keeps dust to a minimum while you build.',cta_label:'Pick your artwork',product_image_index:1,image_alt:'A hand holding a pile of blue starry-night jigsaw pieces over a partly built puzzle'},['Flat jigsaw puzzle, 1,000 pieces','Reference poster included in the box','Suggested for ages 14 and up']),
  L.specs({layout:'stacked',color_scheme:'background-1',specs_heading:'Puzzle specifications',footnote:'Specifications are provided by the manufacturer.',notes_heading:'Good to know'},[
   ['Product type','Flat jigsaw puzzle'],['Piece count','1,000 pieces'],['Material','Paper'],['Difficulty','Intermediate to high (adult-oriented)'],['Packaging','Color box'],['Estimated assembly time','About 5 hours (varies by skill)'],['Recommended age','14+'],['In the box','1,000 puzzle pieces, 1 reference poster, 1 box']],
   ['Assembly time depends on your experience, so treat 5 hours as a rough guide.','The artwork is chosen with the Color option on this page.','Design themes listed by the manufacturer include scenery, famous paintings, anime-style art and seasonal designs.']),
  L.ugc({color_scheme:'background-1'}),
  L.faq({faq_scheme:'inverse',faq_heading:'Puzzle questions',cta_scheme:'accent-1',cta_heading:'Find the picture you want to build',cta_text:'Pick a design from the Color option, then add the puzzle to your cart.',show_price:true,price_prefix:'From',cta_label:'Choose your design'},[
   ['How many pieces are in the box?','Each puzzle has 1,000 pieces.'],
   ['Is there a picture to work from?','Yes. The packing list includes 1 reference poster.'],
   ['How long does it take to finish?','The manufacturer estimates about 5 hours, and it varies with your experience.'],
   ['What age is it for?','It is described as adult-oriented and suitable for ages 14 and up.']],
   ['Shipping and returns','Delivery details are in our {shipping_policy}, and return conditions are in our {refund_policy}.']),
  L.related()]});
